/* Admin: withdrawal methods and a member's saved payout accounts (permission to reuse a locked number). */
let WDMS=null;
function wdmInit(){if(WDMS)return;let r=null;try{r=JSON.parse(sv('wd_methods').text_value||'null')}catch(e){}WDMS=Array.isArray(r)&&r.length?r.map(String):['JazzCash','Easypaisa']}
function wdmCard(){wdmInit();const have=new Set(WDMS);
 return `<div class="card"><b>Withdrawal methods (where members can receive money)</b><div class="mute" style="margin:4px 0 8px">Members choose one of these when they save a withdrawal account. Wallets need a mobile number (03XXXXXXXXX). Banks need an account number or IBAN.</div>
 <div style="display:flex;flex-wrap:wrap;gap:8px">${WDMS.map((m,i)=>`<span class="tag" style="padding:7px 12px;font-size:13px">${esc(m)} <a href="#" aria-label="remove withdrawal method ${esc(m)}" onclick="wdmDel(${i});return false" style="margin-inline-start:6px;color:var(--bad);text-decoration:none">✕</a></span>`).join('')||'<span class="mute">None. Members cannot withdraw.</span>'}</div>
 <label>Add a method</label><div class="row" style="gap:8px"><select id="wdmsel" style="flex:1;min-width:0">${PKB.filter(n=>!have.has(n)).map(n=>`<option>${esc(n)}</option>`).join('')}<option value="__other">Other (type the name)…</option></select>${B('o','Add withdrawal method','wdmAdd()')}</div>
 <div style="margin-top:12px">${B('ok','Save withdrawal methods','wdmSave()')}</div></div>`}
function wdmAdd(){let n=$('wdmsel').value;if(n==='__other'){n=(prompt('Name of the bank or wallet')||'').trim().slice(0,40);if(!n)return}
 if(WDMS.includes(n)){toast('Already added');return}WDMS.push(n);wdmPersist('Method added')}
function wdmDel(i){if(WDMS.length<=1){toast('Keep at least one method');return}WDMS.splice(i,1);wdmPersist('Method removed')}
async function wdmPersist(m){const list=WDMS.slice();const ok=await rpc('admin_set_wd_methods',{p_list:list},m||'Saved');if(ok===true)WDMS=null;else draw()}
async function wdmSave(){if(!WDMS.length){toast('Keep at least one method');return}await rpc('admin_set_wd_methods',{p_list:WDMS},'Saved');WDMS=null}
/* member payout panel */
const pyDate=t=>t?new Date(t).toLocaleString():'';
async function xPay(id){
 xmOpen('Withdrawal accounts','<div class="mute">Loading…</div>');
 const{data,error}=await sb.rpc('admin_user_payouts',{p_user:id});
 if(error){xmOpen('Withdrawal accounts','<div class="card">Could not load: '+esc(error.message)+'<div class="mute">If this says the function does not exist, run SQL section 35 once.</div></div>');return}
 const A=data.accounts||[],T=(data.tries||[]),al=data.allowed||[];
 const acc=A.map(a=>`<div class="card" style="margin:8px 0"><div class="row"><b>${esc(a.label||a.method)}</b><span class="tag">${esc(a.method)}</span></div><div dir="ltr" style="font-size:17px;font-weight:700;margin:4px 0">${esc(a.no)}</div><div class="mute">Name: ${esc(a.name)} · saved ${pyDate(a.at)}</div><div style="margin-top:8px">${B('no','Release number',`pyRel('${id}',${a.id})`)}</div></div>`).join('')||'<div class="mute">No saved account.</div>';
 const tr=T.map(t=>`<div class="card" style="margin:8px 0;border:1px solid #e0a63a"><div dir="ltr" style="font-weight:700">${esc(t.no)}</div><div class="mute">Tried ${pyDate(t.at)}${t.owner_name?' · number belongs to '+esc(t.owner_name):''}</div><div style="margin-top:8px">${t.allowed?'<span class="tag">allowed</span>':B('ok','Allow this number',`pyAllow('${id}','${esc(t.no)}')`)}</div></div>`).join('')||'<div class="mute">No blocked tries.</div>';
 xmOpen('Withdrawal accounts',`<div class="card"><b>How permission works</b><div class="mute" style="margin-top:4px">A number saved by one member is locked to that member. If another account tries to save it, it is blocked and listed below. The member must first contact support and prove the number is theirs. Then tap Allow. Use Release number only when the first owner no longer needs it.</div></div>
 <div class="card"><b>Saved accounts</b>${acc}</div><div class="card"><b>Blocked tries</b>${tr}</div>
 <div class="card"><b>Allow a number</b><div class="mute">Type a number to allow this member to save it.</div><input id="pyno" dir="ltr" maxlength="34" placeholder="03XXXXXXXXX"><div style="margin-top:8px">${B('ok','Allow number',`pyAllow('${id}',($('pyno').value||'').trim())`)}</div>${al.length?'<div class="mute" style="margin-top:8px">Already allowed: '+al.map(esc).join(', ')+'</div>':''}</div>`)}
async function pyAllow(id,no){if(!no){toast('Type a number');return}if(!await uiConfirm('Allow this number?','The member will be able to save '+no+' in their withdrawal accounts. Do this only after support has checked that it is theirs.','Allow'))return;await rpc('admin_allow_payout_number',{p_user:id,p_no:no},'Allowed. The member was notified');xPay(id)}
async function pyRel(id,aid){if(!await uiConfirm('Release this number?','It is removed from this member so that it can be saved on another account. Pending withdrawals are not changed.','Release',true))return;await rpc('admin_release_payout',{p_id:aid},'Released');xPay(id)}
(function(){const s=document.createElement('style');s.textContent=`.ucd{border-radius:18px}.uav{flex:none;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:#3a2a00;background:linear-gradient(135deg,#ffe27a,#f5b301)}.uch{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px}.uch span{padding:5px 11px;border-radius:99px;font-size:12.5px;font-weight:700;background:rgba(128,128,160,.14)}`;document.head.appendChild(s)})();
