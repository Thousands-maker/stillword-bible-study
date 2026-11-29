
/* Stillword Supabase companion. No secret/service-role keys belong in this file. */
'use strict';
const SW_URL='https://unprqxqdntcmznvheknl.supabase.co';
const SW_KEY='sb_publishable_wJJJxeVS4ZbnkPE6i39crw_d-Cdn6Tj';
const SW_AUTH_KEY='stillword.cloud.auth.v1';
const SW_SYNC_KEY='stillword.cloud.sync.v1';
const SW_ACTIVITY_KEY='stillword.cloud.partner.v1';
let cloudSession=null,cloudPair=null,cloudPartner=null,cloudTimer=null,cloudWorking=false,cloudPending=false;
const cloudEl=id=>document.getElementById(id);
function cloudStatus(msg){const e=cloudEl('cloud-state');if(e)e.textContent=msg;}
function cloudErr(error){cloudStatus('Sync issue: '+(error?.message||String(error)));console.warn('Stillword sync:',error);}
function cloudSaveAuth(){try{if(cloudSession)localStorage.setItem(SW_AUTH_KEY,JSON.stringify(cloudSession));else localStorage.removeItem(SW_AUTH_KEY)}catch(e){cloudErr(e)}}
function cloudAuthHeaders(){return {'apikey':SW_KEY,'Authorization':'Bearer '+cloudSession.access_token,'Content-Type':'application/json'}}
async function cloudRequest(path,method='GET',body,auth=true,extra={}){
 const headers=auth?cloudAuthHeaders():{'apikey':SW_KEY,'Content-Type':'application/json'};
 const response=await fetch(SW_URL+path,{method,headers:{...headers,...extra},body:body===undefined?undefined:JSON.stringify(body)});
 const raw=await response.text();let result;try{result=raw?JSON.parse(raw):null}catch{result=raw}
 if(!response.ok)throw new Error(result?.message||result?.msg||result?.error_description||result?.error||'Request failed ('+response.status+')');
 return result;
}
function cloudSetSession(raw){
 cloudSession={access_token:raw.access_token,refresh_token:raw.refresh_token,expires_at:Math.floor(Date.now()/1000)+(raw.expires_in||3600),user:raw.user};
 cloudSaveAuth();
}
async function cloudValid(){
 if(!cloudSession)return false;
 if(cloudSession.expires_at>Date.now()/1000+90)return true;
 try{const x=await cloudRequest('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:cloudSession.refresh_token},false);cloudSetSession(x);return true}
 catch(e){cloudSession=null;cloudSaveAuth();cloudErr(e);return false}
}
async function cloudLogin(email){
 const redirect=location.origin+location.pathname;
 await cloudRequest('/auth/v1/otp','POST',{email,create_user:true,options:{email_redirect_to:redirect}},false);
 cloudStatus('Check your email. Open the sign-in link on this device.');
}
async function cloudHandleRedirect(){
 const h=new URLSearchParams(location.hash.replace(/^#/,'')),query=new URLSearchParams(location.search);
 if(h.get('access_token')&&h.get('refresh_token')){
  const token=h.get('access_token');
  let payload={};try{payload=JSON.parse(atob(token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch{}
  cloudSetSession({access_token:token,refresh_token:h.get('refresh_token'),expires_in:Number(h.get('expires_in')||3600),user:{id:payload.sub,email:payload.email}});
  history.replaceState(null,'',location.pathname);
  cloudStatus('Signed in. Loading your shared study progress.');
 }
 if(query.get('error_description')){cloudStatus(decodeURIComponent(query.get('error_description')));history.replaceState(null,'',location.pathname)}
}
function cloudMe(){return cloudSession?.user?.id||null}
async function cloudUser(){
 const user=await cloudRequest('/auth/v1/user');cloudSession.user=user;cloudSaveAuth();return user
}
async function cloudSetupProfile(){
 const user=await cloudUser();
 const name=user.user_metadata?.display_name||user.email?.split('@')[0]||'Study partner';
 await cloudRequest('/rest/v1/stillword_profiles?on_conflict=user_id','POST',{user_id:user.id,display_name:name},true, {'Prefer':'resolution=merge-duplicates,return=minimal'});
}
async function cloudLoadPair(){
 const user=cloudMe();if(!user)return;
 const rows=await cloudRequest('/rest/v1/stillword_pairs?select=id,user_a,user_b&or=(user_a.eq.'+user+',user_b.eq.'+user+')&limit=1');
 cloudPair=rows?.[0]||null;cloudPartner=null;
 if(cloudPair){
  const other=cloudPair.user_a===user?cloudPair.user_b:cloudPair.user_a;
  const profiles=await cloudRequest('/rest/v1/stillword_profiles?select=user_id,display_name&user_id=eq.'+other+'&limit=1');
  cloudPartner={id:other,name:profiles?.[0]?.display_name||'Your partner'};
 }
 cloudRender();
}
function cloudRender(){
 const form=cloudEl('cloud-auth-box'),pair=cloudEl('cloud-pair-box');
 if(!form||!pair)return;
 if(!cloudSession){
  form.hidden=false;pair.hidden=true;cloudEl('cloud-user').textContent='Not signed in';
  cloudEl('cloud-partner-activity').textContent='Sign in and pair with your partner to see shared progress.';
  return;
 }
 form.hidden=true;pair.hidden=false;
 cloudEl('cloud-user').textContent=cloudSession.user?.email||'Signed in';
 cloudEl('cloud-pair-state').textContent=cloudPartner?'Connected with '+cloudPartner.name:'No partner connected yet';
 cloudEl('cloud-invite-controls').hidden=!!cloudPartner;
 cloudEl('cloud-leave').hidden=!cloudPartner;
 if(!cloudPartner)cloudEl('cloud-partner-activity').textContent='Pair with your partner first. Reading and study data still stays available offline.';
}
function cloudActivityRows(){
 const rows=[];
 for(const [k,v] of Object.entries(data.read||{}))if(v)rows.push({item_key:'chapter:'+k,category:'chapter',reference:k.replace('::',' '),completed:true});
 for(const [k,v] of Object.entries(data.rpgDone||{}))if(v){let r=RPG.find(x=>x.date===k);if(r)rows.push({item_key:'lesson:'+k,category:'lesson',reference:'Life of Christ · Day '+r.day,completed:true})}
 for(const [k,v] of Object.entries(data.plan||{}))if(v)rows.push({item_key:'starter:'+k,category:'starter',reference:'Starter plan · Day '+(Number(k)+1),completed:true});
 return rows;
}
async function cloudPush(){
 const me=cloudMe();if(!me)return;
 const all=cloudActivityRows(),current=Object.fromEntries(all.map(r=>[r.item_key,r]));
 const prevId=SW_SYNC_KEY+':'+me;let previous={};try{previous=JSON.parse(localStorage.getItem(prevId)||'{}')}catch{}
 const changed=Object.keys({...current,...previous}).filter(k=>Boolean(current[k])!==Boolean(previous[k]));
 const now=new Date().toISOString();
 const pending=changed.map(k=>({user_id:me,item_key:k,category:(current[k]||previous[k]).category,reference:(current[k]||previous[k]).reference,completed:!!current[k],updated_at:now}));
 for(let i=0;i<pending.length;i+=50)await cloudRequest('/rest/v1/stillword_activity?on_conflict=user_id,item_key','POST',pending.slice(i,i+50),true,{'Prefer':'resolution=merge-duplicates,return=minimal'});
 localStorage.setItem(prevId,JSON.stringify(current));
 if(cloudPair){
  for(const [day,v] of Object.entries(data.together||{})){
   if(!v?.completed||!v.takeaway||!/^2027-\d\d-\d\d$/.test(day))continue;
   const last=v.updated||now;
   await cloudRequest('/rest/v1/stillword_takeaways?on_conflict=pair_id,lesson_date','POST',{pair_id:cloudPair.id,lesson_date:day,takeaway:v.takeaway.slice(0,4000),updated_by:me,updated_at:last},true,{'Prefer':'resolution=merge-duplicates,return=minimal'});
  }
 }
}
async function cloudPull(){
 const me=cloudMe();if(!me)return;
 const own=await cloudRequest('/rest/v1/stillword_activity?select=item_key,category,reference,completed,updated_at&user_id=eq.'+me+'&order=updated_at.desc&limit=2000');
 // Merge your positive progress from other devices without replacing private journals.
 let localChanged=false;
 for(const a of own){if(!a.completed)continue;
  if(a.category==='chapter'&&a.item_key.startsWith('chapter:')){const k=a.item_key.slice(8);if(!data.read[k]){data.read[k]=true;localChanged=true}}
  if(a.category==='lesson'&&a.item_key.startsWith('lesson:')){const k=a.item_key.slice(7);if(!data.rpgDone[k]){data.rpgDone[k]=true;localChanged=true}}
  if(a.category==='starter'&&a.item_key.startsWith('starter:')){const k=a.item_key.slice(8);if(!data.plan[k]){data.plan[k]=true;localChanged=true}}
 }
 if(localChanged){localStorage.setItem(KEY,JSON.stringify(data));render()}
 if(!cloudPartner)return;
 const activity=await cloudRequest('/rest/v1/stillword_activity?select=item_key,category,reference,completed,updated_at&user_id=eq.'+cloudPartner.id+'&order=updated_at.desc&limit=100');
 const completed=activity.filter(a=>a.completed);
 const chapters=completed.filter(a=>a.category==='chapter').length;
 const lessons=completed.filter(a=>a.category==='lesson').length;
 const latest=activity.slice(0,8);
 const box=cloudEl('cloud-partner-activity');
 const esc=escapeHTML;
 box.innerHTML='<h3>'+esc(cloudPartner.name)+'’s progress</h3><p><b>'+chapters+'</b> Bible chapters · <b>'+lessons+'</b> Life of Christ lessons completed</p><p class="muted tiny">Latest activity (updated when online)</p>'+
  (latest.length?latest.map(a=>'<div class="together-entry"><b>'+esc(a.reference)+'</b> · '+(a.completed?'Completed':'Unmarked')+'<div class="tiny muted">'+esc(new Date(a.updated_at).toLocaleString())+'</div></div>').join(''):'<p>No activity synced yet.</p>');
 const shared=await cloudRequest('/rest/v1/stillword_takeaways?select=lesson_date,takeaway,updated_at&pair_id=eq.'+cloudPair.id+'&order=updated_at.desc&limit=90');
 for(const item of shared){const before=data.together[item.lesson_date];if(!before||!before.updated||Date.parse(item.updated_at)>Date.parse(before.updated)){data.together[item.lesson_date]={completed:true,takeaway:item.takeaway,updated:item.updated_at};localChanged=true}}
 if(localChanged){localStorage.setItem(KEY,JSON.stringify(data));render()}
}
async function cloudSync(){
 if(cloudWorking){cloudPending=true;return}
 if(!navigator.onLine||!cloudSession)return;
 cloudWorking=true;
 try{
  if(!await cloudValid())return;
  await cloudSetupProfile();await cloudLoadPair();await cloudPush();await cloudPull();cloudStatus('Synced · '+new Date().toLocaleTimeString());
 }catch(e){cloudErr(e)}
 finally{cloudWorking=false;if(cloudPending){cloudPending=false;setTimeout(cloudSync,1000)}}
}
let cloudDelay;
function cloudQueue(){if(!cloudSession)return;clearTimeout(cloudDelay);cloudDelay=setTimeout(cloudSync,1800)}
const oldPersist=persist;
persist=function(){let result=oldPersist();cloudQueue();return result};
cloudEl('cloud-login').onclick=async()=>{let email=cloudEl('cloud-email').value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){cloudStatus('Enter a valid email address');return}cloudStatus('Sending sign-in email…');try{await cloudLogin(email)}catch(e){cloudErr(e)}};
cloudEl('cloud-logout').onclick=async()=>{try{if(cloudSession&&navigator.onLine)await cloudRequest('/auth/v1/logout','POST',{})}catch{}cloudSession=null;cloudPair=null;cloudPartner=null;cloudSaveAuth();cloudRender();cloudStatus('Signed out. Local progress remains on this device.')};
cloudEl('cloud-invite').onclick=async()=>{try{if(!await cloudValid())return;let code=await cloudRequest('/rest/v1/rpc/stillword_create_invite','POST',{});cloudEl('cloud-invite-code').textContent=typeof code==='string'?code:JSON.stringify(code);cloudStatus('Invitation valid for 24 hours. Share privately with your partner.')}catch(e){cloudErr(e)}};
cloudEl('cloud-accept').onclick=async()=>{try{if(!await cloudValid())return;const code=cloudEl('cloud-accept-code').value.trim().toLowerCase();await cloudRequest('/rest/v1/rpc/stillword_accept_invite','POST',{invite_code:code});cloudEl('cloud-accept-code').value='';cloudEl('cloud-invite-code').textContent='';await cloudSync();cloudStatus('Partner connected successfully.')}catch(e){cloudErr(e)}};
cloudEl('cloud-leave').onclick=async()=>{if(!confirm('Disconnect from your study partner? Shared takeaways on the server will be deleted.'))return;try{await cloudRequest('/rest/v1/rpc/stillword_leave_pair','POST',{});cloudPair=null;cloudPartner=null;await cloudSync()}catch(e){cloudErr(e)}};
cloudEl('cloud-sync').onclick=cloudSync;
window.addEventListener('online',cloudSync);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloudSync()});
setInterval(()=>{if(!document.hidden)cloudSync()},60000);
(async()=>{try{await cloudHandleRedirect();if(!cloudSession){try{cloudSession=JSON.parse(localStorage.getItem(SW_AUTH_KEY)||'null')}catch{}}cloudRender();if(cloudSession){cloudStatus('Connecting…');await cloudSync()}}catch(e){cloudErr(e)}})();
