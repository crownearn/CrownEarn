-- =====================================================================
-- CrownEarn: security_fixes.sql
-- Supabase ke SQL Editor mein poori file ek hi baar chalayen (Run).
-- Yeh file dobara chalane par bhi safe hai (idempotent).
-- Edge functions ko yeh file nahi chhooti (service_role ki ijazat barqarar rehti hai).
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1) BUG FIX: NULL wali shart (sab se zaroori)
--    Pehle: "t.owner = auth.uid()" jab owner NULL ho (admin ke tasks) to
--    nateeja NULL aata tha aur check guzar jata tha.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.review_submission(p_id bigint, p_ok boolean, p_reason text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare s submissions; t tasks; ref uuid; com int;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 select * into s from submissions where id=p_id and status='pending' for update;
 if not found then raise exception 'Submission not found'; end if;
 select * into t from tasks where id=s.task_id for update;
 if not (is_admin() or coalesce(t.owner = auth.uid(), false)) then raise exception 'Not allowed'; end if;
 if not p_ok then
  update submissions set status='rejected',reason=left(trim(p_reason),120) where id=p_id;
  return;
 end if;
 if t.owner is not null and t.status <> 'live' then raise exception 'Task is closed'; end if;
 if t.done_count>=t.slots then raise exception 'Task is full'; end if;
 update submissions set status='approved' where id=p_id;
 update tasks set done_count=done_count+1, status=case when done_count+1>=slots then 'closed' else status end where id=t.id;
 update profiles set points=points+t.reward_points where id=s.user_id;
 insert into ledger(user_id,kind,points,note) values(s.user_id,'task_reward',t.reward_points,t.title);
 select referred_by into ref from profiles where id=s.user_id;
 -- ek hi device par bane referrer/friend ko commission nahi milta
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

-- ---------------------------------------------------------------------
-- 2) Wohi NULL bug: edit_message / delete_message (bina login ke bhi chal jate the)
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.edit_message(p_id bigint, p_body text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare m messages;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 select * into m from messages where id=p_id for update;
 if not found then raise exception 'Message not found'; end if;
 if not ((m.sender='user' and m.user_id=auth.uid()) or (m.sender='admin' and is_admin())) then raise exception 'Not allowed'; end if;
 if m.kind<>'text' or m.deleted then raise exception 'This message cannot be edited'; end if;
 if m.created_at<now()-interval '15 minutes' then raise exception 'You can edit within 15 minutes'; end if;
 if length(trim(p_body)) not between 1 and 500 then raise exception 'Message must be 1 to 500 characters'; end if;
 update messages set body=trim(p_body),edited=true where id=p_id;
end $function$;

CREATE OR REPLACE FUNCTION public.delete_message(p_id bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare m messages;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 select * into m from messages where id=p_id for update;
 if not found then raise exception 'Message not found'; end if;
 if not ((m.sender='user' and m.user_id=auth.uid()) or (m.sender='admin' and is_admin())) then raise exception 'Not allowed'; end if;
 update messages set deleted=true,body='',audio_path=null where id=p_id;
end $function$;

-- ---------------------------------------------------------------------
-- 3) Wohi NULL bug: set_task_info (admin ke tasks ki hidayat koi bhi badal sakta tha)
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_task_info(p_id bigint, p_steps text, p_example text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare t tasks;
begin
  if auth.uid() is null then raise exception 'Login required'; end if;
  select * into t from tasks where id = p_id;
  if not found then raise exception 'Task not found'; end if;
  if not (is_admin() or coalesce(t.owner = auth.uid(), false)) then raise exception 'Not allowed'; end if;
  if length(coalesce(p_steps,'')) > 800 then raise exception 'Instructions are too long (max 800 letters)'; end if;
  if coalesce(p_example,'') <> '' and not is_admin() and split_part(p_example,'/',1) <> auth.uid()::text then
    raise exception 'Invalid picture';
  end if;
  update tasks set steps = nullif(trim(coalesce(p_steps,'')),''), example = nullif(p_example,'') where id = p_id;
end $function$;

-- ---------------------------------------------------------------------
-- 4) submit_task: task ki row par lock (owner ke close karne ke sath takrao se bachao)
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.submit_task(p_task bigint, p_proof text, p_hash text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare t tasks; s submissions;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 if exists(select 1 from profiles where id=auth.uid() and is_blocked) then
  raise exception 'This account is blocked. Please contact support in Help.'; end if;
 if length(coalesce(p_proof,''))<3 or length(p_proof)>600 then raise exception 'Proof is missing or too long'; end if;
 if p_proof like 'file:%' and split_part(split_part(substr(p_proof,6),'|',1),'/',1)<>auth.uid()::text then raise exception 'Invalid proof'; end if;
 if p_hash is not null and exists(select 1 from submissions where proof_hash=p_hash) then
  raise exception 'This screenshot was already used. Please upload your own new screenshot.'; end if;
 select * into t from tasks where id=p_task and status='live' for share;
 if not found then raise exception 'Task not available'; end if;
 if t.owner=auth.uid() then raise exception 'You cannot do your own task'; end if;
 if t.done_count>=t.slots then raise exception 'Task is full'; end if;
 select * into s from submissions where task_id=p_task and user_id=auth.uid() for update;
 if found then
  if s.status<>'rejected' then raise exception 'You already sent proof for this task'; end if;
  if s.tries>=3 then raise exception 'No more tries left for this task'; end if;
  update submissions set proof=p_proof, proof_hash=p_hash, status='pending', reason=null, tries=tries+1, created_at=now() where id=s.id;
 else
  insert into submissions(task_id,user_id,proof,proof_hash) values(p_task,auth.uid(),p_proof,p_hash);
 end if;
end $function$;

-- ---------------------------------------------------------------------
-- 5) Naya: apne live task ko band karke bachi hui slots ka PKR wapas lena
--    (pehle bachi hui slots ka paisa phans jata tha)
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.owner_close_task(p_id bigint)
 RETURNS numeric
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare t tasks; refund numeric;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 select * into t from tasks where id=p_id for update;
 if not found or t.owner is distinct from auth.uid() then raise exception 'Task not found'; end if;
 if t.status <> 'live' then raise exception 'Only a live task can be closed'; end if;
 if exists(select 1 from submissions where task_id=p_id and status='pending') then
  raise exception 'Please review the pending proofs first'; end if;
 refund := t.price_pkr * greatest(t.slots - t.done_count, 0);
 update tasks set status='closed' where id=p_id;
 if refund > 0 then
  update profiles set credit_pkr = credit_pkr + refund where id = t.owner;
  insert into ledger(user_id,kind,pkr,note) values(t.owner,'task_refund',refund,left('Closed: '||t.title,100));
 end if;
 return refund;
end $function$;

-- ---------------------------------------------------------------------
-- 6) Hadd / validation: create_task, admin_add_task, enter_draw
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.create_task(p_title text, p_kind text, p_link text, p_price numeric, p_slots integer, p_logo text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare cost numeric; pts int; tid bigint; mp numeric; ms numeric; k text;
begin
  if auth.uid() is null then raise exception 'Login required'; end if;
  mp := coalesce(setting('min_task_price'), 2); ms := coalesce(setting('min_task_slots'), 5);
  if p_title is null or length(trim(p_title)) < 5 or length(trim(p_title)) > 80
     or p_link is null or length(p_link) > 500 or p_link !~ '^https?://' then
    raise exception 'Invalid title or link'; end if;
  if p_price is null or p_slots is null or p_price < mp or p_slots < ms then raise exception 'Minimum PKR % per task and % people', mp, ms; end if;
  if p_price > 100000 or p_slots > 100000 or round(p_price,2) <> p_price then raise exception 'Invalid price or number of people'; end if;
  if p_logo is not null and split_part(p_logo,'/',1) <> auth.uid()::text then raise exception 'Invalid picture'; end if;
  k := case when p_kind in ('App install','Sign up','Survey','Other') then p_kind else 'Other' end;
  cost := p_price * p_slots;
  pts := floor(p_price * (1 - setting('fee_percent')/100) / setting('pkr_per_point'));
  if pts is null or pts < 1 then raise exception 'Price is too low'; end if;
  update profiles set credit_pkr = credit_pkr - cost where id = auth.uid() and credit_pkr >= cost;
  if not found then raise exception 'Not enough credit'; end if;
  insert into tasks(owner,title,kind,link,price_pkr,reward_points,slots,logo)
    values(auth.uid(),trim(p_title),k,p_link,p_price,pts,p_slots,p_logo) returning id into tid;
  insert into ledger(user_id,kind,pkr,note) values(auth.uid(),'task_created',-cost,trim(p_title));
  return tid;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_add_task(p_title text, p_kind text, p_link text, p_points integer, p_slots integer, p_logo text DEFAULT NULL::text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare tid bigint;
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 if p_title is null or length(trim(p_title)) not between 3 and 120 then raise exception 'Title must be 3 to 120 characters'; end if;
 if coalesce(p_link,'') <> '' and (length(p_link) > 500 or p_link !~ '^https?://') then raise exception 'Invalid link'; end if;
 if p_points is null or p_points < 1 or p_points > 1000000 then raise exception 'Invalid points'; end if;
 if p_slots is null or p_slots < 1 or p_slots > 1000000 then raise exception 'Invalid number of people'; end if;
 if exists(select 1 from tasks where owner is null and title=trim(p_title) and coalesce(link,'')=coalesce(p_link,'') and created_at>now()-interval '60 seconds') then raise exception 'This task was just published. Wait a minute before publishing the same task again.'; end if;
 insert into tasks(owner,title,kind,link,price_pkr,reward_points,slots,status,logo)
  values(null,trim(p_title),coalesce(nullif(p_kind,''),'Other'),nullif(p_link,''),0,p_points,p_slots,'live',p_logo) returning id into tid;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'add_task',null,jsonb_build_object('task',tid,'title',left(trim(p_title),120),'points',p_points,'slots',p_slots));
 return tid;
end $function$;

CREATE OR REPLACE FUNCTION public.enter_draw(p_draw bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare d draws;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 if exists(select 1 from profiles where id = auth.uid() and is_blocked) then
  raise exception 'This account is blocked. Please contact support in Help.'; end if;
 select * into d from draws where id = p_draw for update;
 if not found then raise exception 'Draw not found'; end if;
 if d.status <> 'open' then raise exception 'This draw is closed'; end if;
 if d.ends_at is not null and d.ends_at < now() then raise exception 'This draw has ended'; end if;
 if exists(select 1 from draw_entries where draw_id = p_draw and user_id = auth.uid()) then
  raise exception 'You already joined this draw'; end if;
 if d.entry_cost > 0 then
  update profiles set points = points - d.entry_cost where id = auth.uid() and points >= d.entry_cost;
  if not found then raise exception 'Not enough points'; end if;
  insert into ledger(user_id,kind,points,note) values(auth.uid(),'draw_entry',-d.entry_cost,d.title);
 end if;
 insert into draw_entries(draw_id,user_id) values(p_draw,auth.uid());
end $function$;

-- ---------------------------------------------------------------------
-- 7) Admin ki har ahem karwai admin_log mein darj (pehle sirf admin_adjust karta tha)
-- ---------------------------------------------------------------------
-- Block karte waqt wajah (reason) bhi likhi ja sakti hai; user ko apne lal page par wahi dikhti hai
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS block_reason text;
DROP FUNCTION IF EXISTS public.admin_block(uuid, boolean);
CREATE OR REPLACE FUNCTION public.admin_block(p_user uuid, p_block boolean, p_reason text DEFAULT NULL)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 if exists(select 1 from profiles where id=p_user and is_admin) then raise exception 'You cannot block an admin'; end if;
 update profiles set is_blocked=p_block,
        block_reason = case when p_block then nullif(left(trim(coalesce(p_reason,'')),300),'') else null end
  where id=p_user;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),case when p_block then 'block' else 'unblock' end,p_user,
         case when p_block and nullif(trim(coalesce(p_reason,'')),'') is not null then jsonb_build_object('reason',left(trim(p_reason),300)) else '{}'::jsonb end);
end $function$;

CREATE OR REPLACE FUNCTION public.admin_clear_chat(p_user uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 if p_user is null then delete from messages where true; else delete from messages where user_id=p_user; end if;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'clear_chat',p_user,jsonb_build_object('all',p_user is null));
end $function$;

CREATE OR REPLACE FUNCTION public.review_withdraw(p_id bigint, p_ok boolean, p_note text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare w withdrawals;
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 select * into w from withdrawals where id=p_id and status='pending' for update;
 if not found then raise exception 'Request not found'; end if;
 if p_ok then
  update withdrawals set status='paid',note=left(trim(p_note),60) where id=p_id;
 else
  update withdrawals set status='rejected' where id=p_id;
  update profiles set points=points+w.points where id=w.user_id;
  insert into ledger(user_id,kind,points,note) values(w.user_id,'withdraw_refund',w.points,'Rejected');
 end if;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),case when p_ok then 'withdraw_paid' else 'withdraw_rejected' end,w.user_id,
         jsonb_build_object('withdrawal',p_id,'pkr',w.amount_pkr,'points',w.points));
end $function$;

CREATE OR REPLACE FUNCTION public.review_deposit(p_id bigint, p_ok boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare d deposits;
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 select * into d from deposits where id=p_id and status='pending' for update;
 if not found then raise exception 'Request not found'; end if;
 if p_ok then
  update deposits set status='approved' where id=p_id;
  update profiles set credit_pkr=credit_pkr+d.amount_pkr where id=d.user_id;
  insert into ledger(user_id,kind,pkr,note) values(d.user_id,'deposit',d.amount_pkr,d.method);
 else
  update deposits set status='rejected' where id=p_id;
 end if;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),case when p_ok then 'deposit_approved' else 'deposit_rejected' end,d.user_id,
         jsonb_build_object('deposit',p_id,'pkr',d.amount_pkr));
end $function$;

CREATE OR REPLACE FUNCTION public.set_setting(p_key text, p_value numeric)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 update settings set value=p_value where key=p_key;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'set_setting',null,jsonb_build_object('key',p_key,'value',p_value));
end $function$;

CREATE OR REPLACE FUNCTION public.admin_pick_winner(p_draw bigint, p_user uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare d draws;
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 select * into d from draws where id = p_draw for update;
 if not found then raise exception 'Draw not found'; end if;
 if d.status = 'drawn' then raise exception 'Winner already selected'; end if;
 if not exists(select 1 from draw_entries where draw_id = p_draw and user_id = p_user) then
  raise exception 'This user did not join the draw'; end if;
 update draws set status = 'drawn', winner_id = p_user, drawn_at = now() where id = p_draw;
 if d.prize_points > 0 then
  update profiles set points = points + d.prize_points where id = p_user;
  insert into ledger(user_id,kind,points,note) values(p_user,'draw_win',d.prize_points,d.title);
 end if;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'draw_winner',p_user,jsonb_build_object('draw',p_draw,'points',d.prize_points,'item_prize',d.prize_points=0));
end $function$;

-- ---------------------------------------------------------------------
-- 7b) Lucky draw: CHEEZ wala inaam (prize_points = 0) aur paison wala (prize_points > 0) alag
--     Cheez wale draw mein koi points/PKR nahi diye jate; admin khud inaam deta hai.
-- ---------------------------------------------------------------------
alter table public.draws drop constraint if exists draws_prize_points_check;
alter table public.draws add constraint draws_prize_points_check check (prize_points >= 0);

CREATE OR REPLACE FUNCTION public.admin_create_draw(p_title text, p_prize bigint, p_cost bigint, p_ends timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare i bigint;
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 if length(trim(p_title)) not between 3 and 300 then raise exception 'Title must be 3 to 300 characters'; end if;
 if p_prize < 0 or p_prize > 100000000 or p_cost < 0 or p_cost > 10000000 then raise exception 'Invalid prize or entry cost'; end if;
 insert into draws(title,prize_points,entry_cost,ends_at) values(trim(p_title),p_prize,p_cost,p_ends) returning id into i;
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'draw_create',null,jsonb_build_object('draw',i,'prize',p_prize,'cost',p_cost));
 return i;
end $function$;

-- ---------------------------------------------------------------------
-- 8) settings: har login user ko saari settings parhne ki ijazat nahi
--    (secret/token jaisi chabiyan sirf admin dekh sakta hai)
-- ---------------------------------------------------------------------
DROP POLICY IF EXISTS "settings read" ON public.settings;
CREATE POLICY "settings read" ON public.settings FOR SELECT TO authenticated
 USING (is_admin() OR key !~* '(secret|token|password|private|apikey|api_key|webhook|postback|salt)');

-- ---------------------------------------------------------------------
-- 9) Speed ke liye index (data ya logic nahi badalte)
-- ---------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS ledger_user_idx ON public.ledger (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS submissions_user_idx ON public.submissions (user_id, status);
CREATE INDEX IF NOT EXISTS messages_user_idx ON public.messages (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS withdrawals_user_idx ON public.withdrawals (user_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS deposits_user_idx ON public.deposits (user_id, status);
CREATE INDEX IF NOT EXISTS tasks_status_idx ON public.tasks (status, owner);
CREATE INDEX IF NOT EXISTS profiles_referred_idx ON public.profiles (referred_by);

-- ---------------------------------------------------------------------
-- 9b) Pehle agar push bhejne (net.http_post) mein koi masla aata to notification
--     insert fail ho jata aur us ke sath paise ka kaam (approve/withdraw) bhi ruk jata.
--     Ab push fail ho to sirf warning aati hai, baqi kaam nahi rukta.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.trg_push()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare s text;
begin
 select secret into s from push_config where id=1;
 if s is null then return new; end if;
 begin
  perform net.http_post(
   url:='https://moumogjmoawzxgdpilyl.supabase.co/functions/v1/dynamic-endpoint_push_funtion',
   headers:=jsonb_build_object('Content-Type','application/json','x-push-secret',s),
   body:=jsonb_build_object('id',new.id));
 exception when others then
  raise warning 'push request failed: %', sqlerrm;
 end;
 return new;
end $function$;

CREATE OR REPLACE FUNCTION public.make_ref_code()
 RETURNS text
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare c text;
begin
 loop
  c:=upper(substr(md5(gen_random_uuid()::text),1,7));
  exit when not exists(select 1 from profiles where ref_code=c);
 end loop;
 return c;
end $function$;

-- Admin jab payment number / announcement / withdraw options badle to admin_log mein nishan rahe
CREATE OR REPLACE FUNCTION public.set_text_setting(p_key text, p_text text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;

  if p_key = 'wd_tiers' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Too many options'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then
      raise exception 'Invalid withdrawal options';
    end if;
  end if;
  if p_key = 'ui_layout' then
    if length(coalesce(p_text,'')) > 12000 then raise exception 'Too many edits'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'{}')::jsonb) <> 'object' then raise exception 'Invalid layout'; end if;
  end if;
  if p_key = 'ui_config' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Design settings are too long'; end if;
    perform coalesce(nullif(p_text,''),'{}')::jsonb;
  end if;

  update settings
     set text_value = left(p_text, case when p_key = 'ui_layout' then 12000 when p_key in ('wd_tiers','ui_config') then 4000 else 1000 end)
   where key = p_key
     and key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name',
                 'support_hours','announcement','wd_eta',
                 'wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin');

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name','wd_tiers') then
    insert into admin_log(admin_id,action,target,details)
    values (auth.uid(),'set_text_setting',null,jsonb_build_object('key',p_key,'value',left(coalesce(p_text,''),200)));
  end if;

  if p_key = 'announcement' and length(trim(coalesce(p_text,''))) > 0 and to_regclass('public.notifications') is not null then
    insert into notifications(user_id, kind, data)
    values (null, 'announcement', jsonb_build_object('text', left(trim(p_text), 1000)));
  end if;
end $function$;

-- ---------------------------------------------------------------------
-- 9b) Poori website RESET (sirf admin, aur 'RESET' likhna zaroori)
--     Rakhta hai: sab settings, admin ka apna account (naam, email, admin haq),
--                 admin ke apne tasks (gintiyan 0 ho jati hain), admin ka push subscription.
--     Mita deta hai: baqi sab users (login samet), un ke deposits, withdrawals, points,
--                 ledger, chats, proofs, notifications, lucky draws, user ke banaye tasks,
--                 offerwall log aur admin_log. Admin ke points/credit bhi 0.
-- ---------------------------------------------------------------------
create or replace function public.admin_reset_all(p_confirm text)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare me uuid := auth.uid(); n_users bigint; n_dep bigint; n_wd bigint; n_msg bigint; r record;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if p_confirm is distinct from 'RESET' then raise exception 'Type RESET to confirm'; end if;
  select count(*) into n_users from profiles where id <> me;
  select count(*) into n_dep from deposits;
  select count(*) into n_wd from withdrawals;
  select count(*) into n_msg from messages;

  if to_regclass('public.draw_entries') is not null then delete from draw_entries where true; end if;
  if to_regclass('public.draws') is not null then delete from draws where true; end if;
  if to_regclass('public.notifications') is not null then delete from notifications where true; end if;
  if to_regclass('public.push_subs') is not null then delete from push_subs where user_id <> me; end if;
  if to_regclass('public.messages') is not null then delete from messages where true; end if;
  if to_regclass('public.ledger') is not null then delete from ledger where true; end if;
  if to_regclass('public.submissions') is not null then delete from submissions where true; end if;
  if to_regclass('public.withdrawals') is not null then delete from withdrawals where true; end if;
  if to_regclass('public.deposits') is not null then delete from deposits where true; end if;
  if to_regclass('public.offer_events') is not null then delete from offer_events where true; end if;
  if to_regclass('public.staff_invites') is not null then delete from staff_invites where true; end if;
  delete from tasks where owner is not null;
  update tasks set done_count = 0 where true;
  update profiles set referred_by = null where id = me;
  -- any other table (also ones added later) that points at a user without ON DELETE CASCADE:
  -- remove the other users' rows first so the user delete below can never be blocked
  for r in
    select c.conrelid::regclass as tbl, a.attname as col
      from pg_constraint c
      join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
     where c.contype = 'f' and array_length(c.conkey, 1) = 1
       and c.confrelid in ('public.profiles'::regclass, 'auth.users'::regclass)
       and c.confdeltype in ('a', 'r')
       and c.conrelid <> 'public.profiles'::regclass
       and c.conrelid <> 'public.tasks'::regclass
  loop
    begin
      execute format('delete from %s where %I is not null and %I <> $1', r.tbl, r.col, r.col) using me;
    exception when others then null;
    end;
  end loop;
  delete from profiles where id <> me;
  delete from auth.users where id <> me;
  update profiles set points = 0, credit_pkr = 0, streak = 0, last_claim = null,
         notif_read_at = now(), flag = null, is_blocked = false where id = me;
  delete from admin_log where true;
  insert into admin_log(admin_id, action, target, details)
    values (me, 'reset_all', null, jsonb_build_object('users_removed', n_users, 'deposits', n_dep, 'withdrawals', n_wd, 'messages', n_msg));
  return jsonb_build_object('users_removed', n_users, 'deposits', n_dep, 'withdrawals', n_wd, 'messages', n_msg);
end $function$;

-- ---------------------------------------------------------------------
-- 9c) TEAM: Owner (aap) + Manager + Viewer
--     Owner  : sab kuch (settings, points adjust, naye tasks/draws, reset, team)
--     Manager: roz ka kaam: deposit/withdraw/proof/task review, chat, block, draw band/winner
--     Viewer : sirf dekh sakta hai, kuch badal nahi sakta
--     Dawat (invite) email se: jis Gmail ko dawat di, wo us Gmail se login kare to
--     "Accept / Decline" aata hai. Accept karte hi role lag jata hai.
-- ---------------------------------------------------------------------
alter table public.profiles add column if not exists staff_role text;
do $$ begin
  alter table public.profiles add constraint profiles_staff_role_chk check (staff_role in ('manager','viewer'));
exception when duplicate_object then null; end $$;

create table if not exists public.staff_invites (
  id bigserial primary key,
  email text not null,
  role text not null check (role in ('manager','viewer')),
  status text not null default 'pending' check (status in ('pending','accepted','declined','revoked')),
  invited_by uuid,
  created_at timestamptz not null default now(),
  responded_at timestamptz
);
alter table public.staff_invites enable row level security;
create unique index if not exists staff_invites_one_pending on public.staff_invites (lower(email)) where status = 'pending';

create or replace function public.staff_role() returns text
language sql stable security definer set search_path to 'public' as $f$
  select case when is_admin() then 'owner'
              else (select p.staff_role from profiles p where p.id = auth.uid() and not coalesce(p.is_blocked,false)) end
$f$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path to 'public' as $f$
  select coalesce(public.staff_role() is not null, false) $f$;
create or replace function public.can_manage() returns boolean
language sql stable security definer set search_path to 'public' as $f$
  select coalesce(public.staff_role() in ('owner','manager'), false) $f$;

create or replace function public._staff_my_email() returns text
language sql stable security definer set search_path to 'public' as $f$
  select lower(u.email) from auth.users u where u.id = auth.uid() and u.email_confirmed_at is not null $f$;

create or replace function public.staff_invite(p_email text, p_role text) returns bigint
language plpgsql security definer set search_path to 'public' as $f$
declare v_email text := lower(trim(coalesce(p_email,''))); v_uid uuid; v_adm boolean; v_id bigint;
begin
  if not is_admin() then raise exception 'Owner only'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Enter a valid email'; end if;
  if p_role not in ('manager','viewer') then raise exception 'Role must be manager or viewer'; end if;
  select id, coalesce(is_admin,false) into v_uid, v_adm from profiles where lower(email) = v_email limit 1;
  if v_adm then raise exception 'This email is already an owner'; end if;
  update staff_invites set role = p_role, created_at = now(), invited_by = auth.uid()
   where lower(email) = v_email and status = 'pending' returning id into v_id;
  if v_id is null then
    insert into staff_invites(email, role, invited_by) values (v_email, p_role, auth.uid()) returning id into v_id;
  end if;
  if v_uid is not null then perform notify(v_uid, 'staff_invite', jsonb_build_object('role', p_role)); end if;
  insert into admin_log(admin_id, action, target, details)
    values (auth.uid(), 'staff_invite', v_uid, jsonb_build_object('email', v_email, 'role', p_role));
  return v_id;
end $f$;

create or replace function public.staff_my_invites()
returns table(id bigint, role text, invited_by_name text, created_at timestamptz)
language sql stable security definer set search_path to 'public' as $f$
  select i.id, i.role, (select p.name from profiles p where p.id = i.invited_by), i.created_at
    from staff_invites i
   where i.status = 'pending' and lower(i.email) = public._staff_my_email()
   order by i.id desc $f$;

create or replace function public.staff_respond(p_id bigint, p_accept boolean) returns text
language plpgsql security definer set search_path to 'public' as $f$
declare i staff_invites; me text := public._staff_my_email();
begin
  if auth.uid() is null or me is null then raise exception 'Verify your email first'; end if;
  select * into i from staff_invites where id = p_id and status = 'pending' for update;
  if not found or lower(i.email) <> me then raise exception 'Invitation not found'; end if;
  if is_admin() then raise exception 'You are already an owner'; end if;
  if p_accept then
    update profiles set staff_role = i.role where id = auth.uid();
    update staff_invites set status = 'accepted', responded_at = now() where id = p_id;
  else
    update staff_invites set status = 'declined', responded_at = now() where id = p_id;
  end if;
  if i.invited_by is not null then
    perform notify(i.invited_by, 'staff_reply', jsonb_build_object('email', me, 'role', i.role, 'ok', p_accept));
  end if;
  insert into admin_log(admin_id, action, target, details)
    values (i.invited_by, case when p_accept then 'staff_accept' else 'staff_decline' end, auth.uid(), jsonb_build_object('email', me, 'role', i.role));
  return case when p_accept then i.role else null end;
end $f$;

create or replace function public.staff_list() returns jsonb
language plpgsql stable security definer set search_path to 'public' as $f$
begin
  if not is_admin() then raise exception 'Owner only'; end if;
  return jsonb_build_object(
    'staff', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'email', p.email, 'role', p.staff_role) order by p.name)
                         from profiles p where p.staff_role is not null and not coalesce(p.is_admin,false)), '[]'::jsonb),
    'invites', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'email', x.email, 'role', x.role, 'status', x.status, 'at', x.created_at) order by x.id desc)
                         from (select * from staff_invites where status in ('pending','declined') order by id desc limit 50) x), '[]'::jsonb));
end $f$;

create or replace function public.staff_remove(p_user uuid) returns void
language plpgsql security definer set search_path to 'public' as $f$
begin
  if not is_admin() then raise exception 'Owner only'; end if;
  update profiles set staff_role = null where id = p_user and not coalesce(is_admin,false);
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'staff_remove', p_user, '{}'::jsonb);
end $f$;

create or replace function public.staff_set_role(p_user uuid, p_role text) returns void
language plpgsql security definer set search_path to 'public' as $f$
begin
  if not is_admin() then raise exception 'Owner only'; end if;
  if p_role not in ('manager','viewer') then raise exception 'Role must be manager or viewer'; end if;
  update profiles set staff_role = p_role where id = p_user and staff_role is not null and not coalesce(is_admin,false);
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'staff_role', p_user, jsonb_build_object('role', p_role));
end $f$;

create or replace function public.staff_revoke(p_id bigint) returns void
language plpgsql security definer set search_path to 'public' as $f$
begin
  if not is_admin() then raise exception 'Owner only'; end if;
  update staff_invites set status = 'revoked', responded_at = now() where id = p_id and status = 'pending';
end $f$;

-- Purane admin functions: roz ke kaam Manager ko, sirf dekhna Viewer ko. Baqi sirf Owner.
do $$
declare r record; def text;
begin
  for r in select p.oid from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.proname = any(array[
              'review_deposit','review_withdraw','review_submission','review_task','admin_close_task','admin_block',
              'admin_close_draw','admin_pick_winner','admin_reply','admin_media','admin_voice','mark_read',
              'delete_message','edit_message','set_task_info'])
  loop
    def := pg_get_functiondef(r.oid);
    if position('is_admin()' in def) > 0 then execute replace(def, 'is_admin()', 'can_manage()'); end if;
  end loop;
  for r in select p.oid from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.proname = any(array['admin_stats','admin_draw_entries'])
  loop
    def := pg_get_functiondef(r.oid);
    if position('is_admin()' in def) > 0 then execute replace(def, 'is_admin()', 'is_staff()'); end if;
  end loop;
  -- dekhne ki ijazat (SELECT) team ko
  for r in select tablename, policyname, qual from pg_policies
            where schemaname = 'public' and cmd = 'SELECT'
              and tablename in ('profiles','tasks','submissions','deposits','withdrawals','ledger','messages','draws','draw_entries','admin_log')
              and qual like '%is_admin()%'
  loop
    execute format('alter policy %I on public.%I using (%s)', r.policyname, r.tablename, replace(r.qual, 'is_admin()', 'is_staff()'));
  end loop;
end $$;

-- Storage: team proofs/voice/chat media dekh sake, Manager voice/media bhej sake (naye, additive policies)
do $$
begin
  execute 'drop policy if exists "staff read files" on storage.objects';
  execute $p$create policy "staff read files" on storage.objects for select to authenticated using (bucket_id in ('proofs','voice','chatmedia') and public.is_staff())$p$;
  execute 'drop policy if exists "manager upload chat files" on storage.objects';
  execute $p$create policy "manager upload chat files" on storage.objects for insert to authenticated with check (bucket_id in ('voice','chatmedia') and public.can_manage())$p$;
exception when others then
  raise notice 'storage policies skipped: %', sqlerrm;
end $$;

-- ---------------------------------------------------------------------
-- 10) Functions ki ijazat (EXECUTE) band karke sirf zaroori kholna
--     Pehle har function par PUBLIC/anon/authenticated ko ijazat thi, jis se
--     credit_offer, notify, cleanup_core jaise andar ke functions koi bhi
--     API se chala sakta tha.
-- ---------------------------------------------------------------------
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT p.oid::regprocedure AS f
      FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
     WHERE n.nspname = 'public' AND p.prokind = 'f'
       AND NOT EXISTS (SELECT 1 FROM pg_depend d WHERE d.objid = p.oid AND d.deptype = 'e')
  LOOP
    BEGIN
      EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated', r.f);
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', r.f);
    EXCEPTION WHEN OTHERS THEN
      RAISE NOTICE 'could not change privileges of %: %', r.f, SQLERRM;
    END;
  END LOOP;
END $$;

-- Login se pehle (anon) sirf yeh chahiye: is_admin (RLS policies ke liye) aur login page ke stats
GRANT EXECUTE ON FUNCTION public.is_admin()        TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff()        TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.can_manage()      TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.staff_role()      TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.public_stats()    TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.recent_payouts()  TO anon, authenticated;

-- Login ke baad website jo functions bulati hai (admin wale andar se is_admin() check karte hain)
DO $$
DECLARE n text;
BEGIN
  FOREACH n IN ARRAY ARRAY[
    'admin_add_task','admin_adjust','admin_reset_all','admin_block','admin_cancel_draw','admin_clear_chat','admin_close_draw',
    'admin_close_task','admin_create_draw','admin_draw_entries','admin_media','admin_pick_winner','admin_reply',
    'admin_set_public','admin_stats','admin_voice','staff_invite','staff_my_invites','staff_respond','staff_list','staff_remove','staff_set_role','staff_revoke','apply_referral','bot_faq','claim_bonus','cleanup_old',
    'clear_my_notifs','create_task','delete_message','draw_board','drop_push_sub','edit_message','enter_draw',
    'get_referrals','mark_notifs_read','mark_read','owner_close_task','register_device','request_deposit',
    'request_withdraw','request_withdraw_tier','review_deposit','review_submission','review_task',
    'review_withdraw','save_push_sub','send_media','send_message','send_voice','set_contact_setting',
    'set_guide_pages','set_guide_setting','set_help_guide','set_setting','set_task_info','set_terms',
    'set_text_setting','submit_task','weekly_board']
  LOOP
    BEGIN
      EXECUTE format('GRANT EXECUTE ON FUNCTION public.%I TO authenticated',n);
    EXCEPTION WHEN undefined_function THEN
      RAISE NOTICE 'skip %, function not found', n;
    END;
  END LOOP;
END $$;

-- Aainda naye functions par khud ba khud ijazat na mile
DO $$
BEGIN
  BEGIN
    ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated, PUBLIC;
    ALTER DEFAULT PRIVILEGES REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
  EXCEPTION WHEN OTHERS THEN RAISE NOTICE 'default privileges (current role): %', SQLERRM; END;
  BEGIN
    EXECUTE 'ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated, PUBLIC';
  EXCEPTION WHEN OTHERS THEN RAISE NOTICE 'default privileges (supabase_admin) skipped: %', SQLERRM; END;
END $$;

-- ---------------------------------------------------------------------
-- Check (chalane ke baad yeh select chalayen): anon_can_run sab false hona chahiye
-- sirf is_admin / public_stats / recent_payouts true hon.
-- ---------------------------------------------------------------------
-- select p.proname, has_function_privilege('anon', p.oid,'execute') as anon_can_run,
--        has_function_privilege('authenticated', p.oid,'execute') as user_can_run
--   from pg_proc p join pg_namespace n on n.oid=p.pronamespace
--  where n.nspname='public' order by 2 desc, 3 desc, 1;

-- =====================================================================
-- 11) Doosri chat se aaye fixes (fix1, fix2, fix3) - yahan akhir mein taake mere upar ke
--     versions in ko overwrite na karein. Dobara chalana mehfooz hai.
-- =====================================================================

-- ----- 11a) fix1: offerwall reversal, referral device check, Pakistan time -----
-- =====================================================================
-- CrownEarn fix #1: offerwall reversal + referral device check + Pakistan time
-- Supabase > SQL Editor mein poora paste karke Run karein.
-- Koi data delete nahi hota. Sirf ek naya column + functions badalte hain.
-- =====================================================================

-- (A) offer_events mein referral commission ka record (reversal ke liye)
alter table public.offer_events add column if not exists ref_user uuid;
alter table public.offer_events add column if not exists ref_points bigint not null default 0;

-- (B) credit_offer: ab "ek hi device" wale referrer ko commission nahi milta,
--     aur commission ka record offer_events mein rakha jata hai.
create or replace function public.credit_offer(p_user uuid, p_points bigint, p_network text, p_txn text, p_payout numeric, p_raw jsonb)
 returns text
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare blk boolean; ref uuid; com bigint; ins int;
begin
  if p_points is null or p_points <= 0 then return 'ignored_zero'; end if;

  insert into offer_events(network, txn_id, user_id, points, payout_usd, status, raw)
  values (p_network, p_txn, p_user, p_points, p_payout, 'credited', p_raw)
  on conflict (network, txn_id) do nothing;
  get diagnostics ins = row_count;
  if ins = 0 then return 'duplicate'; end if;

  select is_blocked, referred_by into blk, ref from profiles where id = p_user for update;
  if not found then
    update offer_events set status = 'no_user' where network = p_network and txn_id = p_txn;
    return 'no_user';
  end if;
  if blk then
    update offer_events set status = 'blocked' where network = p_network and txn_id = p_txn;
    return 'blocked';
  end if;

  update profiles set points = points + p_points where id = p_user;
  insert into ledger(user_id, kind, points, note)
  values (p_user, 'task_reward', p_points, left('Offerwall: ' || p_network, 100));

  perform notify(p_user, 'proof_ok',
    jsonb_build_object('title', 'Offerwall: ' || p_network, 'pts', p_points, 'offer', true));

  -- ek hi device par bane referrer/friend ko commission nahi milta (tasks ki tarah)
  if ref is not null and exists(
       select 1 from profiles a join profiles b on b.device_id = a.device_id
        where a.id = p_user and b.id = ref and a.device_id is not null) then
    ref := null;
  end if;

  if ref is not null then
    com := floor(p_points * coalesce(setting('referral_percent'), 0) / 100);
    if com > 0 then
      update profiles set points = points + com where id = ref;
      insert into ledger(user_id, kind, points, note, from_user)
      values (ref, 'referral', com, 'Friend offer commission', p_user);
      update offer_events set ref_user = ref, ref_points = com
       where network = p_network and txn_id = p_txn;
    end if;
  end if;

  return 'credited';
end
$function$;

-- (C) Naya: reverse_offer - network offer wapas le to points bhi wapas kat jate hain.
--     Agar user pehle hi points kharch kar chuka ho to jitne bache hain utne kat'te hain
--     (balance kabhi minus nahi hota) aur status 'reversed_partial' ho jata hai.
create or replace function public.reverse_offer(p_network text, p_txn text)
 returns text
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare e offer_events; cur bigint; take bigint; rtake bigint; rcur bigint; partial boolean := false;
begin
  select * into e from offer_events where network = p_network and txn_id = p_txn for update;
  if not found then return 'not_found'; end if;
  if e.status <> 'credited' then return 'skip_' || e.status; end if;

  select points into cur from profiles where id = e.user_id for update;
  take := least(e.points, coalesce(cur, 0));
  if take > 0 then
    update profiles set points = points - take where id = e.user_id;
    insert into ledger(user_id, kind, points, note)
    values (e.user_id, 'offer_reversal', -take, left('Offer reversed: ' || p_network, 100));
  end if;
  if take < e.points then partial := true; end if;

  if e.ref_user is not null and e.ref_points > 0 then
    select points into rcur from profiles where id = e.ref_user for update;
    rtake := least(e.ref_points, coalesce(rcur, 0));
    if rtake > 0 then
      update profiles set points = points - rtake where id = e.ref_user;
      insert into ledger(user_id, kind, points, note, from_user)
      values (e.ref_user, 'offer_reversal', -rtake, 'Friend offer reversed', e.user_id);
    end if;
    if rtake < e.ref_points then partial := true; end if;
  end if;

  update offer_events
     set status = case when partial then 'reversed_partial' else 'reversed' end
   where id = e.id;
  insert into admin_log(admin_id, action, target, details)
  values (null, 'offer_reversed', e.user_id,
          jsonb_build_object('network', p_network, 'txn', p_txn, 'points', e.points, 'taken', take, 'partial', partial));
  return case when partial then 'reversed_partial' else 'reversed' end;
end
$function$;

-- (D) Hifazat: ye functions sirf server (service_role) chala sakay, app ke users nahi.
revoke execute on function public.credit_offer(uuid, bigint, text, text, numeric, jsonb) from public, anon, authenticated;
revoke execute on function public.reverse_offer(text, text) from public, anon, authenticated;
revoke execute on function public.notify(uuid, text, jsonb) from public, anon, authenticated;
revoke execute on function public.cleanup_core() from public, anon, authenticated;
grant execute on function public.credit_offer(uuid, bigint, text, text, numeric, jsonb) to service_role;
grant execute on function public.reverse_offer(text, text) to service_role;

-- (E) Pakistan ka waqt (Asia/Karachi): roz ka bonus
create or replace function public.claim_bonus()
 returns integer
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare p profiles; n int; b int; today date := (now() at time zone 'Asia/Karachi')::date;
begin
 select * into p from profiles where id=auth.uid() for update;
 if not found then raise exception 'Login required'; end if;
 if p.is_blocked then raise exception 'This account is blocked. Please contact support in Help.'; end if;
 if p.last_claim=today then raise exception 'Already claimed today'; end if;
 n:=case when p.last_claim=today-1 then p.streak+1 else 1 end;
 b:=case when n%7=0 then 200 else coalesce(setting('daily_bonus'),0)::int end;
 update profiles set streak=n,last_claim=today,points=points+b where id=p.id;
 insert into ledger(user_id,kind,points,note) values(p.id,'daily_bonus',b,'Day '||n);
 return b;
end $function$;

-- (F) Pakistan ka waqt: ودڈرا کی روزانہ حد
create or replace function public.wd_limit_check(p_amount numeric)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare mc numeric := coalesce(setting('wd_max_per_day'),0); mp numeric := coalesce(setting('wd_max_pkr_day'),0); c int; s numeric;
begin
  select count(*), coalesce(sum(amount_pkr),0) into c, s
    from withdrawals
   where user_id = auth.uid() and status in ('pending','paid')
     and created_at >= (date_trunc('day', now() at time zone 'Asia/Karachi') at time zone 'Asia/Karachi');
  if mc > 0 and c >= mc then raise exception 'Daily withdrawal limit reached (% per day). Please try again tomorrow.', mc; end if;
  if mp > 0 and s + p_amount > mp then raise exception 'Daily withdrawal limit is PKR %. Please try again tomorrow.', mp; end if;
end $function$;

-- ----- 11b) fix2: lucky draw winner notification + drawn_at -----
-- =====================================================================
-- CrownEarn fix #2: Lucky Draw winner ko notification + jeetne ki taareekh
-- Supabase > SQL Editor mein poora paste karke Run karein. Koi data delete nahi hota.
-- =====================================================================

-- (A) Winner chunne par user ko notification (app mein bell + phone push) milti hai
create or replace function public.admin_pick_winner(p_draw bigint, p_user uuid)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare d draws;
begin
 if not can_manage() then raise exception 'Admin only'; end if;
 select * into d from draws where id = p_draw for update;
 if not found then raise exception 'Draw not found'; end if;
 if d.status = 'drawn' then raise exception 'Winner already selected'; end if;
 if not exists(select 1 from draw_entries where draw_id = p_draw and user_id = p_user) then
  raise exception 'This user did not join the draw'; end if;
 update draws set status = 'drawn', winner_id = p_user, drawn_at = now() where id = p_draw;
 if d.prize_points > 0 then
  update profiles set points = points + d.prize_points where id = p_user;
  insert into ledger(user_id,kind,points,note) values(p_user,'draw_win',d.prize_points,d.title);
 end if;
 perform notify(p_user, 'draw_win',
   jsonb_build_object('title', left(btrim(split_part(d.title,'|',1)),100), 'pts', d.prize_points));
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'draw_winner',p_user,jsonb_build_object('draw',p_draw,'points',d.prize_points,'item_prize',d.prize_points=0));
end $function$;

-- (B) draw_board mein jeetne ki taareekh (drawn_at) bhi aati hai, taake app
--     sirf haal hi mein jeetne walon ko mubarakbad screen dikhaye
create or replace function public.draw_board()
 returns json
 language sql
 stable security definer
 set search_path to 'public'
as $function$
 select json_build_object(
  'draws', coalesce((select json_agg(x order by x.id desc) from (
     select d.id, d.title, d.prize_points, d.entry_cost, d.status, d.ends_at,
            (select count(*) from draw_entries e where e.draw_id = d.id) as entries,
            exists(select 1 from draw_entries e where e.draw_id = d.id and e.user_id = auth.uid()) as joined
     from draws d where d.status in ('open','closed')) x), '[]'::json),
  'winners', coalesce((select json_agg(w) from (
     select d.id, d.title, d.prize_points, left(p.name,1)||'***' as name, (d.winner_id = auth.uid()) as me, d.drawn_at
     from draws d join profiles p on p.id = d.winner_id
     where d.status = 'drawn' order by d.drawn_at desc limit 10) w), '[]'::json)) $function$;

-- ----- 11c) fix3: submit_task hash lazmi, set_text_setting upsert -----
-- =====================================================================
-- CrownEarn fix #3: chhoti ghaltiyan (security + silent failures)
-- Supabase > SQL Editor mein poora paste karke Run karein. Koi data delete nahi hota.
-- =====================================================================

-- (A) Screenshot ke saath hash lazmi: pehle hash khali chhor kar duplicate check se bacha ja sakta tha
create or replace function public.submit_task(p_task bigint, p_proof text, p_hash text default null)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare t tasks; s submissions;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 if exists(select 1 from profiles where id=auth.uid() and is_blocked) then
  raise exception 'This account is blocked. Please contact support in Help.'; end if;
 if length(coalesce(p_proof,''))<3 or length(p_proof)>600 then raise exception 'Proof is missing or too long'; end if;
 if p_proof like 'file:%' and split_part(split_part(substr(p_proof,6),'|',1),'/',1)<>auth.uid()::text then raise exception 'Invalid proof'; end if;
 if p_proof like 'file:%' and (p_hash is null or p_hash !~ '^[0-9a-f]{64}$') then
  raise exception 'Please update the app and upload your screenshot again.'; end if;
 if p_hash is not null and exists(select 1 from submissions where proof_hash=p_hash) then
  raise exception 'This screenshot was already used. Please upload your own new screenshot.'; end if;
 select * into t from tasks where id=p_task and status='live' for share;
 if not found then raise exception 'Task not available'; end if;
 if t.owner=auth.uid() then raise exception 'You cannot do your own task'; end if;
 if t.done_count>=t.slots then raise exception 'Task is full'; end if;
 select * into s from submissions where task_id=p_task and user_id=auth.uid() for update;
 if found then
  if s.status<>'rejected' then raise exception 'You already sent proof for this task'; end if;
  if s.tries>=3 then raise exception 'No more tries left for this task'; end if;
  update submissions set proof=p_proof, proof_hash=p_hash, status='pending', reason=null, tries=tries+1, created_at=now() where id=s.id;
 else
  insert into submissions(task_id,user_id,proof,proof_hash) values(p_task,auth.uid(),p_proof,p_hash);
 end if;
end $function$;

-- (B) Admin settings: agar koi text setting (jaise announcement) database mein pehli baar save ho
--     to pehle chup chaap save nahi hoti thi. Ab nayi bhi ban jati hai.
create or replace function public.set_text_setting(p_key text, p_text text)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;

  if p_key = 'wd_tiers' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Too many options'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then
      raise exception 'Invalid withdrawal options';
    end if;
  end if;
  if p_key = 'ui_layout' then
    if length(coalesce(p_text,'')) > 12000 then raise exception 'Too many edits'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'{}')::jsonb) <> 'object' then raise exception 'Invalid layout'; end if;
  end if;
  if p_key = 'ui_config' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Design settings are too long'; end if;
    perform coalesce(nullif(p_text,''),'{}')::jsonb;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name',
               'support_hours','announcement','wd_eta',
               'wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin') then
    insert into settings(key, value, text_value)
    values (p_key, 0, left(p_text, case when p_key = 'ui_layout' then 12000 when p_key in ('wd_tiers','ui_config') then 4000 else 1000 end))
    on conflict (key) do update set text_value = excluded.text_value;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name','wd_tiers') then
    insert into admin_log(admin_id,action,target,details)
    values (auth.uid(),'set_text_setting',null,jsonb_build_object('key',p_key,'value',left(coalesce(p_text,''),200)));
  end if;

  if p_key = 'announcement' and length(trim(coalesce(p_text,''))) > 0 and to_regclass('public.notifications') is not null then
    insert into notifications(user_id, kind, data)
    values (null, 'announcement', jsonb_build_object('text', left(trim(p_text), 1000)));
  end if;
end $function$;

-- =====================================================================
-- 12) Login se pehle "About / Contact" ke liye: sirf support email aur WhatsApp wapas deta hai
--     (koi aur setting nahi). Dobara chalana safe hai.
-- =====================================================================
create or replace function public.public_contact()
 returns jsonb
 language sql
 stable
 security definer
 set search_path to 'public'
as $function$
  select jsonb_build_object(
    'wa', (select text_value from public.settings where key = 'support_whatsapp'),
    'em', (select text_value from public.settings where key = 'support_email'));
$function$;
revoke all on function public.public_contact() from public;
grant execute on function public.public_contact() to anon, authenticated;

-- =====================================================================
-- 13) Ehtiyati saaf-safai (RLS pehle se hifazat karta hai, yeh dusri tah hai)
--     - Bina login wale (anon) se tamam tables par likhne ki ijazat hata di.
--     - Login wale se TRUNCATE / REFERENCES / TRIGGER hata diye (RLS TRUNCATE ko nahi rokta).
--     Padhna aur login walon ka likhna (RLS ke andar) wese hi chalta hai. Dobara chalana safe hai.
-- =====================================================================
revoke insert, update, delete, truncate, references, trigger on all tables in schema public from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
alter default privileges in schema public revoke insert, update, delete, truncate, references, trigger on tables from anon;
alter default privileges in schema public revoke truncate, references, trigger on tables from authenticated;

-- =====================================================================
-- 14) Announcement ki SHEDULING (kisi waqt par khud ba khud bhejna)
--     - Admin panel mein announcement likh kar "5 min baad / 1 ghanta baad / tareekh aur waqt" chun sakta hai.
--     - Har minute ek chhota kaam (pg_cron) dekhta hai ke kis ka waqt ho gaya aur use bhej deta hai
--       (home par announcement + sab phones ko notification, bilkul "Send now" ki tarah).
--     - Sirf owner (is_admin) lagata, dekhta aur cancel karta hai. Dobara chalana safe hai.
--     - Agar pg_cron band ho to neeche ka DO block khamosh rahega; Dashboard > Database > Extensions mein
--       "pg_cron" ON karke yeh section dobara chala dein.
-- =====================================================================
create table if not exists public.scheduled_announcements(
  id bigserial primary key,
  body text not null check (length(btrim(body)) between 1 and 1000),
  send_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','sent','cancelled')),
  created_by uuid,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
alter table public.scheduled_announcements enable row level security;
revoke all on public.scheduled_announcements from anon, authenticated;
revoke all on sequence public.scheduled_announcements_id_seq from anon, authenticated;
create index if not exists scheduled_announcements_due on public.scheduled_announcements(send_at) where status = 'pending';

-- Jin ka waqt ho gaya unhe bhejta hai (cron har minute chalata hai). Koi bahar se nahi chala sakta.
create or replace function public.run_scheduled_announcements()
 returns integer
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare r record; n integer := 0;
begin
  for r in
    select id, body from public.scheduled_announcements
    where status = 'pending' and send_at <= now()
    order by send_at, id
    for update skip locked
  loop
    insert into settings(key, value, text_value) values ('announcement', 0, left(r.body, 1000))
      on conflict (key) do update set text_value = excluded.text_value;
    if to_regclass('public.notifications') is not null then
      insert into notifications(user_id, kind, data)
      values (null, 'announcement', jsonb_build_object('text', left(trim(r.body), 1000)));
    end if;
    update public.scheduled_announcements set status = 'sent', sent_at = now() where id = r.id;
    n := n + 1;
  end loop;
  return n;
end $function$;

create or replace function public.schedule_announcement(p_text text, p_send_at timestamptz)
 returns bigint
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare v bigint;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if length(btrim(coalesce(p_text,''))) = 0 then raise exception 'Write the announcement first'; end if;
  if length(p_text) > 1000 then raise exception 'Announcement is too long'; end if;
  if p_send_at is null then raise exception 'Pick a date and time'; end if;
  if p_send_at < now() - interval '1 minute' then raise exception 'That time has already passed'; end if;
  if p_send_at > now() + interval '365 days' then raise exception 'Too far in the future'; end if;
  if (select count(*) from public.scheduled_announcements where status = 'pending') >= 50 then
    raise exception 'Too many scheduled announcements. Cancel some first.'; end if;
  insert into public.scheduled_announcements(body, send_at, created_by)
  values (btrim(p_text), p_send_at, auth.uid()) returning id into v;
  insert into admin_log(admin_id, action, target, details)
  values (auth.uid(), 'schedule_announcement', null, jsonb_build_object('id', v, 'at', p_send_at, 'text', left(btrim(p_text), 200)));
  return v;
end $function$;

create or replace function public.cancel_scheduled_announcement(p_id bigint)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  update public.scheduled_announcements set status = 'cancelled' where id = p_id and status = 'pending';
  if not found then raise exception 'Already sent or cancelled'; end if;
end $function$;

-- Admin ki list + yeh bhi batata hai ke har-minute wala kaam (cron) chal raha hai ya nahi
create or replace function public.list_scheduled_announcements()
 returns json
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare cron_on boolean := false; items json;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if to_regclass('cron.job') is not null then
    begin
      execute $q$select exists(select 1 from cron.job where jobname = 'ce_scheduled_announcements' and active)$q$ into cron_on;
    exception when others then cron_on := false;
    end;
  end if;
  select coalesce(json_agg(x order by x.sort_t desc), '[]'::json) into items from (
    select id, body, send_at, status, sent_at,
           case when status = 'pending' then send_at + interval '100 years' else coalesce(sent_at, send_at) end as sort_t
    from public.scheduled_announcements
    where status = 'pending' or created_at > now() - interval '7 days'
    order by 6 desc limit 30
  ) x;
  return json_build_object('cron', cron_on, 'items', items);
end $function$;

revoke execute on function public.run_scheduled_announcements() from public, anon, authenticated;
revoke execute on function public.schedule_announcement(text, timestamptz) from public, anon;
revoke execute on function public.cancel_scheduled_announcement(bigint) from public, anon;
revoke execute on function public.list_scheduled_announcements() from public, anon;
grant execute on function public.schedule_announcement(text, timestamptz) to authenticated;
grant execute on function public.cancel_scheduled_announcement(bigint) to authenticated;
grant execute on function public.list_scheduled_announcements() to authenticated;

-- Har minute chalane wala kaam (pg_cron). Na chale to koi ghalti nahi, sirf notice aata hai.
do $cron$
begin
  begin
    create extension if not exists pg_cron;
  exception when others then
    raise notice 'pg_cron abhi ON nahi: % (Dashboard > Database > Extensions mein ON karein)', sqlerrm;
  end;
  if to_regnamespace('cron') is not null then
    begin
      perform cron.unschedule('ce_scheduled_announcements');
    exception when others then null;
    end;
    perform cron.schedule('ce_scheduled_announcements', '* * * * *', 'select public.run_scheduled_announcements()');
  end if;
exception when others then
  raise notice 'cron schedule nahi laga: %', sqlerrm;
end
$cron$;


-- ============================================================
-- 15. Admin points/credit adjust: user ko notification bhi jaye
-- ============================================================
create or replace function public.admin_adjust(p_user uuid, p_points bigint, p_pkr numeric, p_note text)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare p profiles;
begin
 if not is_admin() then raise exception 'Admin only'; end if;
 if p_points = 0 and p_pkr = 0 then raise exception 'Enter points or credit'; end if;
 if length(trim(coalesce(p_note,''))) < 3 then raise exception 'Enter a reason'; end if;
 select * into p from profiles where id = p_user for update;
 if not found then raise exception 'User not found'; end if;
 if p.points + p_points < 0 then raise exception 'User has only % points', p.points; end if;
 if p.credit_pkr + p_pkr < 0 then raise exception 'User has only PKR % credit', p.credit_pkr; end if;
 update profiles set points = points + p_points, credit_pkr = credit_pkr + p_pkr where id = p_user;
 insert into ledger(user_id,kind,points,pkr,note) values(p_user,'admin_adjust',p_points,p_pkr,left(trim(p_note),100));
 insert into admin_log(admin_id,action,target,details)
  values(auth.uid(),'adjust',p_user,jsonb_build_object('points',p_points,'pkr',p_pkr,'note',left(trim(p_note),100)));
 perform notify(p_user, 'adjust', jsonb_build_object('pts',p_points,'pkr',p_pkr,'note',left(trim(p_note),100)));
end $function$;
revoke all on function public.admin_adjust(uuid,bigint,numeric,text) from public, anon;
grant execute on function public.admin_adjust(uuid,bigint,numeric,text) to authenticated;


-- ============================================================
-- 16. Lucky draw "You won" popup: server par yaad rahe (har naye phone par dobara na aaye)
-- ============================================================
create table if not exists public.win_seen (
  user_id uuid not null references public.profiles(id) on delete cascade,
  draw_id bigint not null,
  seen_at timestamptz not null default now(),
  primary key (user_id, draw_id)
);
alter table public.win_seen enable row level security;
revoke all on public.win_seen from anon, authenticated;

create or replace function public.mark_win_seen(p_id bigint)
returns void language plpgsql security definer set search_path to 'public' as $function$
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  insert into win_seen(user_id, draw_id) values (auth.uid(), p_id) on conflict do nothing;
end $function$;

create or replace function public.my_seen_wins()
returns bigint[] language sql stable security definer set search_path to 'public' as $function$
  select coalesce(array_agg(draw_id), '{}'::bigint[]) from win_seen where user_id = auth.uid()
$function$;

revoke all on function public.mark_win_seen(bigint) from public, anon;
revoke all on function public.my_seen_wins() from public, anon;
grant execute on function public.mark_win_seen(bigint) to authenticated;
grant execute on function public.my_seen_wins() to authenticated;


-- ============================================================
-- 17. MISSIONS (admin ke control mein): inaam, muddat, kai shartein
--     Dobara chalane se koi nuksan nahi. Purane (kachche) missions yahan database mein aa jate hain.
-- ============================================================
create table if not exists public.missions (
  id bigserial primary key,
  title text not null check (length(title) between 3 and 80),
  title_ur text check (title_ur is null or length(title_ur) <= 80),
  icon text not null default '🎯' check (length(icon) <= 8),
  reward_points bigint not null default 0 check (reward_points between 0 and 1000000),
  rules jsonb not null default '[]'::jsonb,
  window_minutes int check (window_minutes is null or window_minutes between 1 and 525600),
  start_mode text not null default 'first_action' check (start_mode in ('first_action','tap')),
  repeatable boolean not null default false,
  active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.user_missions (
  id bigserial primary key,
  mission_id bigint not null references public.missions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  started_at timestamptz,
  expires_at timestamptz,
  status text not null default 'active' check (status in ('active','completed','expired')),
  completed_at timestamptz,
  reward_points bigint not null default 0
);
create unique index if not exists um_one_active on public.user_missions(mission_id, user_id) where status = 'active';
create index if not exists um_user on public.user_missions(user_id);
alter table public.missions enable row level security;
alter table public.user_missions enable row level security;
revoke all on public.missions from anon, authenticated;
revoke all on public.user_missions from anon, authenticated;
do $$ begin
  begin execute 'grant usage, select on sequence public.missions_id_seq to postgres'; exception when others then null; end;
end $$;

-- ek shart ki ginti (muddat ke andar)
create or replace function public.mission_rule_value(p_user uuid, p_type text, p_from timestamptz, p_to timestamptz)
returns bigint language plpgsql stable security definer set search_path to 'public' as $function$
declare v bigint := 0;
begin
  if p_type = 'tasks' then
    select count(*) into v from ledger where user_id = p_user and kind = 'task_reward'
      and coalesce(note,'') not like 'Offerwall:%' and created_at >= p_from and created_at <= p_to;
  elsif p_type = 'earn_points' then
    select coalesce(sum(points),0) into v from ledger where user_id = p_user and kind = 'task_reward'
      and created_at >= p_from and created_at <= p_to;
  elsif p_type = 'friends' then
    select count(*) into v from profiles where referred_by = p_user and created_at >= p_from and created_at <= p_to;
  elsif p_type = 'active_friends' then
    select count(*) into v from profiles f where f.referred_by = p_user and f.created_at >= p_from and f.created_at <= p_to
      and exists (select 1 from submissions s where s.user_id = f.id and s.status = 'approved');
  elsif p_type = 'streak' then
    select coalesce(max(c),0) into v from (
      select count(*) c from (
        select d, d - (row_number() over (order by d))::int as g from (
          select distinct (created_at at time zone 'UTC')::date d from ledger
          where user_id = p_user and kind = 'daily_bonus' and created_at >= p_from and created_at <= p_to
        ) x
      ) y group by g
    ) z;
  end if;
  return coalesce(v,0);
end $function$;

-- pehla amal kab hua (timer us waqt se shuru hota hai)
create or replace function public.mission_first_event(p_user uuid, p_rules jsonb, p_after timestamptz)
returns timestamptz language plpgsql stable security definer set search_path to 'public' as $function$
declare r jsonb; t timestamptz; best timestamptz;
begin
  for r in select * from jsonb_array_elements(p_rules) loop
    t := null;
    if r->>'type' in ('tasks','earn_points') then
      select min(created_at) into t from ledger where user_id = p_user and kind = 'task_reward' and created_at >= p_after;
    elsif r->>'type' in ('friends','active_friends') then
      select min(created_at) into t from profiles where referred_by = p_user and created_at >= p_after;
    elsif r->>'type' = 'streak' then
      select min(created_at) into t from ledger where user_id = p_user and kind = 'daily_bonus' and created_at >= p_after;
    end if;
    if t is not null and (best is null or t < best) then best := t; end if;
  end loop;
  return best;
end $function$;

-- ek user ka ek mission parakhna: timer, ginti, inaam
create or replace function public.eval_user_mission(p_um bigint)
returns jsonb language plpgsql security definer set search_path to 'public' as $function$
declare um user_missions; m missions; r jsonb; v bigint; tgt bigint; fr timestamptz; tto timestamptz;
        out jsonb := '[]'::jsonb; allmet boolean := true; ft timestamptz; blocked boolean;
begin
  select * into um from user_missions where id = p_um for update;
  if not found or um.status <> 'active' then return out; end if;
  select * into m from missions where id = um.mission_id;
  if not found then return out; end if;
  if um.started_at is null then
    if m.window_minutes is null then
      um.started_at := null;
    elsif m.start_mode = 'first_action' then
      ft := mission_first_event(um.user_id, m.rules, um.joined_at);
      if ft is not null then
        update user_missions set started_at = ft, expires_at = ft + make_interval(mins => m.window_minutes) where id = um.id;
        um.started_at := ft; um.expires_at := ft + make_interval(mins => m.window_minutes);
      end if;
    end if;
  end if;
  fr := case when m.window_minutes is null then '-infinity'::timestamptz else coalesce(um.started_at, 'infinity'::timestamptz) end;
  tto := coalesce(um.expires_at, 'infinity'::timestamptz);
  for r in select * from jsonb_array_elements(m.rules) loop
    tgt := greatest(1, coalesce((r->>'target')::bigint, 1));
    v := case when fr = 'infinity'::timestamptz then 0 else mission_rule_value(um.user_id, r->>'type', fr, tto) end;
    out := out || jsonb_build_array(jsonb_build_object('type', r->>'type', 'target', tgt, 'value', least(v, tgt)));
    if v < tgt then allmet := false; end if;
  end loop;
  if jsonb_array_length(m.rules) = 0 then allmet := false; end if;
  if allmet then
    select is_blocked into blocked from profiles where id = um.user_id;
    update user_missions set status = 'completed', completed_at = now(), reward_points = m.reward_points where id = um.id;
    if not coalesce(blocked, false) and m.reward_points > 0 then
      update profiles set points = points + m.reward_points where id = um.user_id;
      insert into ledger(user_id, kind, points, note) values (um.user_id, 'mission', m.reward_points, left(m.title, 100));
    end if;
    perform notify(um.user_id, 'mission_ok', jsonb_build_object('title', m.title, 'title_ur', m.title_ur, 'pts', m.reward_points));
  elsif um.expires_at is not null and now() > um.expires_at then
    update user_missions set status = 'expired' where id = um.id;
  end if;
  return out;
end $function$;

-- user ke mission (Home par dikhane ke liye)
create or replace function public.my_missions()
returns jsonb language plpgsql security definer set search_path to 'public' as $function$
declare uid uuid := auth.uid(); m missions; um user_missions; res jsonb := '[]'::jsonb; prog jsonb; st text; rules jsonb;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  for m in select * from missions where active order by sort, id loop
    select * into um from user_missions where mission_id = m.id and user_id = uid order by id desc limit 1;
    if found and um.status = 'active' then
      prog := eval_user_mission(um.id);
      select * into um from user_missions where id = um.id;
    elsif found and um.status in ('completed','expired') and m.repeatable and m.start_mode = 'first_action' then
      insert into user_missions(mission_id, user_id) values (m.id, uid);
      select * into um from user_missions where mission_id = m.id and user_id = uid order by id desc limit 1;
      prog := eval_user_mission(um.id);
      select * into um from user_missions where id = um.id;
    elsif not found and m.start_mode = 'first_action' then
      insert into user_missions(mission_id, user_id) values (m.id, uid);
      select * into um from user_missions where mission_id = m.id and user_id = uid order by id desc limit 1;
      prog := eval_user_mission(um.id);
      select * into um from user_missions where id = um.id;
    else
      prog := null;
    end if;
    if found and um.status in ('completed','expired') and coalesce(um.completed_at, um.expires_at, um.joined_at) < now() - interval '3 days' and not m.repeatable then
      continue;
    end if;
    st := case when not found then 'idle' else um.status end;
    if prog is null or jsonb_array_length(prog) = 0 then
      select coalesce(jsonb_agg(jsonb_build_object('type', x->>'type', 'target', greatest(1, coalesce((x->>'target')::bigint,1)), 'value',
             case when st = 'completed' then greatest(1, coalesce((x->>'target')::bigint,1)) else 0 end)), '[]'::jsonb)
        into prog from jsonb_array_elements(m.rules) x;
    end if;
    if st = 'completed' then
      select coalesce(jsonb_agg(jsonb_build_object('type', x->>'type', 'target', greatest(1, coalesce((x->>'target')::bigint,1)), 'value', greatest(1, coalesce((x->>'target')::bigint,1)))), '[]'::jsonb)
        into prog from jsonb_array_elements(m.rules) x;
    end if;
    res := res || jsonb_build_array(jsonb_build_object(
      'id', m.id, 'title', m.title, 'title_ur', m.title_ur, 'icon', m.icon, 'reward', m.reward_points,
      'status', st, 'start_mode', m.start_mode, 'window_minutes', m.window_minutes,
      'started_at', case when found then um.started_at end, 'expires_at', case when found then um.expires_at end,
      'left_seconds', case when found and um.status = 'active' and um.expires_at is not null then greatest(0, extract(epoch from (um.expires_at - now()))::bigint) end,
      'rules', prog));
  end loop;
  return res;
end $function$;

-- "Start" dabana (timer 'tap' wale missions ke liye)
create or replace function public.start_mission(p_id bigint)
returns void language plpgsql security definer set search_path to 'public' as $function$
declare uid uuid := auth.uid(); m missions; um user_missions;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  select * into m from missions where id = p_id and active;
  if not found then raise exception 'Mission not found'; end if;
  if m.start_mode <> 'tap' then raise exception 'This mission starts by itself'; end if;
  select * into um from user_missions where mission_id = p_id and user_id = uid order by id desc limit 1;
  if found and um.status = 'active' then raise exception 'Already started'; end if;
  if found and not m.repeatable then raise exception 'You already played this mission'; end if;
  insert into user_missions(mission_id, user_id, started_at, expires_at)
  values (p_id, uid, now(), case when m.window_minutes is null then null else now() + make_interval(mins => m.window_minutes) end);
end $function$;

-- cron: sab chalte missions har kuch minute mein parakhna (notification bhi isi se jati hai)
create or replace function public.run_missions()
returns int language plpgsql security definer set search_path to 'public' as $function$
declare x bigint; n int := 0;
begin
  for x in select id from user_missions where status = 'active' order by id limit 500 loop
    perform eval_user_mission(x); n := n + 1;
  end loop;
  return n;
end $function$;

-- ===== admin =====
create or replace function public.admin_save_mission(p jsonb)
returns bigint language plpgsql security definer set search_path to 'public' as $function$
declare rid bigint; rules jsonb := '[]'::jsonb; r jsonb; ty text; seen text[] := '{}'; win int; sm text;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if length(trim(coalesce(p->>'title',''))) < 3 then raise exception 'Enter a mission title (3 letters or more)'; end if;
  if jsonb_typeof(p->'rules') <> 'array' or jsonb_array_length(p->'rules') = 0 then raise exception 'Add at least one condition'; end if;
  if jsonb_array_length(p->'rules') > 5 then raise exception 'At most 5 conditions'; end if;
  for r in select * from jsonb_array_elements(p->'rules') loop
    ty := r->>'type';
    if ty not in ('tasks','friends','active_friends','streak','earn_points') then raise exception 'Unknown condition type'; end if;
    if ty = any(seen) then raise exception 'Each condition can be used once per mission'; end if;
    seen := seen || ty;
    if coalesce((r->>'target')::numeric, 0) < 1 or (r->>'target')::numeric > 100000 then raise exception 'Condition target must be between 1 and 100000'; end if;
    rules := rules || jsonb_build_array(jsonb_build_object('type', ty, 'target', (r->>'target')::bigint));
  end loop;
  win := nullif(p->>'window_minutes','')::int;
  if win is not null and (win < 1 or win > 525600) then raise exception 'Time limit is out of range'; end if;
  sm := coalesce(nullif(p->>'start_mode',''), 'first_action');
  if sm not in ('first_action','tap') then raise exception 'Unknown start mode'; end if;
  if win is null then sm := 'first_action'; end if;
  if coalesce((p->>'reward_points')::numeric, 0) < 0 or coalesce((p->>'reward_points')::numeric, 0) > 1000000 then raise exception 'Reward must be 0 to 1,000,000 points'; end if;
  if nullif(p->>'id','') is null then
    insert into missions(title, title_ur, icon, reward_points, rules, window_minutes, start_mode, repeatable, active, sort)
    values (left(trim(p->>'title'),80), nullif(left(trim(coalesce(p->>'title_ur','')),80),''), coalesce(nullif(left(trim(coalesce(p->>'icon','')),8),''),'🎯'),
            coalesce((p->>'reward_points')::bigint,0), rules, win, sm, coalesce((p->>'repeatable')::boolean,false), coalesce((p->>'active')::boolean,true),
            coalesce((p->>'sort')::int,0))
    returning id into rid;
  else
    rid := (p->>'id')::bigint;
    update missions set title = left(trim(p->>'title'),80), title_ur = nullif(left(trim(coalesce(p->>'title_ur','')),80),''),
      icon = coalesce(nullif(left(trim(coalesce(p->>'icon','')),8),''),'🎯'), reward_points = coalesce((p->>'reward_points')::bigint,0),
      rules = rules, window_minutes = win, start_mode = sm, repeatable = coalesce((p->>'repeatable')::boolean,false),
      active = coalesce((p->>'active')::boolean,true), sort = coalesce((p->>'sort')::int,0)
    where id = rid;
    if not found then raise exception 'Mission not found'; end if;
  end if;
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'mission_save', null, jsonb_build_object('id', rid, 'title', left(p->>'title',80)));
  return rid;
end $function$;

create or replace function public.admin_delete_mission(p_id bigint)
returns void language plpgsql security definer set search_path to 'public' as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  delete from missions where id = p_id;
  if not found then raise exception 'Mission not found'; end if;
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'mission_delete', null, jsonb_build_object('id', p_id));
end $function$;

create or replace function public.admin_list_missions()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', m.id, 'title', m.title, 'title_ur', m.title_ur, 'icon', m.icon, 'reward_points', m.reward_points, 'rules', m.rules,
      'window_minutes', m.window_minutes, 'start_mode', m.start_mode, 'repeatable', m.repeatable, 'active', m.active, 'sort', m.sort,
      'running', (select count(*) from user_missions u where u.mission_id = m.id and u.status = 'active'),
      'done', (select count(*) from user_missions u where u.mission_id = m.id and u.status = 'completed'),
      'expired', (select count(*) from user_missions u where u.mission_id = m.id and u.status = 'expired')
    ) order by m.sort, m.id) from missions m), '[]'::jsonb);
end $function$;

-- purane mission jo pehle app mein tay the, ek baar yahan aa jayen (inaam 0, aap badal lein)
insert into public.missions(title, title_ur, icon, reward_points, rules, window_minutes, start_mode, sort)
select * from (values
  ('Complete your first task', 'اپنا پہلا ٹاسک مکمل کریں', '🌱', 0::bigint, '[{"type":"tasks","target":1}]'::jsonb, null::int, 'first_action', 1),
  ('Complete 5 tasks', '5 ٹاسک مکمل کریں', '⭐', 0::bigint, '[{"type":"tasks","target":5}]'::jsonb, null::int, 'first_action', 2),
  ('Keep a 3-day streak', '3 دن کا سلسلہ بنائیں', '🔥', 0::bigint, '[{"type":"streak","target":3}]'::jsonb, null::int, 'first_action', 3),
  ('Invite a friend', 'ایک دوست کو بلائیں', '🤝', 0::bigint, '[{"type":"active_friends","target":1}]'::jsonb, null::int, 'first_action', 4)
) v(title, title_ur, icon, reward_points, rules, window_minutes, start_mode, sort)
where not exists (select 1 from public.missions);

revoke all on function public.mission_rule_value(uuid,text,timestamptz,timestamptz) from public, anon, authenticated;
revoke all on function public.mission_first_event(uuid,jsonb,timestamptz) from public, anon, authenticated;
revoke all on function public.eval_user_mission(bigint) from public, anon, authenticated;
revoke all on function public.run_missions() from public, anon, authenticated;
revoke all on function public.my_missions() from public, anon;
revoke all on function public.start_mission(bigint) from public, anon;
revoke all on function public.admin_save_mission(jsonb) from public, anon;
revoke all on function public.admin_delete_mission(bigint) from public, anon;
revoke all on function public.admin_list_missions() from public, anon;
grant execute on function public.my_missions() to authenticated;
grant execute on function public.start_mission(bigint) to authenticated;
grant execute on function public.admin_save_mission(jsonb) to authenticated;
grant execute on function public.admin_delete_mission(bigint) to authenticated;
grant execute on function public.admin_list_missions() to authenticated;

do $$ begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    begin
      perform cron.unschedule('ce_missions');
    exception when others then null; end;
    begin
      perform cron.schedule('ce_missions', '*/5 * * * *', 'select public.run_missions()');
    exception when others then raise notice 'pg_cron mission job not created: %', sqlerrm; end;
  end if;
end $$;


-- ============================================================
-- 18. Admin ko naye deposit / withdraw ki ittila (bell + phone alert)
--     Owner (is_admin) aur Manager ko milti hai, Viewer ko nahi.
-- ============================================================
create or replace function public.trg_admin_alert() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
declare a uuid;
begin
  for a in select id from profiles
           where (is_admin or staff_role = 'manager') and not coalesce(is_blocked, false) loop
    begin
      perform notify(a, tg_argv[0], jsonb_build_object('amt', coalesce(new.amount_pkr, 0), 'method', new.method));
    exception when others then null;  -- ittila fail ho to deposit/withdraw na rukay
    end;
  end loop;
  return new;
end $f$;
revoke all on function public.trg_admin_alert() from public, anon, authenticated;
drop trigger if exists a_dep_alert on public.deposits;
create trigger a_dep_alert after insert on public.deposits
  for each row when (new.status = 'pending') execute function public.trg_admin_alert('admin_dep');
drop trigger if exists a_wd_alert on public.withdrawals;
create trigger a_wd_alert after insert on public.withdrawals
  for each row when (new.status = 'pending') execute function public.trg_admin_alert('admin_wd');


-- ============================================================
-- 19. Spam / bar bar koshish ke khilaf hadd (rate limit), har user ke liye alag
--     Hadd paar hone par saaf paigham aata hai, baqi app chalti rehti hai.
-- ============================================================
create table if not exists public.rl_hits (
  id bigserial primary key,
  user_id uuid not null,
  action text not null,
  at timestamptz not null default now()
);
create index if not exists rl_hits_idx on public.rl_hits (user_id, action, at desc);
alter table public.rl_hits enable row level security;
revoke all on public.rl_hits from anon, authenticated;

create or replace function public.rl_check(p_action text, p_max int, p_secs int) returns void
language plpgsql security definer set search_path to 'public' as $f$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null then return; end if;
  select count(*) into n from rl_hits where user_id = uid and action = p_action and at > now() - make_interval(secs => p_secs);
  if n >= p_max then
    raise exception 'Too many attempts. Please wait a minute and try again.';
  end if;
  insert into rl_hits(user_id, action) values (uid, p_action);
  if random() < 0.02 then delete from rl_hits where at < now() - interval '2 hours'; end if;
end $f$;
revoke all on function public.rl_check(text, int, int) from public, anon, authenticated;

do $$
declare r record; def text; lim text;
begin
  for r in
    select p.oid, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in
      ('send_message','send_media','send_voice','submit_task','request_deposit','request_withdraw',
       'request_withdraw_tier','create_task','enter_draw','apply_referral')
  loop
    def := pg_get_functiondef(r.oid);
    continue when position('rl_check' in def) > 0 or position('plpgsql' in lower(def)) = 0;
    lim := case
      when r.proname in ('send_message','send_media','send_voice') then '20, 60'
      when r.proname = 'submit_task' then '15, 60'
      when r.proname in ('request_deposit','request_withdraw','request_withdraw_tier') then '5, 600'
      when r.proname = 'create_task' then '10, 600'
      when r.proname = 'enter_draw' then '20, 60'
      else '5, 600' end;
    def := regexp_replace(def, '\mbegin\M', 'begin' || E'\n perform public.rl_check(''' || r.proname || ''', ' || lim || ');', 'i');
    execute def;
  end loop;
end $$;

-- ----- 20) Offers page (offerwall links managed from the admin panel) -----
-- Admin adds an offerwall network: a name and a link that contains {user}.
-- The app shows the links to signed-in users with {user} replaced by their own id,
-- which is exactly the id the postback function receives back from the network.
create table if not exists public.offer_networks (
  id bigserial primary key,
  name text not null,
  icon text not null default '🎁',
  blurb text,
  url_template text not null,
  active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.offer_networks enable row level security;   -- no policies: read only through the functions below

create or replace function public.my_offer_networks()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare uid uuid := auth.uid(); blk boolean;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  select is_blocked into blk from profiles where id = uid;
  if coalesce(blk, true) then return '[]'::jsonb; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'icon', icon, 'blurb', blurb,
             'url', replace(replace(url_template, '{user}', uid::text), '{uid}', uid::text)) order by sort, id)
      from offer_networks where active), '[]'::jsonb);
end $function$;

create or replace function public.my_offer_history()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Not signed in'; end if;
  return coalesce((select jsonb_agg(x order by x.at desc) from (
    select network, points, status, created_at as at from offer_events
     where user_id = uid and status in ('credited','reversed') order by id desc limit 30) x), '[]'::jsonb);
end $function$;

create or replace function public.admin_list_offer_networks()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  return coalesce((select jsonb_agg(to_jsonb(n) order by n.sort, n.id) from offer_networks n), '[]'::jsonb);
end $function$;

create or replace function public.admin_save_offer_network(p jsonb)
returns bigint language plpgsql security definer set search_path to 'public' as $function$
declare rid bigint; nm text := left(trim(coalesce(p->>'name','')), 40); u text := trim(coalesce(p->>'url_template',''));
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if length(nm) < 2 then raise exception 'Enter the network name'; end if;
  if u !~* '^https://[^\s]+$' or length(u) > 600 then raise exception 'The link must start with https:// and have no spaces'; end if;
  if position('{user}' in u) = 0 and position('{uid}' in u) = 0 then raise exception 'The link must contain {user} where the member id goes'; end if;
  if nullif(p->>'id','') is null then
    insert into offer_networks(name, icon, blurb, url_template, active, sort)
    values (nm, coalesce(nullif(left(trim(coalesce(p->>'icon','')),8),''),'🎁'), nullif(left(trim(coalesce(p->>'blurb','')),120),''), u,
            coalesce((p->>'active')::boolean, true), coalesce((p->>'sort')::int, 0))
    returning id into rid;
  else
    rid := (p->>'id')::bigint;
    update offer_networks set name = nm, icon = coalesce(nullif(left(trim(coalesce(p->>'icon','')),8),''),'🎁'),
           blurb = nullif(left(trim(coalesce(p->>'blurb','')),120),''), url_template = u,
           active = coalesce((p->>'active')::boolean, true), sort = coalesce((p->>'sort')::int, 0)
     where id = rid;
    if not found then raise exception 'Network not found'; end if;
  end if;
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'offer_network_save', null, jsonb_build_object('id', rid, 'name', nm));
  return rid;
end $function$;

create or replace function public.admin_delete_offer_network(p_id bigint)
returns void language plpgsql security definer set search_path to 'public' as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  delete from offer_networks where id = p_id;
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'offer_network_delete', null, jsonb_build_object('id', p_id));
end $function$;

grant execute on function public.my_offer_networks() to authenticated;
grant execute on function public.my_offer_history() to authenticated;
grant execute on function public.admin_list_offer_networks() to authenticated;
grant execute on function public.admin_save_offer_network(jsonb) to authenticated;
grant execute on function public.admin_delete_offer_network(bigint) to authenticated;

-- ----- 21) Admin report: growth, money in/out and offerwall income -----
create or replace function public.admin_report(p_days int default 30)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare d int := least(greatest(coalesce(p_days, 30), 7), 180); rate numeric; usd numeric; since date; days jsonb; tot jsonb;
begin
  if not is_staff() then raise exception 'Staff only'; end if;
  rate := coalesce(setting('pkr_per_point'), 0.01);
  usd  := coalesce(nullif(setting('usd_to_pkr'), 0), 280);
  since := (now() at time zone 'Asia/Karachi')::date - (d - 1);
  select jsonb_agg(jsonb_build_object(
      'day', g.day,
      'signups',     (select count(*) from profiles p where (p.created_at at time zone 'Asia/Karachi')::date = g.day),
      'deposits',    (select coalesce(sum(x.amount_pkr),0) from deposits x where x.status = 'approved' and (x.created_at at time zone 'Asia/Karachi')::date = g.day),
      'withdrawals', (select coalesce(sum(w.amount_pkr),0) from withdrawals w where w.status = 'paid' and (w.created_at at time zone 'Asia/Karachi')::date = g.day),
      'offer_usd',   (select coalesce(sum(o.payout_usd),0) from offer_events o where o.status = 'credited' and (o.created_at at time zone 'Asia/Karachi')::date = g.day),
      'active',      (select count(distinct l.user_id) from ledger l where (l.created_at at time zone 'Asia/Karachi')::date = g.day)
    ) order by g.day)
    into days
    from generate_series(since, (now() at time zone 'Asia/Karachi')::date, interval '1 day') as gs(dt)
    cross join lateral (select gs.dt::date as day) g;
  select jsonb_build_object(
      'users',        (select count(*) from profiles),
      'new_users',    (select count(*) from profiles where created_at >= since),
      'deposits',     (select coalesce(sum(amount_pkr),0) from deposits where status = 'approved'),
      'paid_out',     (select coalesce(sum(amount_pkr),0) from withdrawals where status = 'paid'),
      'pending_out',  (select coalesce(sum(amount_pkr),0) from withdrawals where status = 'pending'),
      'owed',         (select round(coalesce(sum(points),0) * rate + coalesce(sum(credit_pkr),0)) from profiles where not is_admin),
      'offer_usd',    (select coalesce(sum(payout_usd),0) from offer_events where status = 'credited'),
      'offer_pts',    (select coalesce(sum(points),0) from offer_events where status = 'credited'),
      'usd_to_pkr',   usd
    ) into tot;
  -- estimated profit = money in (deposits + offerwall income) - money paid out - what members could still withdraw
  tot := tot || jsonb_build_object('profit',
      round((tot->>'deposits')::numeric + (tot->>'offer_usd')::numeric * usd - (tot->>'paid_out')::numeric - (tot->>'owed')::numeric));
  return jsonb_build_object('days', coalesce(days, '[]'::jsonb), 'totals', tot, 'span', d);
end $function$;
grant execute on function public.admin_report(int) to authenticated;

-- ----- 22) Two-step login (2FA) for the admin team -----
-- Optional per person: a person who has NOT enrolled an authenticator app is not affected.
-- Once an owner / manager / viewer enrols (admin panel > Settings > Two-step login), the database
-- stops treating that person as staff until the session has passed the 6-digit code check (aal2).
-- So a stolen password alone is not enough, even if somebody calls the functions directly.
create or replace function public.mfa_ok() returns boolean
language sql stable security definer set search_path to 'public' as $f$
  select coalesce(
    (auth.jwt() ->> 'aal') = 'aal2'
    or not exists (select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status = 'verified'),
    false) $f$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path to 'public' as $f$
  select coalesce((select p.is_admin from profiles p where p.id = auth.uid()), false) and public.mfa_ok() $f$;

create or replace function public.staff_role() returns text
language sql stable security definer set search_path to 'public' as $f$
  select case when is_admin() then 'owner'
              else (select p.staff_role from profiles p where p.id = auth.uid() and not coalesce(p.is_blocked,false) and public.mfa_ok()) end
$f$;

-- =====================================================================
-- 23. Home screen lucky draw: the owner chooses which draw is shown
--     (Admin > Lucky Draw > "Show on home"). 0 = automatic (biggest open prize).
-- =====================================================================
insert into public.settings(key, value) values ('featured_draw', 0)
on conflict (key) do nothing;

-- Offer income -> points: the owner sets the dollar rate and the users' share in Admin > Settings
-- (used only when a network sends money instead of points).
insert into public.settings(key, value) values ('usd_to_pkr', 280)
on conflict (key) do nothing;
insert into public.settings(key, value) values ('offer_user_share', 0.5)
on conflict (key) do nothing;

-- =====================================================================
-- 24. Ledger notes: a lucky draw title is stored as "Title | picture path".
--     From now on only the title is written into the history, and old rows are cleaned.
-- =====================================================================
create or replace function public.ledger_clean_note()
 returns trigger
 language plpgsql
 set search_path to 'public'
as $function$
begin
  if new.kind like 'draw\_%' and new.note like '%|%' then
    new.note := btrim(split_part(new.note, '|', 1));
  end if;
  return new;
end
$function$;
revoke all on function public.ledger_clean_note() from public, anon, authenticated;
drop trigger if exists trg_ledger_clean_note on public.ledger;
create trigger trg_ledger_clean_note before insert on public.ledger
  for each row execute function public.ledger_clean_note();
update public.ledger set note = btrim(split_part(note, '|', 1))
 where kind like 'draw\_%' and note like '%|%';

-- ===== 25. Owner rejections: reason, worker appeal, admin decides =====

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

-- ===== 26. Delete finished tasks, cleaner Reset =====
create or replace function public.admin_reset_all(p_confirm text)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare me uuid := auth.uid(); n_users bigint; n_dep bigint; n_wd bigint; n_msg bigint; r record;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if p_confirm is distinct from 'RESET' then raise exception 'Type RESET to confirm'; end if;
  select count(*) into n_users from profiles where id <> me;
  select count(*) into n_dep from deposits;
  select count(*) into n_wd from withdrawals;
  select count(*) into n_msg from messages;

  if to_regclass('public.draw_entries') is not null then delete from draw_entries where true; end if;
  if to_regclass('public.draws') is not null then delete from draws where true; end if;
  if to_regclass('public.notifications') is not null then delete from notifications where true; end if;
  if to_regclass('public.push_subs') is not null then delete from push_subs where user_id <> me; end if;
  if to_regclass('public.messages') is not null then delete from messages where true; end if;
  if to_regclass('public.ledger') is not null then delete from ledger where true; end if;
  if to_regclass('public.submissions') is not null then delete from submissions where true; end if;
  if to_regclass('public.withdrawals') is not null then delete from withdrawals where true; end if;
  if to_regclass('public.deposits') is not null then delete from deposits where true; end if;
  if to_regclass('public.offer_events') is not null then delete from offer_events where true; end if;
  if to_regclass('public.staff_invites') is not null then delete from staff_invites where true; end if;
  if to_regclass('public.user_missions') is not null then delete from user_missions where true; end if;
  if to_regclass('public.win_seen') is not null then delete from win_seen where true; end if;
  if to_regclass('public.rl_hits') is not null then delete from rl_hits where true; end if;
  delete from tasks where owner is not null or status in ('closed','rejected','review');
  update tasks set done_count = 0 where true;
  update profiles set referred_by = null where id = me;
  -- any other table (also ones added later) that points at a user without ON DELETE CASCADE:
  -- remove the other users' rows first so the user delete below can never be blocked
  for r in
    select c.conrelid::regclass as tbl, a.attname as col
      from pg_constraint c
      join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
     where c.contype = 'f' and array_length(c.conkey, 1) = 1
       and c.confrelid in ('public.profiles'::regclass, 'auth.users'::regclass)
       and c.confdeltype in ('a', 'r')
       and c.conrelid <> 'public.profiles'::regclass
       and c.conrelid <> 'public.tasks'::regclass
  loop
    begin
      execute format('delete from %s where %I is not null and %I <> $1', r.tbl, r.col, r.col) using me;
    exception when others then null;
    end;
  end loop;
  delete from profiles where id <> me;
  delete from auth.users where id <> me;
  update profiles set points = 0, credit_pkr = 0, streak = 0, last_claim = null,
         notif_read_at = now(), flag = null, is_blocked = false where id = me;
  delete from admin_log where true;
  insert into admin_log(admin_id, action, target, details)
    values (me, 'reset_all', null, jsonb_build_object('users_removed', n_users, 'deposits', n_dep, 'withdrawals', n_wd, 'messages', n_msg));
  return jsonb_build_object('users_removed', n_users, 'deposits', n_dep, 'withdrawals', n_wd, 'messages', n_msg);
end $function$;

create or replace function public.admin_delete_task(p_id bigint)
returns text language plpgsql security definer set search_path to 'public' as $function$
declare st text;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  select status into st from tasks where id = p_id;
  if not found then raise exception 'Task not found'; end if;
  if st in ('live','review') then raise exception 'Close the task first, then delete it'; end if;
  if exists (select 1 from submissions where task_id = p_id and status = 'pending') then
    raise exception 'This task still has proofs waiting for review';
  end if;
  delete from submissions where task_id = p_id;
  delete from tasks where id = p_id;
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'delete_task', null, jsonb_build_object('task_id', p_id));
  return 'deleted';
end $function$;

create or replace function public.admin_delete_closed_tasks()
returns integer language plpgsql security definer set search_path to 'public' as $function$
declare n integer;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  delete from submissions where task_id in (select t.id from tasks t where t.status in ('closed','rejected')
     and not exists (select 1 from submissions s where s.task_id = t.id and s.status = 'pending'));
  with d as (delete from tasks t where t.status in ('closed','rejected')
     and not exists (select 1 from submissions s where s.task_id = t.id and s.status = 'pending') returning 1)
  select count(*) into n from d;
  insert into admin_log(admin_id, action, target, details) values (auth.uid(), 'delete_closed_tasks', null, jsonb_build_object('count', n));
  return n;
end $function$;

revoke all on function public.admin_delete_task(bigint) from public, anon;
revoke all on function public.admin_delete_closed_tasks() from public, anon;
grant execute on function public.admin_delete_task(bigint) to authenticated;
grant execute on function public.admin_delete_closed_tasks() to authenticated;

-- ===== 27. Deposit methods =====
create or replace function public.set_text_setting(p_key text, p_text text)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;

  if p_key = 'wd_tiers' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Too many options'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then
      raise exception 'Invalid withdrawal options';
    end if;
  end if;
  if p_key = 'pay_methods' then
    if length(coalesce(p_text,'')) > 8000 then raise exception 'Too many payment methods'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then raise exception 'Invalid payment methods'; end if;
  end if;
  if p_key = 'ui_layout' then
    if length(coalesce(p_text,'')) > 12000 then raise exception 'Too many edits'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'{}')::jsonb) <> 'object' then raise exception 'Invalid layout'; end if;
  end if;
  if p_key = 'ui_config' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Design settings are too long'; end if;
    perform coalesce(nullif(p_text,''),'{}')::jsonb;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name',
               'support_hours','announcement','wd_eta',
               'wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin','pay_methods') then
    insert into settings(key, value, text_value)
    values (p_key, 0, left(p_text, case when p_key = 'ui_layout' then 12000 when p_key = 'pay_methods' then 8000 when p_key in ('wd_tiers','ui_config') then 4000 else 1000 end))
    on conflict (key) do update set text_value = excluded.text_value;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name','wd_tiers','pay_methods') then
    insert into admin_log(admin_id,action,target,details)
    values (auth.uid(),'set_text_setting',null,jsonb_build_object('key',p_key,'value',left(coalesce(p_text,''),200)));
  end if;

  if p_key = 'announcement' and length(trim(coalesce(p_text,''))) > 0 and to_regclass('public.notifications') is not null then
    insert into notifications(user_id, kind, data)
    values (null, 'announcement', jsonb_build_object('text', left(trim(p_text), 1000)));
  end if;
end $function$;

create or replace function public.request_deposit(p_method text, p_amount numeric, p_txn text)
 returns void language plpgsql security definer set search_path to 'public' as $function$
declare ok boolean := false; pm text;
begin
 if auth.uid() is null then raise exception 'Login required'; end if;
 if p_method in ('JazzCash','Easypaisa') then ok := true; end if;
 if not ok then
   select text_value into pm from settings where key = 'pay_methods';
   begin
     ok := exists (select 1 from jsonb_array_elements(coalesce(nullif(pm,''),'[]')::jsonb) e where e->>'n' = p_method);
   exception when others then ok := false; end;
 end if;
 if not ok then raise exception 'Invalid payment method'; end if;
 if p_amount is null or p_amount <= 0 then raise exception 'Invalid amount'; end if;
 if p_amount<coalesce(setting('min_deposit'),1) then raise exception 'Minimum deposit is PKR %',setting('min_deposit'); end if;
 if p_amount>500000 then raise exception 'Amount is too large'; end if;
 if length(trim(p_txn))<6 then raise exception 'Enter the transaction ID'; end if;
 if exists(select 1 from deposits where lower(trim(txn_id))=lower(trim(p_txn)) and status<>'rejected') then
  raise exception 'This transaction ID was already submitted.'; end if;
 if (select count(*) from deposits where user_id=auth.uid() and status='pending')>=5 then
  raise exception 'You already have 5 pending deposit requests. Please wait for approval.'; end if;
 insert into deposits(user_id,method,amount_pkr,txn_id) values(auth.uid(),left(p_method,40),p_amount,trim(p_txn));
end $function$;
revoke all on function public.request_deposit(text,numeric,text) from public, anon;
grant execute on function public.request_deposit(text,numeric,text) to authenticated;

-- ===== 28. Guide videos =====
create or replace function public.set_text_setting(p_key text, p_text text)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;

  if p_key = 'wd_tiers' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Too many options'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then
      raise exception 'Invalid withdrawal options';
    end if;
  end if;
  if p_key = 'guide_videos' then
    if length(coalesce(p_text,'')) > 6000 then raise exception 'Too many videos'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then raise exception 'Invalid video list'; end if;
  end if;
  if p_key = 'pay_methods' then
    if length(coalesce(p_text,'')) > 8000 then raise exception 'Too many payment methods'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then raise exception 'Invalid payment methods'; end if;
  end if;
  if p_key = 'ui_layout' then
    if length(coalesce(p_text,'')) > 12000 then raise exception 'Too many edits'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'{}')::jsonb) <> 'object' then raise exception 'Invalid layout'; end if;
  end if;
  if p_key = 'ui_config' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Design settings are too long'; end if;
    perform coalesce(nullif(p_text,''),'{}')::jsonb;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name',
               'support_hours','announcement','wd_eta',
               'wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin','pay_methods','guide_videos') then
    insert into settings(key, value, text_value)
    values (p_key, 0, left(p_text, case when p_key = 'ui_layout' then 12000 when p_key = 'pay_methods' then 8000 when p_key = 'guide_videos' then 6000 when p_key in ('wd_tiers','ui_config') then 4000 else 1000 end))
    on conflict (key) do update set text_value = excluded.text_value;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name','wd_tiers','pay_methods') then
    insert into admin_log(admin_id,action,target,details)
    values (auth.uid(),'set_text_setting',null,jsonb_build_object('key',p_key,'value',left(coalesce(p_text,''),200)));
  end if;

  if p_key = 'announcement' and length(trim(coalesce(p_text,''))) > 0 and to_regclass('public.notifications') is not null then
    insert into notifications(user_id, kind, data)
    values (null, 'announcement', jsonb_build_object('text', left(trim(p_text), 1000)));
  end if;
end $function$;

-- ===== 29. Guide video uploads =====
-- Public bucket (everyone who opens the app can watch). Only the admin can add, change or delete files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('guide-videos', 'guide-videos', true, 52428800, array['video/mp4','video/webm','video/quicktime'])
on conflict (id) do update
  set public = true, file_size_limit = 52428800, allowed_mime_types = array['video/mp4','video/webm','video/quicktime'];

drop policy if exists "guide videos read" on storage.objects;
create policy "guide videos read" on storage.objects for select to public using (bucket_id = 'guide-videos');
drop policy if exists "guide videos admin insert" on storage.objects;
create policy "guide videos admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'guide-videos' and public.is_admin());
drop policy if exists "guide videos admin update" on storage.objects;
create policy "guide videos admin update" on storage.objects for update to authenticated using (bucket_id = 'guide-videos' and public.is_admin()) with check (bucket_id = 'guide-videos' and public.is_admin());
drop policy if exists "guide videos admin delete" on storage.objects;
create policy "guide videos admin delete" on storage.objects for delete to authenticated using (bucket_id = 'guide-videos' and public.is_admin());

-- ===== 30. Maintenance mode, privacy page, FAQ, error log, levels, new-user checklist, notification choices, fraud flags =====
create or replace function public.set_text_setting(p_key text, p_text text)
 returns void
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  if not is_admin() then raise exception 'Admin only'; end if;

  if p_key = 'wd_tiers' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Too many options'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then
      raise exception 'Invalid withdrawal options';
    end if;
  end if;
  if p_key = 'guide_videos' then
    if length(coalesce(p_text,'')) > 6000 then raise exception 'Too many videos'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then raise exception 'Invalid video list'; end if;
  end if;
  if p_key = 'pay_methods' then
    if length(coalesce(p_text,'')) > 8000 then raise exception 'Too many payment methods'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'[]')::jsonb) <> 'array' then raise exception 'Invalid payment methods'; end if;
  end if;
  if p_key = 'ui_layout' then
    if length(coalesce(p_text,'')) > 12000 then raise exception 'Too many edits'; end if;
    if jsonb_typeof(coalesce(nullif(p_text,''),'{}')::jsonb) <> 'object' then raise exception 'Invalid layout'; end if;
  end if;
  if p_key = 'ui_config' then
    if length(coalesce(p_text,'')) > 4000 then raise exception 'Design settings are too long'; end if;
    perform coalesce(nullif(p_text,''),'{}')::jsonb;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name',
               'support_hours','announcement','wd_eta',
               'wd_tiers','ui_config','ui_layout','logo_main','logo_login','logo_loading','logo_admin','pay_methods','guide_videos','maintenance_msg','privacy_text','privacy_text_ur','faq_items') then
    insert into settings(key, value, text_value)
    values (p_key, 0, left(p_text, case when p_key = 'ui_layout' then 12000 when p_key = 'pay_methods' then 8000 when p_key = 'guide_videos' then 6000 when p_key in ('privacy_text','privacy_text_ur','faq_items') then 12000 when p_key = 'maintenance_msg' then 300 when p_key in ('wd_tiers','ui_config') then 4000 else 1000 end))
    on conflict (key) do update set text_value = excluded.text_value;
  end if;

  if p_key in ('pay_number','pay_name','pay_jazz_number','pay_jazz_name','pay_easy_number','pay_easy_name','wd_tiers','pay_methods') then
    insert into admin_log(admin_id,action,target,details)
    values (auth.uid(),'set_text_setting',null,jsonb_build_object('key',p_key,'value',left(coalesce(p_text,''),200)));
  end if;

  if p_key = 'announcement' and length(trim(coalesce(p_text,''))) > 0 and to_regclass('public.notifications') is not null then
    insert into notifications(user_id, kind, data)
    values (null, 'announcement', jsonb_build_object('text', left(trim(p_text), 1000)));
  end if;
end $function$;

-- public keys the opening screen may read before login (maintenance switch and privacy page)
drop policy if exists "settings maintenance public" on public.settings;
create policy "settings maintenance public" on public.settings for select to public
  using (key = any (array['maintenance','maintenance_msg','privacy_text','privacy_text_ur']));
insert into public.settings(key, value) values ('maintenance', 0) on conflict (key) do nothing;
insert into public.settings(key, value) values ('lvl_silver', 20000), ('lvl_gold', 100000), ('onboard_bonus', 0) on conflict (key) do nothing;

-- ---------- error log (what went wrong on users' phones) ----------
create table if not exists public.client_errors (
  id bigserial primary key, created_at timestamptz not null default now(),
  user_id uuid, msg text, src text, ua text, hits int not null default 1);
alter table public.client_errors enable row level security;
drop policy if exists "errors staff read" on public.client_errors;
create policy "errors staff read" on public.client_errors for select to authenticated using (public.is_staff());
create or replace function public.log_client_error(p_msg text, p_src text, p_ua text)
returns void language plpgsql security definer set search_path to 'public' as $function$
declare m text := left(coalesce(p_msg,''), 300); s text := left(coalesce(p_src,''), 200);
begin
  if m = '' then return; end if;
  if (select count(*) from client_errors where created_at > now() - interval '1 minute') > 60 then return; end if;
  update client_errors set hits = hits + 1, created_at = now()
    where msg = m and coalesce(src,'') = s and created_at > now() - interval '1 day';
  if not found then
    insert into client_errors(user_id, msg, src, ua) values (auth.uid(), m, s, left(coalesce(p_ua,''), 160));
    delete from client_errors where id in (select id from client_errors order by id desc offset 500);
  end if;
end $function$;
revoke all on function public.log_client_error(text,text,text) from public;
grant execute on function public.log_client_error(text,text,text) to anon, authenticated;
create or replace function public.admin_clear_errors() returns void language plpgsql security definer set search_path to 'public' as $function$
begin if not is_staff() then raise exception 'Staff only'; end if; delete from client_errors where true; end $function$;
revoke all on function public.admin_clear_errors() from public, anon;
grant execute on function public.admin_clear_errors() to authenticated;

-- ---------- levels (from everything the user has earned) ----------
create or replace function public.my_level() returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare e numeric; s numeric := coalesce(setting('lvl_silver'), 20000); g numeric := coalesce(setting('lvl_gold'), 100000);
begin
  if auth.uid() is null then return null; end if;
  select coalesce(sum(points), 0) into e from ledger
   where user_id = auth.uid() and points > 0
     and kind in ('task_reward','offer','mission','daily_bonus','referral','referral_bonus','draw_win','onboarding');
  return jsonb_build_object('earned', e, 'silver', s, 'gold', g,
    'level', case when e >= g then 'gold' when e >= s then 'silver' else 'bronze' end);
end $function$;
revoke all on function public.my_level() from public, anon;
grant execute on function public.my_level() to authenticated;

-- ---------- new-user checklist (one-time bonus, set the amount in settings; 0 = no bonus) ----------
alter table public.profiles add column if not exists onboard_claimed boolean not null default false;
alter table public.profiles add column if not exists notif_off text[] not null default '{}';
create or replace function public.onboarding_state() returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare t boolean; n boolean; c boolean; b numeric := coalesce(setting('onboard_bonus'), 0);
begin
  if auth.uid() is null then return null; end if;
  t := exists (select 1 from submissions where user_id = auth.uid());
  n := exists (select 1 from push_subs where user_id = auth.uid());
  select onboard_claimed into c from profiles where id = auth.uid();
  return jsonb_build_object('task', t, 'push', n, 'claimed', coalesce(c, false), 'bonus', b);
end $function$;
revoke all on function public.onboarding_state() from public, anon;
grant execute on function public.onboarding_state() to authenticated;
create or replace function public.claim_onboarding() returns numeric language plpgsql security definer set search_path to 'public' as $function$
declare st jsonb; b numeric := coalesce(setting('onboard_bonus'), 0);
begin
  if auth.uid() is null then raise exception 'Login required'; end if;
  st := onboarding_state();
  if (st->>'claimed')::boolean then raise exception 'Already claimed'; end if;
  if not ((st->>'task')::boolean and (st->>'push')::boolean) then raise exception 'Finish the steps first'; end if;
  update profiles set onboard_claimed = true where id = auth.uid() and not onboard_claimed;
  if not found then raise exception 'Already claimed'; end if;
  if b > 0 then
    update profiles set points = points + b where id = auth.uid();
    insert into ledger(user_id, kind, points, note) values (auth.uid(), 'onboarding', b, 'Welcome bonus');
  end if;
  return b;
end $function$;
revoke all on function public.claim_onboarding() from public, anon;
grant execute on function public.claim_onboarding() to authenticated;

-- ---------- notification choices (money messages can never be switched off) ----------
create or replace function public.set_notif_pref(p_group text, p_on boolean) returns void language plpgsql security definer set search_path to 'public' as $function$
begin
  if auth.uid() is null then raise exception 'Login required'; end if;
  if p_group not in ('tasks','draws','news') then raise exception 'Unknown group'; end if;
  if p_on then update profiles set notif_off = array_remove(notif_off, p_group) where id = auth.uid();
  else update profiles set notif_off = (select array(select distinct x from unnest(notif_off || p_group) x)) where id = auth.uid(); end if;
end $function$;
revoke all on function public.set_notif_pref(text,boolean) from public, anon;
grant execute on function public.set_notif_pref(text,boolean) to authenticated;
create or replace function public.notify(p_user uuid, p_kind text, p_data jsonb) returns void
 language plpgsql security definer set search_path to 'public' as $function$
declare g text; off text[];
begin
  g := case when p_kind in ('proof_ok','proof_no','task_live','task_rejected','task_done') then 'tasks'
            when p_kind like 'draw%' then 'draws'
            when p_kind = 'announcement' then 'news' else null end;
  if g is not null then
    select notif_off into off from profiles where id = p_user;
    if off is not null and g = any(off) then return; end if;
  end if;
  insert into notifications(user_id, kind, data) values (p_user, p_kind, p_data);
end $function$;
revoke all on function public.notify(uuid,text,jsonb) from public, anon, authenticated;

-- ---------- fraud flags for the admin ----------
create or replace function public.admin_fraud_flags() returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
begin
  if not is_staff() then raise exception 'Staff only'; end if;
  return coalesce((select jsonb_agg(x order by (x->>'score')::int desc) from (
    select jsonb_build_object('id', p.id, 'name', p.name, 'email', p.email, 'score', sc.score, 'why', sc.why) as x
    from profiles p
    cross join lateral (
      select
        (case when dev.n >= 3 then 3 else 0 end)
       + (case when wd.n >= 3 then 2 else 0 end)
       + (case when rf.n >= 10 and tk.n = 0 then 3 else 0 end)
       + (case when p.is_blocked then 0 else 0 end) as score,
        array_remove(array[
          case when dev.n >= 3 then dev.n || ' accounts on the same device' end,
          case when wd.n >= 3 then wd.n || ' withdrawals in 7 days' end,
          case when rf.n >= 10 and tk.n = 0 then rf.n || ' referrals but no task done' end], null) as why
      from (select count(*) n from profiles q where p.device_id is not null and q.device_id = p.device_id) dev,
           (select count(*) n from withdrawals w where w.user_id = p.id and w.created_at > now() - interval '7 days') wd,
           (select count(*) n from profiles q where q.referred_by = p.id) rf,
           (select count(*) n from submissions s where s.user_id = p.id) tk
    ) sc
    where sc.score >= 2 and not p.is_admin
    limit 100) t), '[]'::jsonb);
end $function$;
revoke all on function public.admin_fraud_flags() from public, anon;
grant execute on function public.admin_fraud_flags() to authenticated;

-- 31: login-page payout popup. Makes sure the list works for visitors who are not logged in.
alter table public.withdrawals add column if not exists show_public boolean not null default false;

create or replace function public.recent_payouts()
 returns table(name text, amt numeric)
 language sql
 stable
 security definer
 set search_path to 'public'
as $function$
 select coalesce(nullif(left(trim(p.name),1),''),'U')||'***', w.amount_pkr
 from withdrawals w join profiles p on p.id=w.user_id
 where w.status='paid' and w.show_public
 order by w.id desc limit 10
$function$;

revoke all on function public.recent_payouts() from public;
grant execute on function public.recent_payouts() to anon, authenticated;

revoke all on function public.admin_set_public(bigint, boolean) from public, anon;
grant execute on function public.admin_set_public(bigint, boolean) to authenticated;


-- 32: level history (when each level was reached) + on/off switch for the "Get started" card
create or replace function public.my_level() returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare e numeric; s numeric := coalesce(setting('lvl_silver'), 20000); g numeric := coalesce(setting('lvl_gold'), 100000);
        sa timestamptz; ga timestamptz; ba timestamptz;
begin
  if auth.uid() is null then return null; end if;
  select created_at into ba from profiles where id = auth.uid();
  with t as (
    select created_at, sum(points) over (order by created_at, id) as run
      from ledger
     where user_id = auth.uid() and points > 0
       and kind in ('task_reward','offer','mission','daily_bonus','referral','referral_bonus','draw_win','onboarding'))
  select coalesce(max(run), 0), min(created_at) filter (where run >= s), min(created_at) filter (where run >= g)
    into e, sa, ga from t;
  return jsonb_build_object('earned', e, 'silver', s, 'gold', g,
    'level', case when e >= g then 'gold' when e >= s then 'silver' else 'bronze' end,
    'bronze_at', ba, 'silver_at', sa, 'gold_at', ga);
end $function$;
revoke all on function public.my_level() from public, anon;
grant execute on function public.my_level() to authenticated;

insert into public.settings(key, value) values ('onboard_card', 1) on conflict (key) do nothing;
-- ============================================================
-- 33. Admin alerts: only to the owner account(s) (is_admin), per-kind switches
--     Uses the existing 'announcement' notification (title optional), so the push
--     function works as before. Switches live in settings (1 = on, 0 = off).
-- ============================================================
insert into settings(key,value) values
 ('an_proof',1),('an_task',1),('an_user',1),('an_chat',1),('an_dispute',1),('an_dep',1),('an_wd',1),('an_owner_only',1)
on conflict (key) do nothing;

create or replace function public.owner_alert(p_key text, p_title text, p_text text) returns void
language plpgsql security definer set search_path to 'public' as $f$
declare a uuid; v numeric; oo numeric;
begin
  select value into v from settings where key = p_key;
  if v is not null and v = 0 then return; end if;
  select value into oo from settings where key = 'an_owner_only';
  for a in select id from profiles
           where not coalesce(is_blocked,false)
             and (is_admin or (coalesce(oo,1) = 0 and staff_role = 'manager')) loop
    begin
      perform notify(a, 'announcement', jsonb_build_object('title', p_title, 'text', p_text, 'admin', true));
    exception when others then null;
    end;
  end loop;
end $f$;
revoke all on function public.owner_alert(text,text,text) from public, anon, authenticated;

-- deposits / withdrawals: honour the switches and the owner-only rule
create or replace function public.trg_admin_alert() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
begin
  if tg_argv[0] = 'admin_dep' then
    perform owner_alert('an_dep', '💳 New deposit', 'PKR ' || coalesce(new.amount_pkr,0) || ' via ' || coalesce(new.method,'') || '. Open the admin panel to review.');
  else
    perform owner_alert('an_wd', '💸 New withdrawal request', 'PKR ' || coalesce(new.amount_pkr,0) || ' to ' || coalesce(new.method,'') || '. Open the admin panel to pay it.');
  end if;
  return new;
exception when others then return new;
end $f$;
revoke all on function public.trg_admin_alert() from public, anon, authenticated;

create or replace function public.trg_dispute_alert() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
declare tt text;
begin
  select title into tt from tasks where id = new.task_id;
  perform owner_alert('an_dispute', '⚖️ Proof dispute',
    case when new.appealed and not old.appealed then 'A worker asked you to check a rejected proof' else 'A task owner rejected a proof' end
    || ': "' || left(coalesce(tt,''),60) || '". Open Inbox in the admin panel.');
  return new;
exception when others then return new;
end $f$;
revoke all on function public.trg_dispute_alert() from public, anon, authenticated;

-- new proof from a worker
create or replace function public.trg_alert_proof() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
declare tt text; nm text;
begin
  if new.status <> 'pending' then return new; end if;
  select title into tt from tasks where id = new.task_id;
  select name into nm from profiles where id = new.user_id;
  perform owner_alert('an_proof', '🧾 New task proof', coalesce(nm,'A member') || ' sent proof for "' || left(coalesce(tt,''),60) || '".');
  return new;
exception when others then return new;
end $f$;
revoke all on function public.trg_alert_proof() from public, anon, authenticated;
drop trigger if exists a_proof_alert on public.submissions;
create trigger a_proof_alert after insert on public.submissions for each row execute function public.trg_alert_proof();

-- new task waiting for review
create or replace function public.trg_alert_task() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
begin
  if new.status <> 'review' then return new; end if;
  perform owner_alert('an_task', '⭐ New task to review', '"' || left(coalesce(new.title,''),60) || '" is waiting for your approval.');
  return new;
exception when others then return new;
end $f$;
revoke all on function public.trg_alert_task() from public, anon, authenticated;
drop trigger if exists a_task_alert on public.tasks;
create trigger a_task_alert after insert on public.tasks for each row execute function public.trg_alert_task();

-- new member
create or replace function public.trg_alert_user() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
begin
  perform owner_alert('an_user', '👤 New member', coalesce(new.name,'Someone') || ' just joined.');
  return new;
exception when others then return new;
end $f$;
revoke all on function public.trg_alert_user() from public, anon, authenticated;
drop trigger if exists a_user_alert on public.profiles;
create trigger a_user_alert after insert on public.profiles for each row execute function public.trg_alert_user();

-- new chat message from a member
create or replace function public.trg_alert_chat() returns trigger
language plpgsql security definer set search_path to 'public' as $f$
declare nm text;
begin
  if new.sender <> 'user' then return new; end if;
  select name into nm from profiles where id = new.user_id;
  perform owner_alert('an_chat', '💬 New message from ' || coalesce(nm,'a member'),
    case new.kind when 'voice' then '🎤 Voice message' when 'image' then '🖼️ Picture' when 'video' then '🎬 Video' else left(coalesce(new.body,''),120) end);
  return new;
exception when others then return new;
end $f$;
revoke all on function public.trg_alert_chat() from public, anon, authenticated;
drop trigger if exists a_chat_alert on public.messages;
create trigger a_chat_alert after insert on public.messages for each row execute function public.trg_alert_chat();
-- ============================================================
-- 34. Levels you control (1..N, points + optional names) and a safe offer-log reader
-- ============================================================
-- levels are stored as JSON in settings.text_value, key 'lvl_list':
--   [{"p":0,"n":""},{"p":5000,"n":"Bronze"},{"p":20000,"n":""}, ...]   p = points earned in total, n = optional name
insert into public.settings(key, value, text_value) values ('lvl_list', 0, null) on conflict (key) do nothing;

create or replace function public.lvl_def() returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare t text; j jsonb;
begin
  select text_value into t from settings where key = 'lvl_list';
  if t is not null and t <> '' then
    begin j := t::jsonb; exception when others then j := null; end;
    if j is not null and jsonb_typeof(j) = 'array' and jsonb_array_length(j) >= 2 then return j; end if;
  end if;
  return jsonb_build_array(jsonb_build_object('p', 0, 'n', ''),
                           jsonb_build_object('p', coalesce(setting('lvl_silver'), 20000), 'n', ''),
                           jsonb_build_object('p', coalesce(setting('lvl_gold'), 100000), 'n', ''));
end $f$;
revoke all on function public.lvl_def() from public, anon, authenticated;

create or replace function public.admin_set_levels(p_levels jsonb) returns void language plpgsql security definer set search_path to 'public' as $f$
declare n int; i int; prev numeric := -1; cur numeric;
begin
  if not is_admin() then raise exception 'Admin only'; end if;
  if p_levels is null or jsonb_typeof(p_levels) <> 'array' then raise exception 'Invalid levels'; end if;
  n := jsonb_array_length(p_levels);
  if n < 2 or n > 12 then raise exception 'Use between 2 and 12 levels'; end if;
  for i in 0 .. n - 1 loop
    cur := (p_levels -> i ->> 'p')::numeric;
    if cur is null or cur < 0 then raise exception 'Level % needs a points number', i + 1; end if;
    if i = 0 and cur <> 0 then raise exception 'Level 1 must start at 0 points'; end if;
    if cur <= prev then raise exception 'Each level needs more points than the one before it'; end if;
    if length(coalesce(p_levels -> i ->> 'n', '')) > 24 then raise exception 'Level names can have at most 24 letters'; end if;
    prev := cur;
  end loop;
  insert into settings(key, value, text_value) values ('lvl_list', n, p_levels::text)
    on conflict (key) do update set value = excluded.value, text_value = excluded.text_value;
end $f$;
revoke all on function public.admin_set_levels(jsonb) from public, anon;
grant execute on function public.admin_set_levels(jsonb) to authenticated;

create or replace function public.my_level() returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
declare e numeric; d jsonb; n int; i int; lv int := 1; out jsonb := '[]'::jsonb; p numeric; at timestamptz; nm text; born timestamptz;
begin
  if auth.uid() is null then return null; end if;
  d := lvl_def(); n := jsonb_array_length(d);
  select created_at into born from profiles where id = auth.uid();
  select coalesce(max(run), 0) into e from (
    select sum(points) over (order by created_at, id) as run from ledger
     where user_id = auth.uid() and points > 0
       and kind in ('task_reward','offer','mission','daily_bonus','referral','referral_bonus','draw_win','onboarding')) t;
  for i in 0 .. n - 1 loop
    p := (d -> i ->> 'p')::numeric; nm := coalesce(d -> i ->> 'n', '');
    if i = 0 then at := born;
    else
      select min(created_at) into at from (
        select created_at, sum(points) over (order by created_at, id) as run from ledger
         where user_id = auth.uid() and points > 0
           and kind in ('task_reward','offer','mission','daily_bonus','referral','referral_bonus','draw_win','onboarding')) t
       where run >= p;
    end if;
    if e >= p then lv := i + 1; end if;
    out := out || jsonb_build_array(jsonb_build_object('n', i + 1, 'name', nm, 'p', p, 'at', case when e >= p then at else null end));
  end loop;
  return jsonb_build_object('earned', e, 'level', lv, 'count', n, 'levels', out);
end $f$;
revoke all on function public.my_level() from public, anon;
grant execute on function public.my_level() to authenticated;

-- offer log for staff (the table itself stays closed)
create or replace function public.admin_offer_events() returns jsonb language plpgsql stable security definer set search_path to 'public' as $f$
begin
  if not is_staff() then raise exception 'Staff only'; end if;
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from (select * from offer_events order by created_at desc limit 200) x), '[]'::jsonb);
end $f$;
revoke all on function public.admin_offer_events() from public, anon;
grant execute on function public.admin_offer_events() to authenticated;
