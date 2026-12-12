/* Baby Lana accounts: email code sign-in, consent, family members and invites, export and deletion.
   Loaded before app.js; only defines functions and strings, which app.js calls at run time. */
'use strict';

const POLICY_VERSION = 1;
const T_ACC = {
  ar: {
    account:'الحساب والعائلة', signInWhy:'سجّل دخول عشان تتزامن بيانات البيبي بين جوالات العائلة وتنحفظ نسخة منها.',
    signIn:'تسجيل الدخول', email:'الإيميل', sendCode:'أرسل الرمز', codeSent:'أرسلنا رمز من ٦ أرقام إلى', code:'الرمز',
    verify:'دخول', wrongCode:'الرمز غلط، باقي لك {n} محاولات', expired:'الرمز انتهى، اطلب رمز جديد', tooMany:'محاولات كثيرة، جرب بعد ربع ساعة',
    mailErr:'ما قدرنا نرسل الإيميل، جرب بعد شوي', netErr:'فيه مشكلة اتصال، جرب مرة ثانية',
    consentTitle:'قبل ما نبدأ', consentBody:'لانا تحفظ بيانات صحة طفلك (الرضاعة، النوم، الحفاظات، الأدوية، الحرارة، النمو) على خوادم Cloudflare في أوروبا، عشان تتزامن بين جوالات عائلتك. ما نبيع البيانات ولا نعرض إعلانات، وتقدر تصدّرها أو تحذفها نهائياً في أي وقت.',
    consentAi:'المساعد الذكي يرسل أرقام بدون اسم إلى Google Gemini عشان يرد عليك.',
    consentCheck:'أنا ولي أمر الطفل، وقرأت سياسة الخصوصية وأوافق على حفظ هذي البيانات ومعالجتها.', privacy:'سياسة الخصوصية', agree:'موافق، كمّل',
    famTitle:'عائلتك', famCreate:'إنشاء عائلة جديدة', famJoinHint:'إذا عائلتك موجودة، اطلب من صاحب الحساب رابط دعوة وافتحه من هذا الجوال.',
    famName:'اسم العائلة (اختياري)', signedInAs:'داخل بـ', roleOwner:'المالك', roleEditor:'مشارك', roleViewer:'مشاهد',
    members:'أفراد العائلة', invite:'دعوة شخص', inviteEditor:'مشارك (يسجل)', inviteViewer:'مشاهد (يشوف فقط)',
    inviteReady:'أرسل هذا الرابط للشخص. يشتغل مرة وحدة وينتهي خلال ٢٤ ساعة.', share:'مشاركة', copy:'نسخ', copied:'تم النسخ',
    remove:'إزالة', removeQ:'تبي تشيل {e} من العائلة؟ بيوقف عنده التزامن.', makeViewer:'خلّه مشاهد', makeEditor:'خلّه مشارك', you:'أنت',
    signOut:'تسجيل الخروج من هذا الجوال', signOutQ:'تسجيل الخروج؟ البيانات تبقى على هذا الجوال.',
    leaveFam:'مغادرة العائلة', leaveQ:'تغادر العائلة؟ بيوقف التزامن على حسابك.',
    exportCloud:'تصدير كل بيانات العائلة', deleteFam:'حذف العائلة وكل بياناتها', deleteAcc:'حذف حسابي نهائياً',
    deleteQ:'هذا يحذف {x} من الخادم نهائياً ولا يمكن التراجع. اكتب "حذف" للتأكيد:', deleteWord:'حذف', deleted:'تم الحذف',
    joined:'انضممت للعائلة ✅', inviteBad:'رابط الدعوة منتهي أو مستخدم. اطلب رابط جديد.', joinNeedsLogin:'سجّل دخول عشان تنضم للعائلة.',
    viewerNote:'أنت مشاهد: تشوف كل شي بس ما تقدر تسجل.', plusNeeded:'هذي الميزة من لانا بلس.', pilot:'نسخة تجريبية: كل المزايا مفتوحة'
  },
  en: {
    account:'Account & family', signInWhy:'Sign in to sync your baby’s log across your family’s phones and keep a backup.',
    signIn:'Sign in', email:'Email', sendCode:'Send code', codeSent:'We sent a 6-digit code to', code:'Code',
    verify:'Sign in', wrongCode:'Wrong code, {n} tries left', expired:'Code expired, request a new one', tooMany:'Too many tries, wait 15 minutes',
    mailErr:'Could not send the email, try again soon', netErr:'Connection problem, try again',
    consentTitle:'Before we start', consentBody:'Lana stores your baby’s health log (feeds, sleep, diapers, medicine, temperature, growth) on Cloudflare servers in Europe so it syncs between your family’s phones. We never sell data or show ads, and you can export or permanently delete it at any time.',
    consentAi:'The AI assistant sends anonymous numbers (no name) to Google Gemini to answer you.',
    consentCheck:'I am the child’s parent or guardian, I have read the privacy policy, and I agree to this data being stored and processed.', privacy:'Privacy policy', agree:'Agree and continue',
    famTitle:'Your family', famCreate:'Create a new family', famJoinHint:'If your family already exists, ask its owner for an invite link and open it on this phone.',
    famName:'Family name (optional)', signedInAs:'Signed in as', roleOwner:'Owner', roleEditor:'Member', roleViewer:'Viewer',
    members:'Family members', invite:'Invite someone', inviteEditor:'Member (can log)', inviteViewer:'Viewer (read only)',
    inviteReady:'Send this link. It works once and expires in 24 hours.', share:'Share', copy:'Copy', copied:'Copied',
    remove:'Remove', removeQ:'Remove {e} from the family? Their sync will stop.', makeViewer:'Make viewer', makeEditor:'Make member', you:'You',
    signOut:'Sign out on this phone', signOutQ:'Sign out? The data stays on this phone.',
    leaveFam:'Leave family', leaveQ:'Leave this family? Sync stops for your account.',
    exportCloud:'Export all family data', deleteFam:'Delete family and all its data', deleteAcc:'Delete my account permanently',
    deleteQ:'This permanently deletes {x} from the server and cannot be undone. Type "delete" to confirm:', deleteWord:'delete', deleted:'Deleted',
    joined:'You joined the family ✅', inviteBad:'This invite link expired or was used. Ask for a new one.', joinNeedsLogin:'Sign in to join the family.',
    viewerNote:'You are a viewer: you can see everything but not log.', plusNeeded:'This is a Lana Plus feature.', pilot:'Pilot: all features unlocked'
  }
};

// ---------- API ----------
async function api(path, body, method){
  const headers = {'content-type':'application/json'};
  if(S.auth?.token) headers.authorization = 'Bearer '+S.auth.token;
  const res = await fetch(path, {method: method || (body===undefined ? 'GET' : 'POST'), headers, body: body===undefined ? undefined : JSON.stringify(body)});
  const j = await res.json().catch(()=>({}));
  if(res.status===401 && S.auth){ localSignOut(); }
  if(!res.ok){ const e = new Error(j.error||String(res.status)); e.status=res.status; e.body=j; throw e; }
  return j;
}
function localSignOut(){
  S.auth = null; S.family = null; S.role = null; S.cursor = 0; persist();
  if(typeof render==='function') render();
}

// ---------- invite links (#join=TOKEN) ----------
function readInviteFromUrl(){
  const m = /[#&]join=([A-Za-z0-9_-]{10,60})/.exec(location.hash);
  if(m){ S.pendingJoin = m[1]; persist(); history.replaceState(null, '', location.pathname); }
}
async function tryPendingJoin(){
  if(!S.pendingJoin) return false;
  if(!S.auth){ toast(t('joinNeedsLogin')); openSignIn(); return true; }
  try{
    const r = await api('/api/family/join', {token:S.pendingJoin});
    S.pendingJoin = null; await useFamily(r.id, r.role); toast(t('joined'));
  }catch(e){
    if(e.message==='consent') { openConsent(); return true; }
    S.pendingJoin = null; persist(); alert(t('inviteBad'));
  }
  return true;
}

// ---------- sign-in flow ----------
function openSignIn(email){
  openSheet(`<h2>🔐 ${t('signIn')}</h2><div class="small muted">${t('signInWhy')}</div>
    <label>${t('email')}</label><input id="auEmail" type="email" inputmode="email" autocomplete="email" class="ltr" value="${esc(email||S.auth?.email||'')}">
    <button class="btn block" id="auSend">${t('sendCode')}</button>
    <div class="small muted" style="margin-top:14px"><a href="privacy.html" target="_blank">${t('privacy')}</a></div>`, () => {
    $('#auSend').onclick = async () => {
      const em = $('#auEmail').value.trim(); if(!em) return;
      $('#auSend').disabled = true;
      try{ const r = await api('/api/auth/start', {email:em, lang:S.settings.lang}); openCode(em, r.dev); }
      catch(e){ $('#auSend').disabled = false; toast(e.status===429 ? t('tooMany') : e.message==='mail' ? t('mailErr') : t('netErr')); }
    };
  });
}
function openCode(email, devCode){
  openSheet(`<h2>🔐 ${t('signIn')}</h2><div class="small muted">${t('codeSent')} <b class="ltr">${esc(email)}</b></div>
    <label>${t('code')}</label><input id="auCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" class="ltr" style="font-size:24px;letter-spacing:6px;text-align:center" value="${esc(devCode||'')}">
    <button class="btn block" id="auGo">${t('verify')}</button><button class="btn ghost block" id="auBack">${t('back')}</button>`, () => {
    $('#auBack').onclick = () => openSignIn(email);
    $('#auGo').onclick = async () => {
      try{
        const r = await api('/api/auth/verify', {email, code:$('#auCode').value, device:S.device});
        S.auth = {token:r.token, email}; persist(); await afterSignIn();
      }catch(e){
        const b = e.body||{};
        toast(b.error==='wrong code' ? t('wrongCode').replace('{n}', b.left) : b.error==='expired' ? t('expired') : t('netErr'));
      }
    };
  });
}
async function afterSignIn(){
  let me; try{ me = await api('/api/me'); }catch(e){ toast(t('netErr')); return; }
  S.auth.email = me.email; persist();
  if(me.consentVersion < me.policyVersion) return openConsent();
  if(await tryPendingJoin()) return;
  if(me.families.length){ const f = me.families.find(x=>x.id===S.family) || me.families[0]; return useFamily(f.id, f.role); }
  openFamilyStart();
}
function openConsent(){
  openSheet(`<h2>🛡️ ${t('consentTitle')}</h2><div class="small" style="line-height:1.7">${t('consentBody')}</div>
    <div class="small muted" style="margin-top:8px">${t('consentAi')}</div>
    <div style="margin-top:10px"><a href="privacy.html" target="_blank">${t('privacy')} ↗</a></div>
    <label style="display:flex;gap:10px;align-items:flex-start;color:var(--ink);font-size:15px;margin-top:14px">
      <input id="cnOk" type="checkbox" style="width:auto;margin-top:4px"> <span>${t('consentCheck')}</span></label>
    <button class="btn block" id="cnGo" disabled>${t('agree')}</button>`, () => {
    $('#cnOk').onchange = e => { $('#cnGo').disabled = !e.target.checked; };
    $('#cnGo').onclick = async () => {
      try{ await api('/api/consent', {version:POLICY_VERSION, agree:true}); await afterSignIn(); }catch(e){ toast(t('netErr')); }
    };
  });
}
function openFamilyStart(){
  openSheet(`<h2>👨‍👩‍👧 ${t('famTitle')}</h2>
    <label>${t('famName')}</label><input id="fmName" maxlength="40">
    <button class="btn block" id="fmNew">${t('famCreate')}</button>
    <div class="small muted" style="margin-top:14px">${t('famJoinHint')}</div>`, () => {
    $('#fmNew').onclick = async () => {
      try{ const r = await api('/api/family/create', {name:$('#fmName').value.trim()}); await useFamily(r.id, r.role, true); }
      catch(e){ toast(t('netErr')); }
    };
  });
}
// Switch this phone to a family. A new family receives everything already on the phone.
async function useFamily(id, role, isNew){
  const changedFamily = S.family !== id;
  S.family = id; S.role = role;
  if(changedFamily){
    S.cursor = 0;
    if(isNew) for(const k in S.records) S.dirty[k]=1;
    else for(const k of ['profile','timers']){ delete S.dirty[k]; if(S.records[k]) S.records[k].updatedAt = 0; } // the family's own first child wins
  }
  persist(); closeSheet();
  await sync(true); render(); refreshPush(); askWho();
}

// ---------- settings card ----------
const roleName = r => t(r==='owner'?'roleOwner':r==='viewer'?'roleViewer':'roleEditor');
function accountCardHtml(){
  if(!S.auth) return `<div class="small muted">${t('signInWhy')}</div><button class="btn block" id="acIn">${t('signIn')}</button>`;
  if(!S.family) return `<div class="small muted">${t('signedInAs')} <b class="ltr">${esc(S.auth.email)}</b></div>
    <button class="btn block" id="acResume">${t('famTitle')}</button><button class="btn ghost block" id="acOut">${t('signOut')}</button>`;
  return `<div><b>✅ ${t('syncOn')}</b> · <span class="small muted">${roleName(S.role)}</span></div>
    <div class="small muted" style="margin-top:6px">${t('signedInAs')} <b class="ltr">${esc(S.auth.email)}</b></div>
    <div class="small muted" style="margin-top:4px">${t('lastSync')}: ${S.lastSync?hm(S.lastSync):t('none')} · ${t('pilot')}</div>
    ${S.role==='viewer'?`<div class="small" style="margin-top:8px">${t('viewerNote')}</div>`:''}
    <div class="row" style="margin-top:12px"><button class="btn" id="syncNow">${t('syncNow')}</button><button class="btn ghost" id="acMembers">${t('members')}</button></div>
    <button class="list-btn" id="acExport" style="margin-top:10px">${t('exportCloud')}<span>⬇️</span></button>
    ${S.role==='owner'?`<button class="list-btn" id="acDelFam" style="color:#e45b5b">${t('deleteFam')}<span>🗑️</span></button>`
      :`<button class="list-btn" id="acLeave">${t('leaveFam')}<span>🚪</span></button>`}
    <button class="list-btn" id="acDelAcc" style="color:#e45b5b">${t('deleteAcc')}<span>⚠️</span></button>
    <button class="list-btn" id="acOut">${t('signOut')}<span>↩️</span></button>
    <a class="list-btn" href="privacy.html" target="_blank" style="color:var(--ink)">${t('privacy')}<span>↗</span></a>`;
}
function bindAccountCard(){
  const on = (id, fn) => { const el=$('#'+id); if(el) el.onclick = fn; };
  on('acIn', () => openSignIn());
  on('acResume', () => afterSignIn());
  on('syncNow', () => sync(true));
  on('acMembers', openMembers);
  on('acExport', exportCloud);
  on('acOut', async () => { if(!confirm(t('signOutQ'))) return; await dropPush(); api('/api/auth/logout', {}).catch(()=>{}); localSignOut(); });
  on('acLeave', async () => { if(!confirm(t('leaveQ'))) return;
    try{ await dropPush(); await api('/api/family/leave', {family:S.family}); S.family=null; S.role=null; S.cursor=0; persist(); render(); }catch(e){ toast(t('netErr')); } });
  on('acDelFam', () => confirmDelete(t('deleteFam'), async () => { await api('/api/family/delete', {family:S.family}); S.family=null; S.role=null; S.cursor=0; persist(); }));
  on('acDelAcc', () => confirmDelete(t('deleteAcc'), async () => { await dropPush(); await api('/api/account/delete', {}); localSignOut(); }));
}
async function confirmDelete(what, fn){
  const typed = prompt(t('deleteQ').replace('{x}', what));
  if((typed||'').trim() !== t('deleteWord')) return;
  try{ await fn(); toast(t('deleted')); render(); }catch(e){ toast(t('netErr')); }
}
async function dropPush(){
  try{ const sub = await currentSub(); if(sub){ await api('/api/push/unsubscribe', {family:S.family, endpoint:sub.endpoint}).catch(()=>{}); await sub.unsubscribe(); } }catch(e){}
  pushSub = null;
}
async function exportCloud(){
  try{
    const res = await fetch('/api/family/export?family='+encodeURIComponent(S.family), {headers:{authorization:'Bearer '+S.auth.token}});
    if(!res.ok) throw new Error(res.status);
    const a = document.createElement('a'); a.href = URL.createObjectURL(await res.blob()); a.download = 'baby-lana-family-'+dayKey(Date.now())+'.json'; a.click();
  }catch(e){ toast(t('netErr')); }
}

// ---------- members ----------
async function openMembers(){
  let r; try{ r = await api('/api/family/members', {family:S.family}); }catch(e){ return toast(t('netErr')); }
  const owner = r.role==='owner';
  openSheet(`<h2>👨‍👩‍👧 ${t('members')}</h2>
    <div class="card">${r.members.map(m=>`<div class="list-btn" style="gap:8px"><div><div class="ltr" style="text-align:start">${esc(m.email)}</div>
      <div class="small muted">${roleName(m.role)}${m.id===r.me?' · '+t('you'):''}</div></div>
      ${owner && m.role!=='owner' ? `<div style="display:flex;gap:6px"><button class="small" data-role="${m.id}" data-to="${m.role==='viewer'?'editor':'viewer'}">${t(m.role==='viewer'?'makeEditor':'makeViewer')}</button>
        <button class="small" style="color:#e45b5b" data-rm="${m.id}" data-email="${esc(m.email)}">${t('remove')}</button></div>`:''}</div>`).join('')}</div>
    ${owner?`<h2>${t('invite')}</h2><div class="row"><button class="btn" data-inv="editor">${t('inviteEditor')}</button><button class="btn ghost" data-inv="viewer">${t('inviteViewer')}</button></div><div id="invOut"></div>`:''}
    <button class="btn ghost block" id="mbClose">${t('back')}</button>`, () => {
    $('#mbClose').onclick = closeSheet;
    sheet.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{ if(!confirm(t('removeQ').replace('{e}', b.dataset.email))) return;
      try{ await api('/api/family/remove', {family:S.family, user:b.dataset.rm}); openMembers(); }catch(e){ toast(t('netErr')); } });
    sheet.querySelectorAll('[data-role]').forEach(b=>b.onclick=async()=>{
      try{ await api('/api/family/role', {family:S.family, user:b.dataset.role, role:b.dataset.to}); openMembers(); }catch(e){ toast(t('netErr')); } });
    sheet.querySelectorAll('[data-inv]').forEach(b=>b.onclick=async()=>{
      try{
        const v = await api('/api/family/invite', {family:S.family, role:b.dataset.inv});
        $('#invOut').innerHTML = `<div class="card" style="margin-top:12px"><div class="small muted">${t('inviteReady')}</div>
          <div class="ltr small" style="word-break:break-all;margin:8px 0;user-select:all">${esc(v.url)}</div>
          <div class="row">${navigator.share?`<button class="btn" id="invShare">${t('share')}</button>`:''}<button class="btn ghost" id="invCopy">${t('copy')}</button></div></div>`;
        const sh=$('#invShare'); if(sh) sh.onclick=()=>navigator.share({title:'Baby Lana', url:v.url}).catch(()=>{});
        $('#invCopy').onclick=()=>navigator.clipboard.writeText(v.url).then(()=>toast(t('copied')));
      }catch(e){ toast(t('netErr')); }
    });
  });
}
