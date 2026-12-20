
-- =====================================================================
-- 25. Tasks made by users: if the owner rejects a proof, the admin gets it to check.
--     * The owner must write a reason when rejecting.
--     * Every owner rejection goes to Admin > Inbox ("Proofs rejected by task owners")
--       and the admin gets a notification.
--     * The worker can press "Ask admin to check" (within 7 days).
--     * If the admin approves, the worker is paid and the owner is charged automatically
--       (from task credit first, then from points). If the admin keeps the rejection, nothing changes.
-- =====================================================================
alter table public.submissions
  add column if not exists rej_by uuid,
  add column if not exists rej_at timestamptz,
  add column if not exists appealed boolean not null default false,
  add column if not exists appeal_note text,
  add column if not exists admin_seen boolean not null default false;
create index if not exists submissions_dispute_idx on public.submissions (id)
  where status = 'rejected' and rej_by is not null and not admin_seen;

CREATE OR REPLACE FUNCTION public.review_submission(p_id bigint, p_ok boolean, p_reason text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare s submissions; t tasks; ref uuid; com int; by_owner boolean;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 select * into s from submissions where id=p_id and status='pending' for update;
 if not found then raise exception 'Submission not found'; end if;
 select * into t from tasks where id=s.task_id for update;
 if not (is_admin() or coalesce(t.owner = auth.uid(), false)) then raise exception 'Not allowed'; end if;
 by_owner := t.owner is not null and not is_admin() and t.owner = auth.uid();
 if not p_ok then
  if by_owner and length(trim(coalesce(p_reason,''))) < 3 then
   raise exception 'Please write why you are rejecting this proof';
  end if;
  update submissions
     set status='rejected', reason=nullif(left(trim(coalesce(p_reason,'')),120),''),
         rej_by = case when by_owner then auth.uid() else null end,
         rej_at = now(), admin_seen = false, appealed = false, appeal_note = null
   where id=p_id;
  return;
 end if;
 if t.owner is not null and t.status <> 'live' then raise exception 'Task is closed'; end if;
 if t.done_count>=t.slots then raise exception 'Task is full'; end if;
 update submissions set status='approved' where id=p_id;
 update tasks set done_count=done_count+1, status=case when done_count+1>=slots then 'closed' else status end where id=t.id;
 update profiles set points=points+t.reward_points where id=s.user_id;
 insert into ledger(user_id,kind,points,note) values(s.user_id,'task_reward',t.reward_points,t.title);
 select referred_by into ref from profiles where id=s.user_id;
 if ref is not null and exists(
      select 1 from profiles a join profiles b on b.device_id=a.device_id
       where a.id=s.user_id and b.id=ref and a.device_id is not null) then
  ref:=null;
 end if;
 if ref is not null then
  com:=floor(t.reward_points*setting('referral_percent')/100);
  if com>0 then
   update profiles set points=points+com where id=ref;
   insert into ledger(user_id,kind,points,note,from_user) values(ref,'referral',com,'Friend task commission',s.user_id);
  end if;
  if (select count(*) from submissions where user_id=s.user_id and status='approved')=greatest(1,coalesce(setting('referral_min_tasks'),3)::int)
     and not coalesce((select is_blocked from profiles where id=s.user_id),false) then
   update profiles set points=points+setting('referral_first_bonus')::int where id=ref;
   insert into ledger(user_id,kind,points,note,from_user) values(ref,'referral_bonus',setting('referral_first_bonus')::int,'Friend completed their tasks',s.user_id);
  end if;
 end if;
end $function$;

-- Worker: "Ask admin to check" (once, within 7 days of the rejection)
CREATE OR REPLACE FUNCTION public.appeal_submission(p_id bigint, p_note text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare s submissions;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 select * into s from submissions where id=p_id and user_id=auth.uid() and status='rejected' and rej_by is not null for update;
 if not found then raise exception 'Nothing to appeal'; end if;
 if s.appealed then raise exception 'The admin is already checking this'; end if;
 if s.rej_at is not null and s.rej_at < now() - interval '7 days' then raise exception 'The 7 days to ask for a check are over'; end if;
 update submissions set appealed=true, admin_seen=false, appeal_note=nullif(left(trim(coalesce(p_note,'')),200),'') where id=p_id;
end $function$;

-- Admin decision on a proof the task owner rejected
CREATE OR REPLACE FUNCTION public.admin_decide_dispute(p_id bigint, p_approve boolean, p_note text DEFAULT NULL::text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare s submissions; t tasks; charge numeric := 0; take numeric := 0; short numeric := 0; pts bigint := 0;
        rate numeric; bal numeric; opts bigint; ref uuid; com int;
begin
 if auth.uid() is null or not is_admin() then raise exception 'Admin only'; end if;
 select * into s from submissions where id=p_id and status='rejected' and rej_by is not null for update;
 if not found then raise exception 'This proof was not rejected by a task owner'; end if;
 select * into t from tasks where id=s.task_id for update;
 if not p_approve then
  update submissions set admin_seen=true where id=p_id;
  insert into admin_log(admin_id,action,target,details)
   values(auth.uid(),'dispute_keep',s.user_id,jsonb_build_object('submission',p_id,'task',t.id));
  perform notify(s.user_id,'proof_no',jsonb_build_object('title',t.title,'reason','The admin checked it and the rejection stays'));
  return 'kept';
 end if;
 update submissions set status='approved', admin_seen=true where id=p_id;
 if t.done_count < t.slots then
  update tasks set done_count=done_count+1, status=case when done_count+1>=slots then 'closed' else status end where id=t.id;
  -- a live task still holds the money for this place; a closed or full task has already refunded it
  charge := case when t.status = 'live' then 0 else coalesce(t.price_pkr,0) end;
 else
  charge := coalesce(t.price_pkr,0);
 end if;
 if charge > 0 and t.owner is not null then
  select credit_pkr, points into bal, opts from profiles where id=t.owner for update;
  take := least(coalesce(bal,0), charge);
  if take > 0 then
   update profiles set credit_pkr = credit_pkr - take where id=t.owner;
   insert into ledger(user_id,kind,pkr,note) values(t.owner,'dispute_charge',-take,left('Proof approved by admin: '||t.title,100));
  end if;
  short := charge - take;
  if short > 0 then
   rate := coalesce(nullif(setting('pkr_per_point'),0),0.01);
   pts := least(ceil(short/rate)::bigint, coalesce(opts,0));
   if pts > 0 then
    update profiles set points = points - pts where id=t.owner;
    insert into ledger(user_id,kind,points,note) values(t.owner,'dispute_charge',-pts,left('Proof approved by admin: '||t.title,100));
   end if;
  end if;
  perform notify(t.owner,'adjust',jsonb_build_object('pts',-pts,'pkr',-take));
 end if;
 update profiles set points=points+t.reward_points where id=s.user_id;
 insert into ledger(user_id,kind,points,note) values(s.user_id,'task_reward',t.reward_points,t.title);
 perform notify(s.user_id,'proof_ok',jsonb_build_object('title',t.title,'pts',t.reward_points));
 select referred_by into ref from profiles where id=s.user_id;
 if ref is not null and exists(
      select 1 from profiles a join profiles b on b.device_id=a.device_id
       where a.id=s.user_id and b.id=ref and a.device_id is not null) then
  ref:=null;
 end if;
 if ref is not null then
  com:=floor(t.reward_points*coalesce(setting('referral_percent'),0)/100);
  if com>0 then
   update profiles set points=points+com where id=ref;
   insert into ledger(user_id,kind,points,note,from_user) values(ref,'referral',com,'Friend task commission',s.user_id);
  end if;
 end if;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'dispute_approve',s.user_id,jsonb_build_object('submission',p_id,'task',t.id,'owner',t.owner,'charged_pkr',take,'charged_points',pts));
 return 'approved';
end $function$;

-- Staff get a notification when an owner rejects a proof or a worker asks for a check
create or replace function public.trg_dispute_alert() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
declare a uuid; tt text; msg text;
begin
  select title into tt from tasks where id = new.task_id;
  msg := case when new.appealed and not old.appealed then 'A worker asked you to check a rejected proof'
              else 'A task owner rejected a proof' end || ': "' || left(coalesce(tt,''),60) || '". Open Inbox in the admin panel.';
  for a in select id from profiles
           where (is_admin or staff_role = 'manager') and not coalesce(is_blocked, false) loop
    begin
      perform notify(a, 'announcement', jsonb_build_object('text', msg));
    exception when others then null;
    end;
  end loop;
  return new;
end $f$;
revoke all on function public.trg_dispute_alert() from public, anon, authenticated;
drop trigger if exists a_dispute_alert on public.submissions;
create trigger a_dispute_alert after update on public.submissions
  for each row when ((new.status = 'rejected' and new.rej_by is not null and old.status <> 'rejected')
                  or (new.appealed and not old.appealed))
  execute function public.trg_dispute_alert();

revoke all on function public.appeal_submission(bigint, text) from public, anon;
grant execute on function public.appeal_submission(bigint, text) to authenticated;
revoke all on function public.admin_decide_dispute(bigint, boolean, text) from public, anon;
grant execute on function public.admin_decide_dispute(bigint, boolean, text) to authenticated;
