/* Baby Lana — local-first baby tracker with optional family cloud sync */
'use strict';

// ---------- i18n ----------
const T = {
  ar: {
    home:'الرئيسية', assistant:'المساعد', timeline:'السجل', stats:'الإحصائيات', growth:'النمو', settings:'الإعدادات',
    breast:'رضاعة طبيعية', bottle:'رضّاعة', solids:'أكل صلب', sleep:'نوم', diaper:'حفاظ', pump:'شفط',
    med:'دواء', temp:'حرارة', note:'ملاحظة', growthEntry:'قياس نمو',
    left:'يسار', right:'يمين', start:'ابدأ', stop:'إيقاف', save:'حفظ', cancel:'إلغاء', del:'حذف', pause:'إيقاف مؤقت', resume:'استئناف',
    finish:'إنهاء وحفظ', discard:'تجاهل',
    lastFeed:'آخر رضعة', lastDiaper:'آخر حفاظ', sleeping:'نايمة', awake:'صاحية من',
    ago:'قبل', now:'الحين', none:'—', nextFeed:'الرضعة الجاية بعد', overdue:'متأخرة', feedNow:'وقت الرضعة',
    quick:'تسجيل سريع', active:'شغّال الحين', today:'اليوم', yesterday:'أمس',
    ml:'مل', kg:'كغ', cm:'سم', min:'د', h:'س', c:'°م',
    formula:'حليب صناعي', breastmilk:'حليب أم', kind:'النوع', amount:'الكمية',
    wet:'مبلل', dirty:'براز', mixed:'الاثنين', dry:'ناشف',
    weight:'الوزن', height:'الطول', head:'محيط الرأس',
    food:'الأكل', reaction:'ملاحظة / تحسس', name:'الاسم', dose:'الجرعة',
    time:'الوقت', endTime:'وقت الانتهاء', duration:'المدة (دقائق)', text:'النص',
    leftMl:'يسار (مل)', rightMl:'يمين (مل)',
    feeds:'رضعات', sleepHours:'ساعات نوم', diapers:'حفاظات', bottleMl:'مل رضّاعة',
    last7:'آخر ٧ أيام', todaySummary:'ملخص اليوم', noEntries:'ما فيه تسجيلات بعد. ابدأ من الرئيسية 👶🏻',
    baby:'البيبي', babyName:'اسم البيبي', birth:'تاريخ الميلاد', language:'اللغة',
    feedInterval:'الفترة بين الرضعات (ساعات)', showAll:'إظهار كل الأقسام مهما كان العمر',
    sync:'المزامنة العائلية', syncOff:'المزامنة مو مفعلة. فعّلها عشان تشوفون نفس البيانات على جوالين.',
    createFamily:'إنشاء رمز عائلة جديد', joinFamily:'الانضمام برمز موجود', familyCode:'رمز العائلة',
    syncOn:'المزامنة شغالة', lastSync:'آخر مزامنة', syncNow:'زامن الحين', leave:'إيقاف المزامنة على هذا الجوال',
    shareCode:'اكتب هذا الرمز في جوال الثاني (الإعدادات ← الانضمام برمز موجود).',
    enterCode:'اكتب رمز العائلة', syncErr:'تعذرت المزامنة، بنحاول مرة ثانية',
    backup:'نسخة احتياطية', exportData:'تصدير البيانات', importData:'استيراد البيانات', imported:'تم الاستيراد',
    install:'التثبيت على الآيفون', installSteps:'افتح الرابط في Safari ← زر المشاركة ⬆️ ← "إضافة إلى الشاشة الرئيسية".',
    saved:'تم الحفظ', deleted:'تم الحذف', confirmDel:'متأكد تبي تحذف؟',
    days:'يوم', weeks:'أسبوع', months:'شهر', years:'سنة', ageLbl:'العمر',
    sinceBirth:'من الولادة', total:'المجموع', sessions:'جلسات', avg:'المتوسط',
    edit:'تعديل', noGrowth:'سجّل أول قياس للوزن أو الطول.', addGrowth:'إضافة قياس',
    solidsLater:'قسم الأكل الصلب يظهر تلقائياً من عمر ٦ شهور.',
    notif:'الإشعارات', notifOn:'الإشعارات مفعّلة على هذا الجوال', notifEnable:'تفعيل الإشعارات', notifTest:'إرسال إشعار تجريبي', notifOff:'إيقاف الإشعارات',
    notifWhat:'بيوصلك: وقت الرضعة الجاية، لما أحد ثاني يسجل رضعة أو حفاظ، وتنبيهات الحرارة وقلة الحفاظات المبللة.',
    notifInstall:'لازم تفتح التطبيق من أيقونته على الشاشة الرئيسية (مو من Safari) عشان تقدر تفعل الإشعارات.',
    notifDenied:'الإشعارات مرفوضة. فعّلها من إعدادات الآيفون ← الإشعارات ← Baby Lana.', notifSent:'انرسل، بيوصلك خلال ثواني',
    notifUnsupported:'هذا الجهاز ما يدعم الإشعارات. يحتاج iOS 16.4 أو أحدث.',
    tempErr:'اكتب الحرارة بالدرجة المئوية، مثل 37.5',
    medGivenAt:'انعطت {t}',
    meds:'أدوية {name}', medNext:'الجرعة الجاية', giveNow:'أعطيتها الحين ✅', givenBy:'✅ أعطاها {w} {t}', medDueIn:'بعد {d}', medDueNow:'حان وقتها',
    medAdd:'➕ أضف دواء من وصفة الدكتور', medOnce:'جرعة مرة وحدة', medNew:'دواء جديد', medName:'اسم الدواء', medEvery:'كل كم ساعة', medDays:'كم يوم', medFirst:'أول جرعة',
    medDone:'🎉 خلص الكورس', medAll:'كل الجرعات', medStop:'إيقاف الدواء', medStopQ:'توقف هذا الدواء؟ الجرعات المسجلة تبقى في السجل.', medOf:'{a} من {b}', medInfo:'{d} · كل {e} ساعات · {k} أيام', back:'رجوع',
    fellAsleep:'متى نامت؟', wokeUp:'متى صحت؟', minsAgo:'قبل {m} د',
    feedMode:'طريقة حساب الفترة', fmAuto:'حسب العمر', fmLearn:'من رضعاتها', fmManual:'يدوي',
    fmAutoD:'تتغير تلقائياً مع عمرها: {h} ساعة الحين.', fmLearnD:'متوسط الفترة بين رضعاتها في آخر ٣ أيام: {h} ساعة الحين.', fmLearnFew:'ما فيه رضعات كفاية للحساب، نستخدم حسب العمر مؤقتاً: {h} ساعة.', fmManualD:'الفترة اللي تحددها:',
    nextNap:'النومة الجاية', napWindow:'فترة الصحيان المناسبة لعمرها {a}', napNow:'وقت النوم', napBetween:'بين {a} و {b}',
    measures:'القياسات', milestones:'المراحل', expectTitle:'وش تتوقع هالشهر', msNow:'الحين', msDone:'تحققت', msNext:'الجاية', msTypical:'عادة من {a} إلى {b} شهور',
    pctl:'أعلى من {p}% من البنات بعمرها', whoNote:'الخطوط: معدلات منظمة الصحة العالمية للبنات (٣٪، ٥٠٪، ٩٧٪).', msDateQ:'متى صارت؟',
    whoTitle:'مين يستخدم هذا الجوال؟', whoSub:'يظهر اسمك جنب كل شي تسجله، وفي الإشعارات اللي توصل للطرف الثاني.', dad:'بابا', mom:'ماما', otherWho:'اسم ثاني', whoPrompt:'اكتب الاسم (مثلاً: جدة، مربية)',
    clearChat:'مسح المحادثة', clearChatQ:'تبي تمسح المحادثة؟ أسئلة الطبيب المحفوظة بتبقى.',
    ask:'اسأل عن {name}', askSub:'مساعد ذكي يجاوب من سجلها', askPh:'اكتب سؤالك...', send:'إرسال',
    aiDisclaimer:'⚠️ هذا مساعد ذكي للمعلومات العامة وليس نصيحة طبية. في أي قلق أو طوارئ تواصل مع الطبيب مباشرة.',
    aiNeedsSync:'المساعد يحتاج المزامنة العائلية. فعّلها من الإعدادات أولاً.', aiNoKey:'المساعد مو مفعّل بعد: لازم تضيف مفتاح Gemini في Cloudflare.',
    aiErr:'صار خطأ، جرّب مرة ثانية بعد شوي.', thinking:'يفكر...',
    morning:'ملخص الصباح', morningWait:'يجهز ملخص أمس...', refresh:'تحديث',
    saveForDoc:'📌 احفظ للطبيب', savedForDoc:'انحفظ في أسئلة الطبيب', docQs:'أسئلة الطبيب', docQsEmpty:'ما فيه أسئلة محفوظة.', addQ:'أضف سؤال', done:'تم',
    alerts:'يستاهل تنتبه', 
    alFeverUrgent:'حرارة {c}° وعمرها أقل من ٣ شهور. تواصل مع الطبيب أو الطوارئ الحين.',
    alFever:'حرارة {c}° في آخر ٢٤ ساعة. راقبها، وإذا استمرت أو معها أعراض ثانية كلّم الطبيب.',
    alWet:'سجلت {n} حفاظات مبللة بس في آخر ٢٤ ساعة. المعتاد ٦ أو أكثر بعد أول أسبوع، تأكد إنها ترضع كفاية.',
    alNoFeed:'آخر رضعة قبل {h}. المواليد يحتاجون رضعة كل ٢-٣ ساعات.',
    sugg1:'هل رضاعتها كافية؟', sugg2:'كيف نومها هالأسبوع؟', sugg3:'وش أتوقع في عمرها الحين؟',
    tummy:'وقت البطن', tummyGoal:'هدف اليوم', tummyDone:'خلصت اليوم', tummySession:'الجلسة المقترحة', tummyReached:'خلصت الجلسة المقترحة 👏', tip:'نصيحة', soundNote:'بيطلع صوت تنبيه لما تخلص الجلسة المقترحة. خلّ الجوال مو على الصامت.',
  },
  en: {
    home:'Home', assistant:'Assistant', timeline:'Log', stats:'Stats', growth:'Growth', settings:'Settings',
    breast:'Breastfeed', bottle:'Bottle', solids:'Solids', sleep:'Sleep', diaper:'Diaper', pump:'Pump',
    med:'Medicine', temp:'Temp', note:'Note', growthEntry:'Growth',
    left:'Left', right:'Right', start:'Start', stop:'Stop', save:'Save', cancel:'Cancel', del:'Delete', pause:'Pause', resume:'Resume',
    finish:'Finish & save', discard:'Discard',
    lastFeed:'Last feed', lastDiaper:'Last diaper', sleeping:'Sleeping', awake:'Awake for',
    ago:'ago', now:'now', none:'—', nextFeed:'Next feed in', overdue:'Overdue', feedNow:'Feeding time',
    quick:'Quick log', active:'Running now', today:'Today', yesterday:'Yesterday',
    ml:'ml', kg:'kg', cm:'cm', min:'m', h:'h', c:'°C',
    formula:'Formula', breastmilk:'Breast milk', kind:'Type', amount:'Amount',
    wet:'Wet', dirty:'Dirty', mixed:'Both', dry:'Dry',
    weight:'Weight', height:'Height', head:'Head',
    food:'Food', reaction:'Notes / reaction', name:'Name', dose:'Dose',
    time:'Time', endTime:'End time', duration:'Duration (min)', text:'Text',
    leftMl:'Left (ml)', rightMl:'Right (ml)',
    feeds:'Feeds', sleepHours:'Sleep hours', diapers:'Diapers', bottleMl:'Bottle ml',
    last7:'Last 7 days', todaySummary:'Today', noEntries:'Nothing logged yet. Start from Home 👶🏻',
    baby:'Baby', babyName:"Baby's name", birth:'Birth date', language:'Language',
    feedInterval:'Hours between feeds', showAll:'Show all sections regardless of age',
    sync:'Family sync', syncOff:'Sync is off. Turn it on to share the same data on two phones.',
    createFamily:'Create new family code', joinFamily:'Join with existing code', familyCode:'Family code',
    syncOn:'Sync is on', lastSync:'Last sync', syncNow:'Sync now', leave:'Stop syncing on this phone',
    shareCode:'Enter this code on the other phone (Settings → Join with existing code).',
    enterCode:'Enter family code', syncErr:'Sync failed, will retry',
    backup:'Backup', exportData:'Export data', importData:'Import data', imported:'Imported',
    install:'Install on iPhone', installSteps:'Open the link in Safari → Share ⬆️ → "Add to Home Screen".',
    saved:'Saved', deleted:'Deleted', confirmDel:'Delete this entry?',
    days:'days', weeks:'weeks', months:'months', years:'years', ageLbl:'Age',
    sinceBirth:'since birth', total:'Total', sessions:'sessions', avg:'Average',
    edit:'Edit', noGrowth:'Add the first weight or height measurement.', addGrowth:'Add measurement',
    solidsLater:'Solids appear automatically from 6 months.',
    notif:'Notifications', notifOn:'Notifications are on for this phone', notifEnable:'Enable notifications', notifTest:'Send test notification', notifOff:'Turn off notifications',
    notifWhat:'You will get: next feed time, when someone else logs a feed or diaper, and alerts for fever and few wet diapers.',
    notifInstall:'Open the app from its Home Screen icon (not Safari) to enable notifications.',
    notifDenied:'Notifications are blocked. Enable them in iPhone Settings → Notifications → Baby Lana.', notifSent:'Sent, should arrive in seconds',
    notifUnsupported:'This device does not support notifications. Needs iOS 16.4 or later.',
    tempErr:'Enter the temperature in °C, e.g. 37.5',
    medGivenAt:'Given {t}',
    meds:"{name}'s medicines", medNext:'Next dose', giveNow:'Given now ✅', givenBy:'✅ Given by {w} {t}', medDueIn:'in {d}', medDueNow:'due now',
    medAdd:"➕ Add a doctor's prescription", medOnce:'One-off dose', medNew:'New medicine', medName:'Medicine name', medEvery:'Every how many hours', medDays:'How many days', medFirst:'First dose',
    medDone:'🎉 Course finished', medAll:'All doses', medStop:'Stop medicine', medStopQ:'Stop this medicine? Logged doses stay in the log.', medOf:'{a} of {b}', medInfo:'{d} · every {e} h · {k} days', back:'Back',
    fellAsleep:'When did she fall asleep?', wokeUp:'When did she wake up?', minsAgo:'{m} min ago',
    feedMode:'How the interval is set', fmAuto:'By age', fmLearn:'From her feeds', fmManual:'Manual',
    fmAutoD:'Changes automatically with her age: {h} h now.', fmLearnD:'Average gap between her feeds over the last 3 days: {h} h now.', fmLearnFew:'Not enough feeds yet, using age-based for now: {h} h.', fmManualD:'Your interval:',
    nextNap:'Next nap', napWindow:'Wake window for her age {a}', napNow:'Nap time', napBetween:'between {a} and {b}',
    measures:'Measurements', milestones:'Milestones', expectTitle:'What to expect this month', msNow:'Now', msDone:'Done', msNext:'Coming up', msTypical:'usually {a}–{b} months',
    pctl:'Above {p}% of girls her age', whoNote:'Lines: WHO standards for girls (3%, 50%, 97%).', msDateQ:'When did it happen?',
    whoTitle:'Who uses this phone?', whoSub:'Your name shows next to everything you log, and in notifications to the other phone.', dad:'Dad', mom:'Mom', otherWho:'Other name', whoPrompt:'Enter a name (e.g. Grandma, Nanny)',
    clearChat:'Clear chat', clearChatQ:'Clear the chat? Saved doctor questions are kept.',
    ask:'Ask about {name}', askSub:'Smart assistant that reads her log', askPh:'Type your question...', send:'Send',
    aiDisclaimer:'⚠️ This assistant gives general information, not medical advice. For any concern or emergency, contact your doctor directly.',
    aiNeedsSync:'The assistant needs family sync. Turn it on in Settings first.', aiNoKey:'Assistant not set up yet: add a Gemini key in Cloudflare.',
    aiErr:'Something went wrong, try again shortly.', thinking:'Thinking...',
    morning:'Morning summary', morningWait:"Preparing yesterday's summary...", refresh:'Refresh',
    saveForDoc:'📌 Save for doctor', savedForDoc:'Saved to doctor questions', docQs:'Doctor questions', docQsEmpty:'No saved questions.', addQ:'Add question', done:'Done',
    alerts:'Worth a look',
    alFeverUrgent:'Temperature {c}° and she is under 3 months. Contact your doctor or ER now.',
    alFever:'Temperature {c}° in the last 24h. Keep watching; call the doctor if it persists or with other symptoms.',
    alWet:'Only {n} wet diapers logged in the last 24h. 6+ is typical after the first week; check she is feeding enough.',
    alNoFeed:'Last feed was {h} ago. Newborns usually feed every 2–3 hours.',
    sugg1:'Is she feeding enough?', sugg2:'How is her sleep this week?', sugg3:'What should I expect at her age?',
    tummy:'Tummy time', tummyGoal:"Today's goal", tummyDone:'Done today', tummySession:'Suggested session', tummyReached:'Suggested session done 👏', tip:'Tip', soundNote:'A chime plays when the suggested session ends. Keep the phone off silent.',
  }
};

const TYPES = {
  breast:{ic:'🤱🏻', col:'--feed', feed:true},
  bottle:{ic:'🍼', col:'--feed', feed:true},
  solids:{ic:'🥣', col:'--feed', feed:true, minMonths:6},
  sleep:{ic:'😴', col:'--sleep'},
  diaper:{ic:'🧷', col:'--diaper'},
  pump:{ic:'🫙', col:'--pump'},
  tummy:{ic:'🐢', col:'--diaper', maxMonths:9},
  growth:{ic:'📏', col:'--growth'},
  med:{ic:'💊', col:'--med'},
  temp:{ic:'🌡️', col:'--temp'},
  note:{ic:'📝', col:'--note'},
};

// ---------- state ----------
const LS = 'babylana.v1';
const DEF = {
  settings:{lang:'ar', showAll:false},
  family:null, role:null, auth:null, pendingJoin:null, cursor:0, lastSync:0, dirty:{}, cur:'profile',
  records:{
    profile:{id:'profile', kind:'profile', name:'', birth:'', sex:'', feedInterval:2.5, created:0, updatedAt:0},
    timers:{id:'timers', kind:'timers', breast:null, sleep:null, pump:null, tummy:null, updatedAt:0},
  }
};
let S = load();
if(!S.device){ S.device = Date.now().toString(36)+Math.random().toString(36).slice(2,8); }
function load(){
  try{ const s = JSON.parse(localStorage.getItem(LS)); if(s && s.records) return Object.assign(structuredClone(DEF), s); }catch(e){}
  return structuredClone(DEF);
}
function persist(){ localStorage.setItem(LS, JSON.stringify(S)); }
const L = () => T[S.settings.lang];
const isBoy = () => profile()?.sex==='m';
const t = k => { const lg=S.settings.lang;
  const v = (isBoy() ? T_M[lg][k] : undefined) ?? L()[k] ?? T_ACC[lg]?.[k] ?? T_KIDS[lg]?.[k] ?? k;
  return typeof v==='string' && v.includes('{name}') ? v.replace('{name}', profile()?.name || L().baby) : v; };
// ---------- children: each child is a 'profile' record; the first keeps id 'profile' ----------
const CHILD_KINDS = ['entry','medcourse','dq','ms','summary'];
const children = () => Object.values(S.records).filter(r => r.kind==='profile' && !r.deleted).sort((a,b)=>(a.id==='profile'?-1:b.id==='profile'?1:(a.created||0)-(b.created||0)));
const profile = () => (S.records[S.cur] && !S.records[S.cur].deleted) ? S.records[S.cur] : S.records.profile;
const ck = id => S.cur==='profile' ? id : id+'@'+S.cur; // per-child id for one-per-child records
const timersId = () => S.cur==='profile' ? 'timers' : 'timers@'+S.cur;
const timers = () => S.records[timersId()] || {id:timersId(), kind:'timers', breast:null, sleep:null, pump:null, tummy:null, updatedAt:0};
const mine = r => (r.child||'profile')===S.cur;
const entries = () => Object.values(S.records).filter(r => r.kind==='entry' && !r.deleted && mine(r)).sort((a,b)=>b.t-a.t);
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,8);

function put(rec){
  if(S.role==='viewer'){ toast(t('viewerNote')); return; }
  if(rec.kind==='entry' && !rec.by && S.settings.who) rec.by = S.settings.who;
  if(CHILD_KINDS.includes(rec.kind) && !rec.child && S.cur!=='profile') rec.child = S.cur;
  rec.updatedAt = Date.now();
  S.records[rec.id] = rec; S.dirty[rec.id] = 1; persist(); scheduleSync();
}

// ---------- formatting ----------
const loc = () => S.settings.lang==='ar' ? 'ar-SA-u-nu-latn-ca-gregory' : 'en-GB';
const pad = n => String(n).padStart(2,'0');
function clock(ms){ const s=Math.max(0,Math.floor(ms/1000)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; return (h?h+':'+pad(m):m)+':'+pad(x); }
function dur(ms){ const m=Math.round(ms/60000); if(m<60) return m+' '+t('min'); const h=Math.floor(m/60); return h+t('h')+' '+(m%60)+t('min'); }
function hm(ts){ return new Date(ts).toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit'}); }
function ago(ts){ const d=Date.now()-ts; if(d<60000) return t('now'); return S.settings.lang==='ar' ? t('ago')+' '+dur(d) : dur(d)+' '+t('ago'); }
function dayKey(ts){ const d=new Date(ts); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
function dayLabel(key){
  const today=dayKey(Date.now()), y=dayKey(Date.now()-864e5);
  if(key===today) return t('today'); if(key===y) return t('yesterday');
  const [a,b,c]=key.split('-').map(Number);
  return new Date(a,b-1,c).toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long'});
}
function toLocalInput(ts){ const d=new Date(ts); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes()); }
function fromLocalInput(v){ return v ? new Date(v).getTime() : Date.now(); }
const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function ageParts(){
  const b = profile().birth; if(!b) return null;
  const [y,m,d] = b.split('-').map(Number); const bd = new Date(y,m-1,d); const now = new Date();
  const days = Math.floor((now - bd)/864e5);
  let months = (now.getFullYear()-y)*12 + (now.getMonth()-(m-1)); if(now.getDate()<d) months--;
  return {days, months:Math.max(0,months)};
}
function ageText(){
  const a = ageParts(); if(!a) return '';
  if(a.days<0) return '';
  if(a.days<14) return a.days+' '+t('days');
  if(a.months<2){ const w=Math.floor(a.days/7), r=a.days%7; return w+' '+t('weeks')+(r?' '+r+' '+t('days'):''); }
  if(a.months<24) return a.months+' '+t('months');
  return Math.floor(a.months/12)+' '+t('years')+(a.months%12?' '+(a.months%12)+' '+t('months'):'');
}
function typeVisible(type){
  const {minMonths:mm, maxMonths:mx} = TYPES[type]; if((!mm && !mx) || S.settings.showAll) return true;
  const a = ageParts(); if(!a) return true;
  return (!mm || a.months >= mm) && (!mx || a.months < mx);
}

function summary(e){
  const d = e.data||{};
  switch(e.type){
    case 'breast': { const p=[]; if(d.L) p.push(t('left')+' '+dur(d.L*1000)); if(d.R) p.push(t('right')+' '+dur(d.R*1000)); return p.join(' · '); }
    case 'bottle': return (d.ml||0)+' '+t('ml')+' · '+t(d.kind||'formula');
    case 'solids': return [d.food, d.amount, d.reaction].filter(Boolean).join(' · ');
    case 'sleep': return e.end ? dur(e.end-e.t) : '';
    case 'diaper': return t(d.kind||'wet');
    case 'pump': { const tot=(+d.L||0)+(+d.R||0); return tot+' '+t('ml')+(d.min?' · '+d.min+' '+t('min'):''); }
    case 'growth': return [d.w&&d.w+' '+t('kg'), d.h&&d.h+' '+t('cm'), d.hc&&t('head')+' '+d.hc+' '+t('cm')].filter(Boolean).join(' · ');
    case 'med': return [d.name, d.dose].filter(Boolean).join(' · ');
    case 'temp': return (d.c||'')+' '+t('c');
    case 'note': return d.text||'';
    case 'tummy': return e.end ? dur(e.end-e.t) : '';
  }
  return '';
}
const typeName = ty => ty==='growth' ? t('growthEntry') : t(ty);
const bub = ty => `<div class="bub" style="background:color-mix(in srgb,var(${TYPES[ty].col}) 22%,transparent)">${TYPES[ty].ic}</div>`;

// ---------- views ----------
let tab = 'home';
const $ = s => document.querySelector(s);
const view = $('#view');

function render(){
  document.documentElement.lang = S.settings.lang;
  document.documentElement.dir = S.settings.lang==='ar' ? 'rtl' : 'ltr';
  $('#langBtn').textContent = S.settings.lang==='ar' ? 'EN' : 'ع';
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab===tab));
  $('#babyName').textContent = (profile().name || t('baby')) + (children().length>1 ? ' ▾' : '');
  $('#babyAge').textContent = ageText();
  document.querySelector('.avatar').textContent = profile().sex==='m' ? '👦🏻' : profile().sex==='f' ? '👧🏻' : '👶🏻';
  ({home:renderHome, timeline:renderTimeline, ask:renderAsk, growth:renderGrowth, settings:renderSettings})[tab]();
}

function lastOf(pred){ return entries().find(pred); }

function renderHome(){
  const tm = timers();
  const lastFeed = lastOf(e => TYPES[e.type]?.feed);
  const lastDiaper = lastOf(e => e.type==='diaper');
  const lastSleep = lastOf(e => e.type==='sleep');

  syncEffInterval();
  const fi = feedInterval().h;
  const nfLeft = (lastFeed && fi) ? lastFeed.t + fi*3600e3 - Date.now() : null;
  const ww = wakeWindow();
  const napA = (!tm.sleep && lastSleep?.end && Date.now()-lastSleep.end < 6*3600e3) ? lastSleep.end + ww[0]*60000 : null;

  // active timers
  let act = '';
  if(tm.breast){ const b=breastTotals(); act += timerRow('breast', `${t('left')} ${clock(b.L)} · ${t('right')} ${clock(b.R)}`, clock(b.L+b.R), 'breast'); }
  if(tm.sleep) act += timerRow('sleep', hm(tm.sleep.start), clock(Date.now()-tm.sleep.start), 'sleep');
  if(tm.tummy) act += timerRow('tummy', hm(tm.tummy.start), clock(Date.now()-tm.tummy.start), 'tummy');
  if(tm.pump) act += timerRow('pump', hm(tm.pump.start), clock(Date.now()-tm.pump.start), 'pump');

  const quick = ['breast','bottle','solids','sleep','diaper','tummy','pump','med','temp','note','growth'].filter(typeVisible);
  // hero values
  const feedLine = lastFeed ? (nfLeft==null ? '' : (nfLeft>0 ? `${t('nextFeed')} ${dur(nfLeft)}` : `${t('feedNow')} · ${t('overdue')} ${dur(-nfLeft)}`)) : '';
  let napV, napK, napS='';
  if(tm.sleep){ napV = `<span data-live="sleep">${clock(Date.now()-tm.sleep.start)}</span>`; napK = t('sleeping'); }
  else if(napA){ napV = Date.now()>=napA ? t('napNow') : hm(napA); napK = t('nextNap'); napS = `${t('awake')} ${lastSleep?.end?dur(Date.now()-lastSleep.end):''}`; }
  else { napV = lastSleep?.end ? dur(Date.now()-lastSleep.end) : t('none'); napK = t('awake'); }
  const today = entries().filter(e=>dayKey(e.t)===dayKey(Date.now()));
  view.innerHTML = `
    <div class="hero">
      <div class="hero-cell"><div class="hi">🍼</div><div class="hk">${t('lastFeed')}</div><div class="hv">${lastFeed?ago(lastFeed.t):t('none')}</div><div class="hs" data-live="nextfeed">${feedLine}</div></div>
      <div class="hero-cell"><div class="hi">😴</div><div class="hk">${napK}</div><div class="hv">${napV}</div><div class="hs">${napS}</div></div>
      <div class="hero-cell"><div class="hi">🧷</div><div class="hk">${t('lastDiaper')}</div><div class="hv">${lastDiaper?ago(lastDiaper.t):t('none')}</div><div class="hs">${lastDiaper?t(lastDiaper.data.kind||'wet'):''}</div></div>
    </div>
    ${alertsCard()}
    ${medNextCard()}
    ${act?`<h2>${t('active')}</h2><div class="card">${act}</div>`:''}
    <h2>${t('quick')}</h2>
    <div class="actions big">${quick.map(ty=>`<button class="act" data-new="${ty}">${bub(ty)}<span>${typeName(ty)}</span></button>`).join('')}</div>
    ${morningCard()}
    <h2>${t('today')}</h2>
    ${today.length ? `<div class="card tl">${today.map(e=>`<button class="tl-row" data-edit="${e.id}" style="--c:var(${TYPES[e.type].col})">
        <div class="tl-time">${hm(e.t)}</div><div class="tl-dot"></div>
        <div class="tl-body"><b>${TYPES[e.type].ic} ${typeName(e.type)}</b><span>${esc(summary(e))}${e.by?` · ${esc(whoName(e.by))}`:''}</span></div></button>`).join('')}</div>`
      : `<div class="card small muted" style="text-align:center">${t('noEntries')}</div>`}
  `;
}
function timerRow(ty, det, clk, open){
  return `<div class="timer">${bub(ty)}<div class="grow"><div class="ttl" style="font-weight:600">${typeName(ty)}</div><div class="small muted ltr">${det}</div></div>
    <div class="clock" data-live="${ty}">${clk}</div><button class="btn ghost" data-open="${open}">›</button></div>`;
}
function todayCard(){
  const k = dayKey(Date.now()); const s = daySum(k);
  return `<div class="stat-grid">
    <div class="card stat"><div class="n">${s.feeds}</div><div class="k">${t('feeds')}</div></div>
    <div class="card stat"><div class="n">${(s.sleep/3600e3).toFixed(1)}</div><div class="k">${t('sleepHours')}</div></div>
    <div class="card stat"><div class="n">${s.diapers}</div><div class="k">${t('diapers')}</div></div>
    <div class="card stat"><div class="n">${s.ml}</div><div class="k">${t('bottleMl')}</div></div>
  </div>`;
}
function daySum(key){
  const [a,b,c]=key.split('-').map(Number); const s0=new Date(a,b-1,c).getTime(), s1=s0+864e5;
  const r={feeds:0,sleep:0,diapers:0,ml:0,breastMin:0};
  const iv=[];
  for(const e of entries()){
    if(e.type==='sleep'){ const st=Math.max(e.t,s0), en=Math.min(e.end||e.t,s1); if(en>st) iv.push([st,en]); continue; }
    if(e.t<s0||e.t>=s1) continue;
    if(TYPES[e.type]?.feed) r.feeds++;
    if(e.type==='diaper') r.diapers++;
    if(e.type==='bottle') r.ml += +e.data.ml||0;
    if(e.type==='breast') r.breastMin += ((e.data.L||0)+(e.data.R||0))/60;
  }
  const tm=timers(); if(tm.sleep){ const st=Math.max(tm.sleep.start,s0), en=Math.min(Date.now(),s1); if(en>st) iv.push([st,en]); }
  // merge overlapping sleep intervals so nothing is counted twice
  iv.sort((a,b)=>a[0]-b[0]); let ce=-Infinity;
  for(const [a,b] of iv){ const st=Math.max(a,ce); if(b>st) r.sleep+=b-st; ce=Math.max(ce,b); }
  return r;
}

let logTab='log';
function renderTimeline(){
  const seg = `<div class="seg" style="margin:8px 0 6px">${['timeline','stats'].map(k=>`<button data-lt="${k==='timeline'?'log':'stats'}" class="${(logTab==='log')===(k==='timeline')?'on':''}">${t(k)}</button>`).join('')}</div>`;
  if(logTab==='stats'){ renderStats(); view.innerHTML = seg + view.innerHTML; return; }
  const list = entries();
  if(!list.length){ view.innerHTML = seg+`<div class="empty">${t('noEntries')}</div>`; return; }
  const groups = {};
  for(const e of list.slice(0,400)) (groups[dayKey(e.t)] ||= []).push(e);
  view.innerHTML = seg + Object.entries(groups).map(([k,arr]) => `
    <div class="day"><h3>${dayLabel(k)}</h3><div class="card" style="padding:4px 12px">
      ${arr.map(e=>`<button class="item" style="width:100%;text-align:start" data-edit="${e.id}">${bub(e.type)}
        <div class="grow"><div class="ttl">${typeName(e.type)}</div><div class="det">${esc(summary(e))}</div></div>
        <div class="tm" style="text-align:end">${hm(e.t)}${e.by?`<div class="small" style="direction:auto">${esc(whoName(e.by))}</div>`:''}</div></button>`).join('')}
    </div></div>`).join('');
}

function renderStats(){
  const days=[]; for(let i=6;i>=0;i--) days.push(dayKey(Date.now()-i*864e5));
  const sums = days.map(daySum);
  const lbl = days.map(k=>{ const [a,b,c]=k.split('-').map(Number); return new Date(a,b-1,c).toLocaleDateString(loc(),{weekday:'short'}); });
  const avg = (arr)=> (arr.reduce((x,y)=>x+y,0)/arr.length);
  const card = (title, vals, col, fmt=v=>v) => `<div class="card" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:baseline"><b>${title}</b><span class="small muted">${t('avg')}: ${fmt(+avg(vals).toFixed(1))}</span></div>
      ${bars(vals, lbl, col, fmt)}</div>`;
  view.innerHTML = `<h2>${t('todaySummary')}</h2>${todayCard()}<h2>${t('last7')}</h2>
    ${card(t('feeds'), sums.map(s=>s.feeds), 'var(--feed)')}
    ${card(t('sleepHours'), sums.map(s=>+(s.sleep/3600e3).toFixed(1)), 'var(--sleep)')}
    ${card(t('diapers'), sums.map(s=>s.diapers), 'var(--diaper)')}
    ${card(t('bottleMl'), sums.map(s=>s.ml), 'var(--pump)')}`;
}
function bars(vals, labels, col, fmt){
  const W=320,H=130,pb=18,pt=14, max=Math.max(1,...vals), bw=W/vals.length;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${vals.map((v,i)=>{
    const h=(H-pb-pt)*v/max, x=i*bw+bw*.2, y=H-pb-h;
    return `<rect x="${x}" y="${y}" width="${bw*.6}" height="${Math.max(h,1)}" rx="5" fill="${col}" opacity="${i===vals.length-1?1:.6}"/>
      ${v?`<text x="${x+bw*.3}" y="${y-3}" text-anchor="middle">${fmt(v)}</text>`:''}
      <text x="${x+bw*.3}" y="${H-4}" text-anchor="middle">${esc(labels[i])}</text>`;}).join('')}</svg>`;
}

let growthTab = 'measures';
function renderGrowth(){
  const seg = `<div class="seg" style="margin:8px 0 14px">${['measures','milestones'].map(k=>`<button data-gt="${k}" class="${growthTab===k?'on':''}">${t(k)}</button>`).join('')}</div>`;
  if(growthTab==='milestones') return renderMilestones(seg);
  const g = entries().filter(e=>e.type==='growth').reverse();
  const line = (key, col, unit) => {
    const pts = g.filter(e=>+e.data[key]).map(e=>({x:e.t,y:+e.data[key]}));
    if(!pts.length) return '';
    const last = pts[pts.length-1];
    const pc = percentile(key, ageDaysAt(last.x), last.y);
    return `<div class="card" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between"><b>${t(key==='w'?'weight':key==='h'?'height':'head')}</b>
      <b style="color:${col}">${last.y} ${unit}</b></div>
      ${pc!=null?`<div class="small muted">${t('pctl').replace('{p}', pc)}</div>`:''}${lineChart(pts,col,key)}</div>`;
  };
  const charts = line('w','var(--growth)',t('kg')) + line('h','var(--diaper)',t('cm')) + line('hc','var(--note)',t('cm'));
  view.innerHTML = seg + `<button class="btn block" data-new="growth" style="margin-bottom:6px">＋ ${t('addGrowth')}</button>
    ${charts ? charts+`<div class="small muted" style="margin:-4px 4px 12px">${t('whoNote')}</div>` : `<div class="empty">${t('noGrowth')}</div>`}
    ${g.length?`<div class="card" style="padding:4px 12px">${g.slice().reverse().map(e=>`<button class="item" style="width:100%;text-align:start" data-edit="${e.id}">${bub('growth')}
      <div class="grow"><div class="ttl">${new Date(e.t).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'})}</div><div class="det">${esc(summary(e))}</div></div></button>`).join('')}</div>`:''}`;
}
function lineChart(pts,col,key){
  const W=320,H=140,p=24; const xs=pts.map(p=>p.x), ys=pts.map(p=>p.y);
  let x0=Math.min(...xs), x1=Math.max(...xs); if(x0===x1){x0-=7*864e5;x1+=7*864e5;}
  const bands = [];
  if(key && profile().birth){
    for(const z of [-1.881, 0, 1.881]){ const line=[]; for(let i=0;i<=20;i++){ const x=x0+(x1-x0)*i/20; const v=whoValue(key, ageDaysAt(x), z); if(v!=null) line.push({x,y:v}); } if(line.length) bands.push(line); }
  }
  const allY = ys.concat(...bands.map(b=>b.map(q=>q.y)));
  let y0=Math.min(...allY), y1=Math.max(...allY); const pad=(y1-y0)*.15||y0*.05||1; y0-=pad; y1+=pad;
  const X=x=>p+(W-2*p)*(x-x0)/(x1-x0), Y=y=>H-p-(H-2*p)*(y-y0)/(y1-y0);
  const d=pts.map((q,i)=>(i?'L':'M')+X(q.x).toFixed(1)+' '+Y(q.y).toFixed(1)).join(' ');
  const fmtD = x=>new Date(x).toLocaleDateString(loc(),{day:'numeric',month:'short'});
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">
    <line x1="${p}" y1="${H-p}" x2="${W-p}" y2="${H-p}" stroke="var(--line)"/>
    ${bands.map((b,i)=>`<path d="${b.map((q,j)=>(j?'L':'M')+X(q.x).toFixed(1)+' '+Y(q.y).toFixed(1)).join(' ')}" fill="none" stroke="var(--muted)" stroke-width="${i===1?1.2:0.8}" stroke-dasharray="${i===1?'0':'4 3'}" opacity=".55"/>`).join('')}
    <path d="${d}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>
    ${pts.map(q=>`<circle cx="${X(q.x)}" cy="${Y(q.y)}" r="4" fill="${col}"/>`).join('')}
    <text x="${p}" y="${H-6}">${fmtD(x0)}</text><text x="${W-p}" y="${H-6}" text-anchor="end">${fmtD(x1)}</text>
    <text x="2" y="${Y(y1)+10}">${y1.toFixed(1)}</text><text x="2" y="${Y(y0)}">${y0.toFixed(1)}</text></svg>`;
}

function renderSettings(){
  const p = profile();
  view.innerHTML = `
    <h2>👤 ${t('whoTitle')}</h2>
    <div class="card"><div class="small muted">${t('whoSub')}</div>
      <div class="seg" style="margin-top:10px">${['dad','mom'].map(k=>`<button data-who="${k}" class="${S.settings.who===k?'on':''}">${t(k)}</button>`).join('')}
      <button data-who="other" class="${S.settings.who&&!['dad','mom'].includes(S.settings.who)?'on':''}">${S.settings.who&&!['dad','mom'].includes(S.settings.who)?esc(S.settings.who):t('otherWho')}</button></div></div>
    <h2>${t('baby')}</h2>
    <div class="card">
      <label>${t('babyName')}</label><input id="sName" value="${esc(p.name)}">
      <label>${t('birth')}</label><input id="sBirth" type="date" value="${esc(p.birth)}">
      <label>${t('sex')}</label><div class="seg">${['f','m'].map(x=>`<button data-sex="${x}" class="${p.sex===x?'on':''}">${t(x==='f'?'girl':'boy')}</button>`).join('')}</div>
      <label>${t('feedInterval')}</label>
      <div class="seg">${['auto','learn','manual'].map(m=>`<button data-fm="${m}" class="${feedInterval().mode===m?'on':''}">${t('fm'+m[0].toUpperCase()+m.slice(1))}</button>`).join('')}</div>
      <div class="small muted" style="margin-top:8px">${fmDesc()}</div>
      <input id="sInt" type="number" step="0.25" min="0" inputmode="decimal" value="${p.feedInterval??''}" style="margin-top:8px;${feedInterval().mode==='manual'?'':'display:none'}">
      <label style="display:flex;gap:10px;align-items:center;color:var(--ink);font-size:15px;margin-top:14px">
        <input id="sAll" type="checkbox" style="width:auto" ${S.settings.showAll?'checked':''}> ${t('showAll')}</label>
      ${!typeVisible('solids')?`<div class="small muted" style="margin-top:6px">${t('solidsLater')}</div>`:''}
      <button class="list-btn" id="kidsBtn" style="margin-top:10px">${t('children')} (${children().length})<span>👶🏻</span></button>
      ${S.cur!=='profile'?`<button class="list-btn" id="delChild" style="color:#e45b5b">${t('delChild')}<span>🗑️</span></button>`:''}
    </div>
    <h2>${t('language')}</h2>
    <div class="seg"><button data-lang="ar" class="${S.settings.lang==='ar'?'on':''}">العربية</button><button data-lang="en" class="${S.settings.lang==='en'?'on':''}">English</button></div>
    <h2>☁️ ${t('account')}</h2>
    <div class="card" id="accCard">${accountCardHtml()}</div>
    <h2>🔔 ${t('notif')}</h2><div class="card" id="notifCard">${notifCardHtml()}</div>
    <h2>📲 ${t('install')}</h2><div class="card small">${t('installSteps')}</div>
    <h2>💾 ${t('backup')}</h2>
    <div class="card"><button class="list-btn" id="exp">${t('exportData')}<span>⬇️</span></button>
      <label class="list-btn" style="margin:0;color:var(--ink);font-size:16px">${t('importData')}<span>⬆️</span><input id="imp" type="file" accept="application/json" hidden></label></div>
    <div class="small muted" style="text-align:center;margin:24px 0">Baby Lana · v1</div>`;
  const saveP = () => { const r={...profile(), name:$('#sName').value.trim(), birth:$('#sBirth').value, feedInterval:parseFloat($('#sInt').value)||0}; put(r); $('#babyName').textContent=r.name; $('#babyAge').textContent=ageText(); };
  ['#sName','#sBirth','#sInt'].forEach(s=>$(s).addEventListener('change', ()=>{ saveP(); syncEffInterval(); }));
  document.querySelectorAll('[data-sex]').forEach(b=>b.onclick=()=>{ put({...profile(), sex:b.dataset.sex}); render(); });
  const dc=$('#delChild'); if(dc) dc.onclick=()=>{ if(!confirm(t('delChildQ').replace('{x}', profile().name||t('baby')))) return; put({...profile(), deleted:true}); switchChild('profile'); };
  document.querySelectorAll('[data-fm]').forEach(b=>b.onclick=()=>{ put({...profile(), feedMode:b.dataset.fm}); syncEffInterval(); render(); });
  $('#sAll').onchange = e => { S.settings.showAll = e.target.checked; persist(); render(); };
  document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{ S.settings.lang=b.dataset.lang; persist(); render(); refreshPush(); });
  bindAccountCard();
  $('#kidsBtn').onclick = openChildren;
  bindWho(view);
  bindNotif();
  $('#exp').onclick = exportData;
  $('#imp').onchange = importData;
}

// ---------- sheets (forms) ----------
const bg = $('#sheetBg'), sheet = $('#sheet');
let sheetTick = null;
function openSheet(html, onMount){
  sheet.dataset.kind = ''; sheet.innerHTML = `<div class="grab"></div>`+html; bg.hidden = false; onMount && onMount();
}
function closeSheet(){ bg.hidden = true; sheet.innerHTML=''; clearInterval(sheetTick); sheetTick=null; render(); }
bg.addEventListener('click', e => { if(e.target===bg) closeSheet(); });

function breastTotals(){
  const b = timers().breast; if(!b) return {L:0,R:0};
  const r = {L:b.L||0, R:b.R||0}; if(b.running) r[b.running] += Date.now()-b.since; return r;
}
function setTimers(patch){ put({...timers(), ...patch}); }

function openBreast(){
  const draw = () => {
    const b = timers().breast; const tot = breastTotals();
    openSheet(`<h2>${bub('breast')} ${t('breast')}</h2>
      <div class="sides">
        ${['L','R'].map(s=>`<button class="side ${b?.running===s?'on':''}" data-side="${s}"><div class="lbl">${s==='L'?t('left'):t('right')}</div>
          <div class="clock" data-bclock="${s}">${clock(tot[s])}</div><div class="small muted">${b?.running===s?t('pause'):t('start')}</div></button>`).join('')}
      </div>
      ${b?`<div class="row"><button class="btn ghost" id="bDiscard">${t('discard')}</button><button class="btn" id="bSave">${t('finish')}</button></div>`
         :`<label>${t('time')}</label><input type="datetime-local" id="mT" value="${toLocalInput(Date.now())}">
           <div class="row"><div><label>${t('left')} (${t('min')})</label><input id="mL" type="number" inputmode="numeric"></div>
           <div><label>${t('right')} (${t('min')})</label><input id="mR" type="number" inputmode="numeric"></div></div>
           <button class="btn block ghost" id="bManual">${t('save')}</button>`}
    `, () => {
      sheet.querySelectorAll('[data-side]').forEach(el => el.onclick = () => {
        const s = el.dataset.side; let cur = timers().breast;
        if(!cur) cur = {start:Date.now(), L:0, R:0, running:null, since:0};
        cur = {...cur};
        if(cur.running){ cur[cur.running] += Date.now()-cur.since; }
        if(cur.running===s){ cur.running=null; } else { cur.running=s; cur.since=Date.now(); cur.last=s; }
        setTimers({breast:cur}); draw();
      });
      const sv = $('#bSave'); if(sv) sv.onclick = () => {
        const tot = breastTotals(), b = timers().breast;
        put({id:uid(), kind:'entry', type:'breast', t:b.start, end:Date.now(), data:{L:Math.round(tot.L/1000), R:Math.round(tot.R/1000), last:b.last}});
        setTimers({breast:null}); toast(t('saved')); closeSheet();
      };
      const dc = $('#bDiscard'); if(dc) dc.onclick = () => { setTimers({breast:null}); closeSheet(); };
      const mn = $('#bManual'); if(mn) mn.onclick = () => {
        const L=(+$('#mL').value||0)*60, R=(+$('#mR').value||0)*60; if(!L&&!R) return;
        const st=fromLocalInput($('#mT').value);
        put({id:uid(), kind:'entry', type:'breast', t:st, end:st+(L+R)*1000, data:{L,R}}); toast(t('saved')); closeSheet();
      };
    });
    clearInterval(sheetTick);
    sheetTick = setInterval(() => { const tt=breastTotals(); sheet.querySelectorAll('[data-bclock]').forEach(el=>el.textContent=clock(tt[el.dataset.bclock])); }, 1000);
  };
  draw();
}

// ---------- tummy time (age-based goal, suggested session, tips) ----------
function tummyPlan(){
  const a = ageParts() || {days:0, months:0};
  const d = a.days, m = a.months;
  if(d < 14) return {goal:10, session:3, tip:0};
  if(m < 1)  return {goal:15, session:4, tip:0};
  if(m < 2)  return {goal:25, session:5, tip:1};
  if(m < 3)  return {goal:45, session:10, tip:2};
  if(m < 6)  return {goal:60, session:15, tip:3};
  return {goal:60, session:20, tip:4};
}
const TUMMY_TIPS = {
  ar:[
    'ابدأ على صدرك وأنت مستلقي، أو على ركبتك. جلسات قصيرة ٢-٣ مرات باليوم وهي صاحية وبعد الرضعة بنص ساعة.',
    'حط فوطة ملفوفة تحت صدرها وخلّ وجهك قريب منها. كلّمها وغنّ لها عشان ترفع راسها.',
    'حط مراية أطفال أو ألعاب ملونة قدامها. حرّك اللعبة يمين ويسار عشان تحرك راسها.',
    'حط الألعاب بعيد شوي عشان تمد يدها وتتسند على ذراعها. هذا يجهزها للتقلب والزحف.',
    'شجعها توصل للألعاب وتلف حولها. وقت البطن الحين يساعدها على الحبو.',
  ],
  en:[
    'Start on your chest while you recline, or across your lap. Short sessions 2–3 times a day while awake, about 30 min after a feed.',
    'Roll a small towel under her chest and keep your face close. Talk and sing so she lifts her head.',
    'Put a baby mirror or bright toys in front of her. Move a toy side to side so she turns her head.',
    'Place toys a little out of reach so she reaches and pushes up on her arms. This prepares her for rolling and crawling.',
    'Encourage her to reach and pivot toward toys. Tummy time now builds up to crawling.',
  ]
};
function tummyToday(){
  const k=dayKey(Date.now()); let ms=0;
  for(const e of entries()) if(e.type==='tummy' && dayKey(e.t)===k) ms += (e.end||e.t)-e.t;
  return Math.round(ms/60000);
}
let audioCtx=null;
function unlockAudio(){ try{ audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)(); audioCtx.resume(); }catch(e){} }
function chime(){
  if(!audioCtx) return;
  [0,0.25,0.5].forEach((dt,i)=>{ const o=audioCtx.createOscillator(), g=audioCtx.createGain(); o.type='sine'; o.frequency.value=[880,1047,1319][i];
    const t0=audioCtx.currentTime+dt; g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(0.35,t0+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t0+0.6);
    o.connect(g).connect(audioCtx.destination); o.start(t0); o.stop(t0+0.65); });
  if(navigator.vibrate) navigator.vibrate([200,100,200]);
}
function tummyInfo(){
  const p=tummyPlan();
  return `<div class="card" style="margin:8px 0;background:var(--bg)">
    <div class="row small"><div><span class="muted">${t('tummyGoal')}</span><br><b>${p.goal} ${t('min')}</b></div>
    <div><span class="muted">${t('tummyDone')}</span><br><b>${tummyToday()} ${t('min')}</b></div>
    <div><span class="muted">${t('tummySession')}</span><br><b>${p.session} ${t('min')}</b></div></div>
    <div class="small" style="margin-top:10px">💡 ${TUMMY_TIPS[S.settings.lang][p.tip]}</div></div>`;
}

function openSimpleTimer(type){ // sleep / pump / tummy
  const cur = timers()[type];
  if(!cur){
    openSheet(`<h2>${bub(type)} ${typeName(type)}</h2>${type==='tummy'?tummyInfo()+`<div class="small muted">${t('soundNote')}</div>`:''}
      ${type==='sleep'?`<div class="small muted" style="margin:8px 2px 6px">${t('fellAsleep')}</div>${agoChips('sstart')}`:`<button class="btn block" id="tStart">▶︎ ${t('start')}</button>`}
      <div class="muted small" style="text-align:center;margin-top:16px">— ${t('save')} —</div>
      ${formFields(type, {t:Date.now(), end: type==='sleep'?Date.now():undefined, data:{}})}
      <button class="btn ghost block" id="fSave">${t('save')}</button>`, () => {
      sheet.querySelectorAll('[data-sstart]').forEach(b=>b.onclick=()=>{ setTimers({sleep:{start:Date.now()-(+b.dataset.sstart)*60000}}); closeSheet(); });
      const ts=$('#tStart'); if(ts) ts.onclick = () => { if(type==='tummy'){ unlockAudio(); setTimers({[type]:{start:Date.now()}}); return openSimpleTimer(type); } setTimers({[type]:{start:Date.now()}}); closeSheet(); };
      $('#fSave').onclick = () => { const e=readForm(type,{id:uid(),kind:'entry',type}); if(e){ type==='sleep'?saveSleep(e):put(e); toast(t('saved')); closeSheet(); } };
    });
    return;
  }
  openSheet(`<h2>${bub(type)} ${typeName(type)}</h2>
    <div style="text-align:center;font-size:44px;font-weight:800;margin:18px 0" class="ltr" id="tClk">${clock(Date.now()-cur.start)}</div>
    <div class="muted small" style="text-align:center">${t('start')}: ${hm(cur.start)}</div>
    ${type==='tummy'?`<div id="tReach" class="small" style="text-align:center;font-weight:700;margin-top:6px"></div>`+tummyInfo():''}
    ${type==='pump'?`<div class="row"><div><label>${t('leftMl')}</label><input id="pL" type="number" inputmode="numeric"></div><div><label>${t('rightMl')}</label><input id="pR" type="number" inputmode="numeric"></div></div>`:''}
    ${type==='sleep'?`<div class="small muted" style="margin:16px 2px 6px">${t('wokeUp')}</div>${agoChips('sstop',[0,5,10,15])}
      <button class="btn ghost block" id="tDis" style="margin-top:12px">${t('discard')}</button>`
    :`<div class="row" style="margin-top:16px"><button class="btn ghost" id="tDis">${t('discard')}</button><button class="btn" id="tStop">■ ${t('finish')}</button></div>`}`, () => {
    sheet.querySelectorAll('[data-sstop]').forEach(b=>b.onclick=()=>{
      const end = Math.max(cur.start, Date.now()-(+b.dataset.sstop)*60000);
      setTimers({sleep:null});
      if(end-cur.start >= 60000){ saveSleep({id:uid(), kind:'entry', type:'sleep', t:cur.start, end, data:{}}); toast(t('saved')); }
      closeSheet(); });
    $('#tDis').onclick = () => { setTimers({[type]:null}); closeSheet(); };
    const tsp=$('#tStop'); if(tsp) tsp.onclick = () => {
      const now = Date.now(), data = {};
      if(type==='pump'){ data.L=+$('#pL').value||0; data.R=+$('#pR').value||0; data.min=Math.round((now-cur.start)/60000); }
      if(type==='sleep' && now-cur.start < 60000){ setTimers({[type]:null}); closeSheet(); return; } // accidental tap
      put({id:uid(), kind:'entry', type, t:cur.start, end:now, data});
      setTimers({[type]:null}); toast(t('saved')); closeSheet();
    };
  });
  clearInterval(sheetTick);
  const sess = type==='tummy' ? tummyPlan().session*60000 : 0; let rang = Date.now()-cur.start >= sess;
  sheetTick = setInterval(()=>{ const el=$('#tClk'); const el2=Date.now()-cur.start; if(el) el.textContent=clock(el2);
    if(sess && el2>=sess){ const r=$('#tReach'); if(r) r.textContent=t('tummyReached'); if(!rang){ rang=true; chime(); } } },1000);
}

function agoChips(attr, mins=[0,5,10,15,30]){
  return `<div class="chips">${mins.map(m=>`<button class="btn ${m?'ghost':''}" data-${attr}="${m}">${m?t('minsAgo').replace('{m}',m):t('now')}</button>`).join('')}</div>`;
}
// Save a sleep, merging it with any sleep it overlaps or that is less than 5 minutes away (one continuous sleep)
function saveSleep(e){
  const GAP = 5*60000; let st=e.t, en=e.end||e.t; const absorbed=[];
  let changed=true;
  while(changed){ changed=false;
    for(const o of entries()){ if(o.type!=='sleep' || o.id===e.id || absorbed.includes(o)) continue;
      const os=o.t, oe=o.end||o.t;
      if(os <= en+GAP && oe >= st-GAP){ st=Math.min(st,os); en=Math.max(en,oe); absorbed.push(o); changed=true; } } }
  if(!absorbed.length){ put(e); return; }
  const keep = absorbed.concat([e]).sort((a,b)=>a.t-b.t)[0];
  for(const o of absorbed) if(o!==keep) put({...o, deleted:true});
  if(keep!==e && S.records[e.id]) put({...S.records[e.id], deleted:true});
  put({...keep, t:st, end:en});
}
function seg(name, opts, val){
  return `<div class="seg" data-seg="${name}">${opts.map(o=>`<button type="button" data-v="${o}" class="${o===val?'on':''}">${t(o)}</button>`).join('')}</div>`;
}
function formFields(type, e){
  const d = e.data||{}; let h = `<label>${t('time')}</label><input type="datetime-local" id="fT" value="${toLocalInput(e.t)}">`;
  switch(type){
    case 'breast': h += `<div class="row"><div><label>${t('left')} (${t('min')})</label><input id="fL" type="number" inputmode="numeric" value="${d.L?Math.round(d.L/60):''}"></div><div><label>${t('right')} (${t('min')})</label><input id="fR" type="number" inputmode="numeric" value="${d.R?Math.round(d.R/60):''}"></div></div>`; break;
    case 'bottle': h += `<label>${t('kind')}</label>${seg('kind',['formula','breastmilk'],d.kind||'formula')}<label>${t('amount')} (${t('ml')})</label><input id="fMl" type="number" inputmode="numeric" value="${d.ml??''}">`; break;
    case 'solids': h += `<label>${t('food')}</label><input id="fFood" value="${esc(d.food)}"><label>${t('amount')}</label><input id="fAmt" value="${esc(d.amount)}"><label>${t('reaction')}</label><input id="fReac" value="${esc(d.reaction)}">`; break;
    case 'tummy': h += `<label>${t('duration')}</label><input id="fMin" type="number" inputmode="numeric" value="${e.end?Math.round((e.end-e.t)/60000):''}">`; break;
    case 'sleep': h += `<label>${t('endTime')}</label><input type="datetime-local" id="fEnd" value="${toLocalInput(e.end||Date.now())}">`; break;
    case 'diaper': h += `<label>${t('kind')}</label>${seg('kind',['wet','dirty','mixed','dry'],d.kind||'wet')}`; break;
    case 'pump': h += `<div class="row"><div><label>${t('leftMl')}</label><input id="fPL" type="number" inputmode="numeric" value="${d.L??''}"></div><div><label>${t('rightMl')}</label><input id="fPR" type="number" inputmode="numeric" value="${d.R??''}"></div></div><label>${t('duration')}</label><input id="fMin" type="number" inputmode="numeric" value="${d.min??''}">`; break;
    case 'growth': h += `<label>${t('weight')} (${t('kg')})</label><input id="fW" type="number" step="0.01" inputmode="decimal" value="${d.w??''}"><label>${t('height')} (${t('cm')})</label><input id="fH" type="number" step="0.1" inputmode="decimal" value="${d.h??''}"><label>${t('head')} (${t('cm')})</label><input id="fHC" type="number" step="0.1" inputmode="decimal" value="${d.hc??''}">`; break;
    case 'med': h += `<label>${t('name')}</label><input id="fName" value="${esc(d.name)}"><label>${t('dose')}</label><input id="fDose" value="${esc(d.dose)}">`; break;
    case 'temp': h += `<label>${t('temp')} (${t('c')})</label><input id="fC" type="text" inputmode="decimal" placeholder="37.5" value="${d.c??''}">`; break;
    case 'note': h += `<label>${t('text')}</label><textarea id="fText">${esc(d.text)}</textarea>`; break;
  }
  return h;
}
function segVal(name){ return sheet.querySelector(`[data-seg="${name}"] .on`)?.dataset.v; }
function parseTemp(str){ // accepts 38.5, 38,5, 38٫5 and Arabic digits; °C only
  const x = String(str||'').trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٫,،]/g,'.');
  const c = parseFloat(x); return (/^\d{2}(\.\d{1,2})?$/.test(x) && c>=30 && c<=45) ? c : null;
}
function readForm(type, base){
  const v = id => $('#'+id)?.value?.trim() ?? '';
  const n = id => { const x=parseFloat(v(id)); return isNaN(x)?undefined:x; };
  const e = {...base, t:fromLocalInput(v('fT')), data:{}};
  switch(type){
    case 'breast': e.data={L:(n('fL')||0)*60, R:(n('fR')||0)*60}; if(!e.data.L&&!e.data.R) return null; e.end=e.t+(e.data.L+e.data.R)*1000; break;
    case 'bottle': e.data={kind:segVal('kind'), ml:n('fMl')||0}; break;
    case 'solids': e.data={food:v('fFood'), amount:v('fAmt'), reaction:v('fReac')}; if(!e.data.food) return null; break;
    case 'tummy': { const m=n('fMin'); if(!m) return null; e.end=e.t+m*60000; break; }
    case 'sleep': e.end=fromLocalInput(v('fEnd')); if(e.end<=e.t) return null; break;
    case 'diaper': e.data={kind:segVal('kind')}; break;
    case 'pump': e.data={L:n('fPL')||0, R:n('fPR')||0, min:n('fMin')}; break;
    case 'growth': e.data={w:n('fW'), h:n('fH'), hc:n('fHC')}; if(!e.data.w&&!e.data.h&&!e.data.hc) return null; break;
    case 'med': { e.data={name:v('fName'), dose:v('fDose')}; if(!e.data.name) return null;
      // keep a dose linked to its course when edited; link a one-off dose that has the same name as an active course
      const keep = base.data?.course && S.records[base.data.course] ? base.data.course : null;
      const match = courses().find(c=>c.name.trim().toLowerCase()===e.data.name.toLowerCase());
      const link = keep || match?.id; if(link) e.data.course = link; break; }
    case 'temp': { const c=parseTemp(v('fC')); if(c==null){ toast(t('tempErr')); return null; } e.data={c}; break; }
    case 'note': e.data={text:v('fText')}; if(!e.data.text) return null; break;
  }
  return e;
}
function bindSeg(){ sheet.querySelectorAll('[data-seg] button').forEach(b=>b.onclick=()=>{ b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); }); }

function openNew(type, plain){
  if(type==='breast') return openBreast();
  if(type==='med' && !plain) return openMeds();
  if(type==='sleep'||type==='pump'||type==='tummy') return openSimpleTimer(type);
  openSheet(`<h2>${bub(type)} ${typeName(type)}</h2>${formFields(type,{t:Date.now(),data:{}})}<button class="btn block" id="fSave">${t('save')}</button>`, () => {
    bindSeg();
    $('#fSave').onclick = () => { const e=readForm(type,{id:uid(),kind:'entry',type}); if(e){ put(e); toast(t('saved')); closeSheet(); } };
  });
}
function openEdit(id){
  const e = S.records[id]; if(!e) return;
  openSheet(`<h2>${bub(e.type)} ${typeName(e.type)}</h2>${formFields(e.type,e)}
    <div class="row" style="margin-top:16px"><button class="btn danger" id="fDel">${t('del')}</button><button class="btn" id="fSave">${t('save')}</button></div>`, () => {
    bindSeg();
    $('#fSave').onclick = () => { const n=readForm(e.type,{...e}); if(n){ e.type==='sleep'?saveSleep(n):put(n); toast(t('saved')); closeSheet(); } };
    $('#fDel').onclick = () => { if(confirm(t('confirmDel'))){ put({...e, deleted:true}); toast(t('deleted')); closeSheet(); } };
  });
}

// ---------- events ----------
document.addEventListener('click', e => {
  const n = e.target.closest('[data-new]'); if(n) return openNew(n.dataset.new);
  const o = e.target.closest('[data-open]'); if(o){ const ty=o.dataset.open; return ty==='breast'?openBreast():openSimpleTimer(ty); }
  const ed = e.target.closest('[data-edit]'); if(ed) return openEdit(ed.dataset.edit);
  const lt = e.target.closest('[data-lt]'); if(lt){ logTab=lt.dataset.lt; return renderTimeline(); }
  const gt = e.target.closest('[data-gt]'); if(gt){ growthTab=gt.dataset.gt; return renderGrowth(); }
  const ms = e.target.closest('[data-ms]'); if(ms) return toggleMilestone(ms.dataset.ms);
  const tb = e.target.closest('.tabs button'); if(tb){ tab=tb.dataset.tab; render(); window.scrollTo(0,0); }
});
$('#langBtn').onclick = () => { S.settings.lang = S.settings.lang==='ar'?'en':'ar'; persist(); render(); refreshPush(); };
setInterval(() => { if(bg.hidden && (tab==='home')) renderHome(); }, 1000 * 15);
setInterval(() => { // live clocks on home
  if(tab!=='home') return; const tm=timers();
  document.querySelectorAll('[data-live]').forEach(el=>{
    const k=el.dataset.live;
    if(k==='breast'&&tm.breast){ const b=breastTotals(); el.textContent=clock(b.L+b.R); }
    else if((k==='sleep'||k==='pump'||k==='tummy')&&tm[k]) el.textContent=clock(Date.now()-tm[k].start);
  });
}, 1000);

let toastT;
function toast(msg){ const el=$('#toast'); el.textContent=msg; el.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>el.hidden=true,1600); }

// ---------- backup ----------
function exportData(){
  const blob = new Blob([JSON.stringify({app:'baby-lana', v:1, exported:Date.now(), records:S.records},null,1)],{type:'application/json'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'baby-lana-'+dayKey(Date.now())+'.json'; a.click();
}
function importData(ev){
  const f = ev.target.files[0]; if(!f) return;
  f.text().then(txt => { const j=JSON.parse(txt); if(!j.records) throw 0;
    for(const r of Object.values(j.records)){ const cur=S.records[r.id]; if(!cur || (r.updatedAt||0)>(cur.updatedAt||0)){ S.records[r.id]=r; S.dirty[r.id]=1; } }
    persist(); scheduleSync(); toast(t('imported')); render();
  }).catch(()=>alert('Invalid file'));
}

// ---------- family sync ----------
let syncTimer=null, syncing=false;
function scheduleSync(){ if(!S.family) return; clearTimeout(syncTimer); syncTimer=setTimeout(()=>sync(), 1200); }
async function sync(manual){
  if(!S.family || !S.auth || syncing) return; syncing = true;
  try{
    const changes = Object.keys(S.dirty).map(id=>S.records[id]).filter(Boolean);
    const j = await api('/api/sync', {family:S.family, device:S.device, cursor:S.cursor, changes});
    for(const c of changes) if(S.records[c.id]?.updatedAt===c.updatedAt) delete S.dirty[c.id];
    let changed = false;
    for(const r of j.records){ const cur=S.records[r.id]; if(!cur || (r.updatedAt||0)>(cur.updatedAt||0)){ S.records[r.id]=r; changed=true; } }
    S.cursor = j.cursor; S.lastSync = Date.now(); persist();
    if((changed||manual) && bg.hidden) render();
    else if(changed && sheet.dataset.kind==='meds') openMeds(); // partner gave a dose: lock the button here too
  }catch(e){ if(e.status===403 && S.family){ S.family=null; S.role=null; persist(); render(); } else if(manual) toast(e.status===402 ? t('plusNeeded') : t('syncErr')); }
  finally{ syncing=false; }
}
setInterval(()=>{ if(document.visibilityState==='visible') sync(); }, 20000);
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible'){ sync(); render(); } });

// ---------- alerts (local rules, no AI) ----------
function alertsCard(){
  const a = ageParts() || {days:0, months:0}; const now = Date.now(), day = now-864e5; const out = [];
  const temps = entries().filter(e=>e.type==='temp' && e.t>day && +e.data.c);
  const maxT = temps.length ? Math.max(...temps.map(e=>+e.data.c)) : 0;
  if(maxT >= 38 && a.months < 3) out.push(t('alFeverUrgent').replace('{c}', maxT));
  else if(maxT >= 38) out.push(t('alFever').replace('{c}', maxT));
  const dia = entries().filter(e=>e.type==='diaper' && e.t>day);
  const wet = dia.filter(e=>['wet','mixed'].includes(e.data.kind)).length;
  const loggedSince = entries().length && entries()[entries().length-1].t < day; // has a full day of logging
  if(a.days >= 6 && loggedSince && dia.length && wet < 6) out.push(t('alWet').replace('{n}', wet));
  const lf = entries().find(e=>TYPES[e.type]?.feed);
  if(lf && a.months < 2 && now-lf.t > 4*3600e3 && !timers().breast) out.push(t('alNoFeed').replace('{h}', dur(now-lf.t)));
  if(!out.length) return '';
  return `<div class="card" style="margin-top:10px;border-color:#f2b6b6;background:color-mix(in srgb,#e45b5b 8%,var(--card))">
    <b>⚠️ ${t('alerts')}</b>${out.map(x=>`<div class="small" style="margin-top:6px">• ${esc(x)}</div>`).join('')}</div>`;
}

// ---------- AI assistant (Gemini via Worker; only anonymous numbers are sent) ----------
function aiContext(){
  const a = ageParts() || {days:0}; const now = Date.now();
  const recent = entries().filter(e=>e.t > now-48*3600e3 && e.type!=='note').map(e=>{
    const d = e.data||{}; const r = {type:e.type, hoursAgo:+((now-e.t)/3600e3).toFixed(1)};
    if(e.end) r.minutes = Math.round((e.end-e.t)/60000);
    if(e.type==='breast'){ r.leftMin=Math.round((d.L||0)/60); r.rightMin=Math.round((d.R||0)/60); }
    if(e.type==='bottle'){ r.ml=d.ml; r.milk=d.kind; }
    if(e.type==='diaper') r.kind=d.kind;
    if(e.type==='pump'){ r.ml=(+d.L||0)+(+d.R||0); }
    if(e.type==='temp') r.celsius=d.c;
    if(e.type==='med'){ r.medicine=d.name; r.dose=d.dose; }
    if(e.type==='solids'){ r.food=d.food; r.reaction=d.reaction; }
    return r; });
  const days=[]; for(let i=6;i>=0;i--){ const k=dayKey(now-i*864e5); const s=daySum(k); days.push({daysAgo:i, feeds:s.feeds, sleepHours:+(s.sleep/3600e3).toFixed(1), diapers:s.diapers, bottleMl:s.ml, breastMin:Math.round(s.breastMin)}); }
  const g = entries().filter(e=>e.type==='growth').slice(0,3).map(e=>({daysAgo:Math.round((now-e.t)/864e5), kg:e.data.w, cm:e.data.h, headCm:e.data.hc}));
  const tm = timers();
  return {ageDays:a.days, sex:isBoy()?'male':'female', running:{sleeping:!!tm.sleep, feeding:!!tm.breast}, last48h:recent, last7days:days, growth:g, tummyMinutesToday:tummyToday()};
}
async function aiCall(body){
  let j;
  try{ j = await api('/api/ask', {family:S.family, lang:S.settings.lang, context:aiContext(), ...body}); }
  catch(e){ if(e.status===503) throw new Error('nokey'); throw e; }
  if(!j.text) throw new Error('err');
  return j.text;
}
function md(txt){ return esc(txt).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^[\-\*] /gm,'• ').replace(/\n/g,'<br>'); }

let sumOpen=false;
function morningCard(){
  const k=dayKey(Date.now()); const sum = S.records[ck('sum-'+k)];
  if(!(S.family && (sum?.text || morningPending)) || S.settings.sumHidden===k) return '';
  setTimeout(bindAiCards, 0);
  return `<div class="card" style="margin-top:14px;padding:12px 14px">
      <div style="display:flex;align-items:center;gap:8px">
        <button id="sumToggle" style="flex:1;text-align:start;display:flex;align-items:center;gap:8px"><b>☀️ ${t('morning')}</b>
          <span class="muted small" style="margin-inline-start:auto">${sumOpen?'▲':'▼'}</span></button>
        <button id="sumHide" class="muted" style="padding:2px 6px;font-size:16px" aria-label="close">✕</button></div>
      ${sumOpen?`<div class="small" style="margin-top:8px;line-height:1.7">${sum?.text?md(sum.text):t('morningWait')}</div>
        ${sum?.text?`<button class="small muted" id="sumRefresh" style="margin-top:8px">↻ ${t('refresh')}</button>`:''}`:''}</div>`;
}
function aiCards(){
  const sum = S.records[ck('sum-'+dayKey(Date.now()))];
  const qs = Object.values(S.records).filter(r=>r.kind==='dq' && mine(r) && !r.deleted && !r.done).length;
  const morning = S.family && (sum?.text || morningPending) ? `<div class="card" style="margin-top:10px">
      <div style="display:flex;justify-content:space-between;align-items:center"><b>☀️ ${t('morning')}</b>
      ${sum?.text?`<button class="small muted" id="sumRefresh">↻ ${t('refresh')}</button>`:''}</div>
      <div class="small" style="margin-top:8px;line-height:1.6">${sum?.text?md(sum.text):t('morningWait')}</div></div>` : '';
  setTimeout(bindAiCards, 0);
  return `${morning}<div class="row" style="margin-top:10px">
    <button class="card" id="askBtn" style="text-align:start;display:flex;gap:10px;align-items:center;flex:2">
      <div style="font-size:26px">🤖</div><div><b>${t('ask')}</b><div class="small muted">${t('askSub')}</div></div></button>
    <button class="card" id="docBtn" style="flex:1;text-align:center"><div style="font-size:22px">📋</div><div class="small"><b>${t('docQs')}</b>${qs?` (${qs})`:''}</div></button></div>`;
}
function bindAiCards(){
  const a=$('#askBtn'); if(a) a.onclick=openChat;
  const d=$('#docBtn'); if(d) d.onclick=openDocQs;
  const r=$('#sumRefresh'); if(r) r.onclick=()=>morningSummary(true);
  const tg=$('#sumToggle'); if(tg) tg.onclick=()=>{ sumOpen=!sumOpen; renderHome(); };
  const hd=$('#sumHide'); if(hd) hd.onclick=()=>{ S.settings.sumHidden=dayKey(Date.now()); persist(); renderHome(); };
}
let morningPending=false;
async function morningSummary(force){
  if(!S.family || morningPending) return;
  const id=ck('sum-'+dayKey(Date.now()));
  if(!force && (S.records[id] || new Date().getHours() < 6)) return;
  const y=dayKey(Date.now()-864e5); const [a,b,c]=y.split('-').map(Number); const y0=new Date(a,b-1,c).getTime();
  if(!entries().some(e=>e.t>=y0)) return; // nothing logged since yesterday
  morningPending=true; if(tab==='home' && bg.hidden) renderHome();
  try{ const text = await aiCall({mode:'summary'}); put({id, kind:'summary', text}); }
  catch(e){ if(force) toast(e.message==='nokey'?t('aiNoKey'):t('aiErr')); }
  morningPending=false; if(tab==='home' && bg.hidden) renderHome();
}

const chatKey = () => 'babylana.chat'+(S.cur==='profile'?'':'.'+S.cur);
let chatLog = JSON.parse(localStorage.getItem(chatKey())||'[]');
function saveChat(){ localStorage.setItem(chatKey(), JSON.stringify(chatLog.slice(-30))); }
function openChat(){ tab='ask'; render(); }
let chatBusy=false;
function renderAsk(){
  const qs = Object.values(S.records).filter(r=>r.kind==='dq' && mine(r) && !r.deleted && !r.done).length;
  const msgs = chatLog.map((m,i)=> m.role==='user'
    ? `<div class="bubble me">${esc(m.text)}<div><button class="small" data-dq="${i}" style="color:#fff;opacity:.85;margin-top:4px">${t('saveForDoc')}</button></div></div>`
    : `<div class="bubble ai">${md(m.text)}</div>`).join('');
  view.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin:8px 4px">
      <button class="btn ghost" id="docBtn" style="padding:8px 14px">📋 ${t('docQs')}${qs?` (${qs})`:''}</button>
      ${chatLog.length&&!chatBusy?`<button id="chatClear" class="small muted" style="font-weight:600">🗑️ ${t('clearChat')}</button>`:''}</div>
    <div class="small muted" style="margin:0 4px 12px">${t('aiDisclaimer')}</div>
    ${!S.family?`<div class="card small">${t('aiNeedsSync')}</div>`:`
    <div id="chatBox" style="display:flex;flex-direction:column;gap:10px;min-height:120px">${msgs || `<div class="empty" style="padding:24px">🤖<br>${t('askSub')}</div>`}
      ${chatBusy?`<div class="muted small">${t('thinking')}</div>`:''}</div>
    ${!chatLog.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">${['sugg1','sugg2','sugg3'].map(k=>`<button class="btn ghost small" data-sugg="${k}" style="padding:8px 12px">${t(k)}</button>`).join('')}</div>`:''}
    <div class="chat-input"><input id="chatIn" placeholder="${t('askPh')}" ${chatBusy?'disabled':''}><button class="btn" id="chatSend" ${chatBusy?'disabled':''}>${t('send')}</button></div>`}`;
  window.scrollTo(0, document.body.scrollHeight);
  const send = async (q) => { q=(q||'').trim(); if(!q||chatBusy) return; chatLog.push({role:'user', text:q}); saveChat(); chatBusy=true; if(tab==='ask') renderAsk();
    try{ const text = await aiCall({mode:'chat', question:q, history:chatLog.slice(-9,-1)}); chatLog.push({role:'model', text}); }
    catch(e){ chatLog.push({role:'model', text: e.message==='nokey'?t('aiNoKey'):t('aiErr')}); }
    chatBusy=false; saveChat(); if(tab==='ask') renderAsk(); };
  $('#docBtn').onclick=openDocQs;
  const cc=$('#chatClear'); if(cc) cc.onclick=()=>{ if(confirm(t('clearChatQ'))){ chatLog=[]; saveChat(); renderAsk(); } };
  const sb=$('#chatSend'); if(sb) sb.onclick=()=>send($('#chatIn').value);
  const ci=$('#chatIn'); if(ci) ci.onkeydown=e=>{ if(e.key==='Enter') send(ci.value); };
  view.querySelectorAll('[data-sugg]').forEach(b=>b.onclick=()=>send(t(b.dataset.sugg)));
  view.querySelectorAll('[data-dq]').forEach(b=>b.onclick=()=>{ put({id:uid(), kind:'dq', text:chatLog[+b.dataset.dq].text, t:Date.now()}); toast(t('savedForDoc')); });
}
function openDocQs(){
  const qs = Object.values(S.records).filter(r=>r.kind==='dq' && mine(r) && !r.deleted).sort((a,b)=>(a.done?1:0)-(b.done?1:0) || b.t-a.t);
  openSheet(`<h2>📋 ${t('docQs')}</h2>
    ${qs.length?`<div class="card" style="padding:4px 12px">${qs.map(q=>`<div class="item"><button data-qdone="${q.id}" style="font-size:20px">${q.done?'✅':'⬜️'}</button>
      <div class="grow" style="${q.done?'text-decoration:line-through;opacity:.6':''}">${esc(q.text)}</div><button data-qdel="${q.id}" class="muted">✕</button></div>`).join('')}</div>`
      :`<div class="empty" style="padding:20px">${t('docQsEmpty')}</div>`}
    <div class="row" style="margin-top:12px"><input id="qIn" placeholder="${t('addQ')}" style="flex:3"><button class="btn" id="qAdd" style="flex:1">＋</button></div>`, () => {
    $('#qAdd').onclick=()=>{ const v=$('#qIn').value.trim(); if(v){ put({id:uid(), kind:'dq', text:v, t:Date.now()}); openDocQs(); } };
    sheet.querySelectorAll('[data-qdone]').forEach(b=>b.onclick=()=>{ const r=S.records[b.dataset.qdone]; put({...r, done:!r.done}); openDocQs(); });
    sheet.querySelectorAll('[data-qdel]').forEach(b=>b.onclick=()=>{ const r=S.records[b.dataset.qdel]; put({...r, deleted:true}); openDocQs(); });
  });
}

// ---------- push notifications ----------
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
let pushSub = null;
async function currentSub(){ if(!pushSupported()) return null; const r = await navigator.serviceWorker.ready; return r.pushManager.getSubscription(); }
function notifCardHtml(){
  if(!S.family) return `<div class="small muted">${t('aiNeedsSync')}</div>`;
  if(!pushSupported()) return `<div class="small muted">${isIOS && !isStandalone() ? t('notifInstall') : t('notifUnsupported')}</div>`;
  if(Notification.permission==='denied') return `<div class="small">${t('notifDenied')}</div>`;
  if(pushSub) return `<div><b>✅ ${t('notifOn')}</b></div><div class="small muted" style="margin-top:6px">${t('notifWhat')}</div>
    <div class="row" style="margin-top:12px"><button class="btn" id="nTest">${t('notifTest')}</button><button class="btn ghost" id="nOff">${t('notifOff')}</button></div>`;
  return `<div class="small muted">${t('notifWhat')}</div><button class="btn block" id="nOn">🔔 ${t('notifEnable')}</button>`;
}
function redrawNotif(){ const c=$('#notifCard'); if(c){ c.innerHTML=notifCardHtml(); bindNotif(); } }
async function subscribePush(){
  const reg = await navigator.serviceWorker.ready;
  const {key} = await (await fetch('/api/push/key')).json();
  let sub = await reg.pushManager.getSubscription();
  if(!sub) sub = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey: Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4)), c=>c.charCodeAt(0))});
  await api('/api/push/subscribe', {family:S.family, device:S.device, who:S.settings.who||'', lang:S.settings.lang, tz:new Date().getTimezoneOffset(), sub:sub.toJSON()});
  return sub;
}
function bindNotif(){
  const on=$('#nOn'), off=$('#nOff'), test=$('#nTest');
  if(on) on.onclick = async () => {
    try{ const perm = await Notification.requestPermission(); if(perm!=='granted'){ redrawNotif(); return; }
      pushSub = await subscribePush(); redrawNotif(); }
    catch(e){ toast(t('aiErr')); }
  };
  if(off) off.onclick = async () => {
    await dropPush(); redrawNotif();
  };
  if(test) test.onclick = async () => {
    const sub = await currentSub(); if(!sub) return;
    try{ await api('/api/push/test', {family:S.family, endpoint:sub.endpoint}); toast(t('notifSent')); }catch(e){ toast(t('aiErr')); }
  };
}
async function refreshPush(){ // keep server copy (language, family, timezone) current
  try{ pushSub = await currentSub(); if(pushSub && S.family && Notification.permission==='granted') await subscribePush(); }catch(e){}
  if(tab==='settings') redrawNotif();
}

// ---------- who logged it ----------
const whoName = w => (w==='dad'||w==='mom') ? t(w) : w;
function setWho(w){ S.settings.who = w; persist(); refreshPush(); }
function bindWho(root){
  root.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{
    let w = b.dataset.who;
    if(w==='other'){ w=(prompt(t('whoPrompt'), S.settings.who&&!['dad','mom'].includes(S.settings.who)?S.settings.who:'')||'').trim().slice(0,20); if(!w) return; }
    setWho(w);
    if(!bg.hidden && sheet.querySelector('[data-who]')) closeSheet(); else render();
  });
}
function askWho(){
  if(S.settings.who || !bg.hidden) return;
  openSheet(`<h2>👤 ${t('whoTitle')}</h2><div class="small muted">${t('whoSub')}</div>
    <div class="row" style="margin-top:16px"><button class="btn" data-who="dad" style="padding:16px">👨🏻 ${t('dad')}</button><button class="btn" data-who="mom" style="padding:16px">👩🏻 ${t('mom')}</button></div>
    <button class="btn ghost block" data-who="other">${t('otherWho')}</button>`, () => bindWho(sheet));
}

// ---------- age-based helpers ----------
function autoInterval(){ const m=(ageParts()||{months:0}).months; return m<1?2.5 : m<3?3 : m<6?3.5 : 4; }
function learnedInterval(){
  const since=Date.now()-3*864e5;
  const f=entries().filter(e=>TYPES[e.type]?.feed && e.t>since).map(e=>e.t).sort((a,b)=>a-b);
  const gaps=[]; for(let i=1;i<f.length;i++){ const g=(f[i]-f[i-1])/3600e3; if(g>=0.5 && g<=8) gaps.push(g); }
  if(gaps.length<4) return null;
  const avg=gaps.reduce((a,b)=>a+b,0)/gaps.length; return Math.min(5, Math.max(1.5, Math.round(avg*4)/4));
}
function feedInterval(){
  const p=profile(); const mode=p.feedMode||'auto';
  if(mode==='manual') return {mode, h:+p.feedInterval||0};
  if(mode==='learn'){ const l=learnedInterval(); return {mode, h:l??autoInterval(), fallback:l==null}; }
  return {mode, h:autoInterval()};
}
function fmDesc(){ const f=feedInterval(); if(f.mode==='manual') return t('fmManualD'); return t(f.mode==='learn'?(f.fallback?'fmLearnFew':'fmLearnD'):'fmAutoD').replace('{h}', f.h); }
function syncEffInterval(){ // the server uses this for the next-feed notification
  const h=feedInterval().h; const p=profile();
  if(Math.abs((p.feedIntervalEff??-1)-h)>0.01) put({...p, feedIntervalEff:h});
}
function wakeWindow(){ // minutes [min,max]
  const d=(ageParts()||{days:0}).days;
  if(d<28) return [35,60]; if(d<84) return [60,90]; if(d<150) return [75,120]; if(d<210) return [120,180];
  if(d<300) return [150,210]; if(d<420) return [180,240]; return [240,360];
}
function wwText([a,b]){ const f=m=>m<60?m+' '+t('min'):(m%60?(m/60).toFixed(1):m/60)+' '+t('h'); return f(a)+' – '+f(b); }

// WHO growth standards (girls/boys by profile.sex): LMS → percentile
function ageDaysAt(ts){ const b=profile().birth; if(!b) return null; const [y,m,d]=b.split('-').map(Number); return Math.max(0, Math.round((ts-new Date(y,m-1,d).getTime())/864e5)); }
function lms(key, days){
  const tb = (isBoy() ? WHO_BOYS : WHO_GIRLS)[key]; if(!tb || days==null || days>731) return null;
  let i=0; while(i<tb.length-1 && tb[i+1][0]<=days) i++;
  const a=tb[i], b=tb[Math.min(i+1,tb.length-1)]; const f = b[0]===a[0]?0:(days-a[0])/(b[0]-a[0]);
  return [1,2,3].map(k=>a[k]+(b[k]-a[k])*f);
}
function whoValue(key, days, z){ const r=lms(key,days); if(!r) return null; const [L,M,S]=r; return L===0? M*Math.exp(S*z) : M*Math.pow(1+L*S*z, 1/L); }
function normCdf(z){ const t1=1/(1+0.2316419*Math.abs(z)); const d=0.3989423*Math.exp(-z*z/2); const p=d*t1*(0.3193815+t1*(-0.3565638+t1*(1.781478+t1*(-1.821256+t1*1.330274)))); return z>0?1-p:p; }
function percentile(key, days, y){ const r=lms(key,days); if(!r||!y) return null; const [L,M,S]=r; const z = L===0? Math.log(y/M)/S : (Math.pow(y/M,L)-1)/(L*S); return Math.max(1, Math.min(99, Math.round(normCdf(z)*100))); }

// ---------- milestones ----------
const MILESTONES = [
  ['smile',1,2,'أول ابتسامة اجتماعية','First social smile'],
  ['coo',1.5,3,'تصدر أصوات (مناغاة)','Coos and makes sounds'],
  ['head',2,4,'ترفع راسها وهي على بطنها','Holds head up on tummy'],
  ['laugh',3,4,'تضحك بصوت','Laughs out loud'],
  ['reach',3,5,'تمد يدها للألعاب','Reaches for toys'],
  ['rollTB',4,6,'تتقلب من بطنها لظهرها','Rolls tummy to back'],
  ['rollBT',5,7,'تتقلب من ظهرها لبطنها','Rolls back to tummy'],
  ['sit',6,8,'تجلس بدون سند','Sits without support'],
  ['babble',6,9,'تبربر (با با، ما ما)','Babbles (ba-ba, ma-ma)'],
  ['name',6,9,'تلتفت لما تسمع اسمها','Responds to her name'],
  ['crawl',7,10,'تحبي','Crawls'],
  ['stand',8,11,'توقف وهي ماسكة شي','Pulls to stand'],
  ['pincer',9,12,'تمسك الأشياء الصغيرة بإصبعين','Pincer grasp'],
  ['wave',9,12,'تسوي باي باي','Waves bye-bye'],
  ['cruise',9,13,'تمشي وهي ماسكة الأثاث','Cruises along furniture'],
  ['word',10,14,'أول كلمة','First word'],
  ['point',12,15,'تأشر على الأشياء','Points at things'],
  ['steps',11,15,'أول خطوات','First steps'],
  ['walk',13,17,'تمشي لحالها كويس','Walks well alone'],
  ['words',12,18,'تقول كذا كلمة','Says several words'],
];
const EXPECT = {
  ar:['أول شهر: نوم كثير ورضعات كل ٢-٣ ساعات. تشوف الوجوه القريبة وتنتبه للأصوات. الكثير من الحضن والتلامس يطمّنها.',
      'تبدأ تبتسم لكم وتناغي. ترفع راسها شوي على بطنها. الصحيان يطول تدريجياً.',
      'تتابع الأشياء بعيونها وتضحك أحياناً. وقت البطن يقوّي رقبتها. ممكن يبدأ نومها الليلي يطول.',
      'تمسك الألعاب وتحطها في فمها وتضحك بصوت. ممكن يتغير نومها مؤقتاً (تراجع ٤ شهور).',
      'تتقلب وتمد يدها لكل شي. تستمتع باللعب معكم وتعرف وجوه أهلها.',
      'تتقلب في الاتجاهين وتجلس بمساعدة. بداية الأكل الصلب بعد استشارة الطبيب.',
      'تجلس لحالها تقريباً وتبربر. ممكن يبدأ قلق الغرباء.',
      'تحاول تحبي وتنقل الأشياء من يد ليد. تفهم كلمة "لا" أحياناً.',
      'تحبي وتوقف وهي ماسكة. انتبهوا للأمان في البيت.',
      'تمسك الأشياء الصغيرة بإصبعين وتسوي باي باي. تحب الألعاب المتكررة مثل الاستغماية.',
      'تمشي ماسكة الأثاث وممكن تقول أول كلمة.',
      'تقلّدكم وتفهم كلمات بسيطة. ممكن تاخذ أول خطوات.',
      'سنة كاملة! أغلب البنات يبدون يمشون بين ١٢ و١٥ شهر، وكل طفلة لها وقتها.'],
  en:['First month: lots of sleep and feeds every 2–3 hours. She watches nearby faces and turns to sounds. Plenty of cuddles help her feel safe.',
      'She starts smiling at you and cooing, and lifts her head a little on her tummy. Awake times slowly get longer.',
      'She follows objects with her eyes and may laugh. Tummy time builds neck strength. Night sleep may start to stretch.',
      'She grabs toys, mouths them and laughs out loud. Sleep may change for a while (the 4-month regression).',
      'She rolls and reaches for everything, enjoys playing with you and knows family faces.',
      'Rolls both ways and sits with help. Solids can start after checking with your doctor.',
      'Sits mostly alone and babbles. Stranger anxiety may begin.',
      'Tries to crawl and passes things between hands. May understand "no" sometimes.',
      'Crawls and pulls to stand. Time to baby-proof the house.',
      'Pincer grasp and waving bye-bye. Loves repetitive games like peekaboo.',
      'Cruises along furniture and may say a first word.',
      'Copies you and understands simple words. First steps may come.',
      'One year! Most girls start walking between 12 and 15 months, and every child has her own pace.']
};
function msName(m){ const ar=S.settings.lang==='ar'; return isBoy() ? ((ar?MS_M_AR:MS_M_EN)[m[0]] || m[ar?3:4]) : m[ar?3:4]; }
function msRec(k){ const r=S.records[ck('ms-'+k)]; return r && !r.deleted ? r : null; }
function toggleMilestone(k){
  const r = msRec(k);
  if(r){ if(confirm(t('del')+'?')) put({...r, deleted:true}); render(); return; }
  openSheet(`<h2>⭐ ${esc(msName(MILESTONES.find(m=>m[0]===k)))}</h2><label>${t('msDateQ')}</label>
    <input type="date" id="msD" value="${dayKey(Date.now())}"><button class="btn block" id="msSave">${t('save')}</button>`, () => {
    $('#msSave').onclick = () => { const v=$('#msD').value||dayKey(Date.now()); const [y,m,d]=v.split('-').map(Number);
      put({id:ck('ms-'+k), kind:'ms', key:k, t:new Date(y,m-1,d,12).getTime()}); toast(t('saved')); closeSheet(); };
  });
}
function renderMilestones(seg){
  const a = ageParts()||{months:0, days:0}; const mo = a.days/30.44; const L=S.settings.lang==='ar'?3:4;
  const row = m => { const r=msRec(m[0]); return `<button class="item" style="width:100%;text-align:start" data-ms="${m[0]}">
    <div style="font-size:22px">${r?'✅':'⬜️'}</div><div class="grow"><div class="ttl">${esc(msName(m))}</div>
    <div class="det">${r?new Date(r.t).toLocaleDateString(loc(),{day:'numeric',month:'long',year:'numeric'}):t('msTypical').replace('{a}',m[1]).replace('{b}',m[2])}</div></div></button>`; };
  const done = MILESTONES.filter(m=>msRec(m[0]));
  const now = MILESTONES.filter(m=>!msRec(m[0]) && m[1]-1<=mo && mo<=m[2]+1);
  const next = MILESTONES.filter(m=>!msRec(m[0]) && m[1]-1>mo).slice(0,4);
  const later = MILESTONES.filter(m=>!msRec(m[0]) && mo>m[2]+1);
  const sec = (title, list) => list.length?`<h2>${title}</h2><div class="card" style="padding:4px 12px">${list.map(row).join('')}</div>`:'';
  const ex = (isBoy()?EXPECT_M:EXPECT)[S.settings.lang][Math.min(12, a.months)];
  view.innerHTML = seg + `<div class="card" style="background:var(--pink-soft)"><b>🗓️ ${t('expectTitle')}</b><div class="small" style="margin-top:6px;line-height:1.6">${ex}</div></div>`
    + sec(t('msNow'), now.concat(later)) + sec(t('msNext'), next) + sec(t('msDone'), done);
}

// ---------- medicine courses (doctor's prescriptions) ----------
const courses = () => Object.values(S.records).filter(r=>r.kind==='medcourse' && mine(r) && !r.deleted && !r.stopped);
const courseDoses = c => entries().filter(e=>e.type==='med' && e.data?.course===c.id).sort((a,b)=>a.t-b.t);
const courseTotal = c => Math.max(1, Math.round(c.days*24/c.every));
const courseNext = c => { const d=courseDoses(c); return d.length ? d[d.length-1].t + c.every*3600e3 : c.start; };
// after a dose, the give button stays locked until 1 hour before the next dose (on both phones, via sync)
const courseLocked = c => courseDoses(c).length>0 && Date.now() < courseNext(c) - 3600e3;
const courseDone = c => courseDoses(c).length >= courseTotal(c);
const activeCourses = () => courses().filter(c=>!courseDone(c)).sort((a,b)=>courseNext(a)-courseNext(b));
function dueText(c){ const d=courseNext(c)-Date.now(); return hm(courseNext(c))+' · '+(d>0?t('medDueIn').replace('{d}',dur(d)):t('medDueNow')); }
function medNextCard(){
  const c = activeCourses()[0]; if(!c) return '';
  setTimeout(()=>{ const b=$('#medNextBtn'); if(b) b.onclick=openMeds; },0);
  const late = Date.now() >= courseNext(c);
  return `<button class="card" id="medNextBtn" style="width:100%;text-align:start;margin-top:10px;display:flex;gap:12px;align-items:center;${late?'border-color:#f2b6b6;background:color-mix(in srgb,#e45b5b 8%,var(--card))':''}">
    <div style="font-size:28px">💊</div><div><div class="small muted">${t('medNext')} · ${esc(c.name)} · ${esc(c.dose)}</div>
    <div style="font-weight:700;font-size:18px">${dueText(c)}</div></div></button>`;
}
function courseCard(c){
  const d=courseDoses(c), tot=courseTotal(c), last=d[d.length-1], done=d.length>=tot;
  return `<div class="card" style="margin-bottom:10px">
    <div style="display:flex;gap:8px"><div style="flex:1"><b style="font-size:16.5px">${esc(c.name)}</b>
      <div class="small muted">${t('medInfo').replace('{d}',esc(c.dose)).replace('{e}',c.every).replace('{k}',c.days)}</div></div>
      <div class="small muted">${t('medOf').replace('{a}',d.length).replace('{b}',tot)}</div></div>
    <div style="height:8px;border-radius:4px;background:var(--line);margin:10px 0 6px;overflow:hidden"><div style="height:100%;width:${Math.round(d.length/tot*100)}%;background:var(--med)"></div></div>
    ${last?`<div class="small" style="color:#3aa883;font-weight:600">${t('givenBy').replace('{w}',last.by?esc(whoName(last.by)):'').replace('{t}',hm(last.t))}</div>`:''}
    ${done?`<div style="margin-top:6px">${t('medDone')}</div>`:`<div style="margin-top:6px">${t('medNext')}: <b style="color:var(--med)">${dueText(c)}</b></div>
      ${courseLocked(c) ? `<div class="btn block" aria-disabled="true" style="background:var(--soft);color:#3aa883;text-align:center;cursor:default">✅ ${t('medGivenAt').replace('{t}',hm(last.t))}</div>`
        : `<button class="btn block" data-give="${c.id}" style="background:#3aa883">${t('giveNow')}</button>`}`}
    <details class="small muted" style="margin-top:10px"><summary>${t('medAll')}</summary>${d.map((x,i)=>`${i+1}. ${new Date(x.t).toLocaleDateString(loc(),{weekday:'short'})} ${hm(x.t)}${x.by?' · '+esc(whoName(x.by)):''}`).join('<br>')||'—'}
      <div><button class="small" data-stop="${c.id}" style="color:#e45b5b;margin-top:8px">${t('medStop')}</button></div></details>
  </div>`;
}
function openMeds(){
  const list = courses().sort((a,b)=>(courseDone(a)?1:0)-(courseDone(b)?1:0) || courseNext(a)-courseNext(b));
  openSheet(`<h2>💊 ${t('meds')}</h2>${list.map(courseCard).join('')}
    <button class="btn block" id="mcAdd">${t('medAdd')}</button>
    <button class="btn ghost block" id="mcOnce">${t('medOnce')}</button>`, () => {
    sheet.dataset.kind = 'meds';
    $('#mcAdd').onclick = openAddCourse;
    $('#mcOnce').onclick = () => openNew('med', true);
    sheet.querySelectorAll('[data-give]').forEach(b=>b.onclick=()=>{ const c=S.records[b.dataset.give]; if(courseLocked(c)) return openMeds();
      put({id:uid(), kind:'entry', type:'med', t:Date.now(), data:{name:c.name, dose:c.dose, course:c.id}}); toast(t('saved')); openMeds(); });
    sheet.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>{ if(confirm(t('medStopQ'))){ put({...S.records[b.dataset.stop], stopped:true}); openMeds(); } });
  });
}
function openAddCourse(){
  const n=new Date();
  openSheet(`<h2>💊 ${t('medNew')}</h2>
    <label>${t('medName')}</label><input id="mcN">
    <label>${t('dose')}</label><input id="mcD">
    <div class="row"><div><label>${t('medEvery')}</label><select id="mcE">${[4,6,8,12,24].map(x=>`<option ${x===8?'selected':''}>${x}</option>`).join('')}</select></div>
      <div><label>${t('medDays')}</label><input id="mcK" type="number" min="1" max="60" value="5" inputmode="numeric"></div></div>
    <label>${t('medFirst')}</label><input id="mcT" type="datetime-local" value="${toLocalInput(n)}">
    <button class="btn block" id="mcSave">${t('save')}</button><button class="btn ghost block" id="mcBack">${t('back')}</button>`, () => {
    $('#mcBack').onclick = openMeds;
    $('#mcSave').onclick = () => { const name=$('#mcN').value.trim(), dose=$('#mcD').value.trim(); if(!name) return;
      put({id:'mc-'+uid(), kind:'medcourse', name, dose, every:+$('#mcE').value, days:Math.max(1, +$('#mcK').value||1), start:fromLocalInput($('#mcT').value)});
      toast(t('saved')); openMeds(); };
  });
}

// ---------- children ----------
function switchChild(id){
  S.cur = id; persist(); chatLog = JSON.parse(localStorage.getItem(chatKey())||'[]');
  if(!bg.hidden) closeSheet(); else render();
}
function openChildren(){
  const list = children();
  openSheet(`<h2>👶🏻 ${t('children')}</h2><div class="card" style="padding:4px 12px">${list.map(c=>{
      const prev=S.cur; S.cur=c.id; const age=ageText(); S.cur=prev;
      return `<button class="list-btn" data-kid="${c.id}"><span>${c.id===S.cur?'✅ ':''}<b>${esc(c.name||t('baby'))}</b> <span class="small muted">${esc(age)}</span></span><span>${c.sex==='m'?'👦🏻':c.sex==='f'?'👧🏻':'👶🏻'}</span></button>`; }).join('')}</div>
    ${S.role!=='viewer'?`<button class="btn block" id="kidAdd">${t('addChild')}</button>`:''}`, () => {
    sheet.querySelectorAll('[data-kid]').forEach(b=>b.onclick=()=>switchChild(b.dataset.kid));
    const a=$('#kidAdd'); if(a) a.onclick=()=>openChildForm();
  });
}
// New child, or the first-run setup of the default child when it has no name yet.
function openChildForm(first){
  let sex = first ? (profile().sex||'') : '';
  openSheet(`<h2>👶🏻 ${t(first?'welcome':'newChild')}</h2>
    <label>${t('babyName')}</label><input id="kN" maxlength="30" value="${first?esc(profile().name):''}">
    <label>${t('birth')}</label><input id="kB" type="date" value="${first?esc(profile().birth):''}">
    <label>${t('sex')}</label><div class="seg" id="kS">${['f','m'].map(x=>`<button data-ks="${x}" class="${sex===x?'on':''}">${t(x==='f'?'girl':'boy')}</button>`).join('')}</div>
    <div class="small muted" style="margin-top:6px">${t('sexNote')}</div>
    <button class="btn block" id="kSave">${t(first?'start2':'save')}</button>`, () => {
    sheet.querySelectorAll('[data-ks]').forEach(b=>b.onclick=()=>{ sex=b.dataset.ks; sheet.querySelectorAll('[data-ks]').forEach(x=>x.classList.toggle('on', x===b)); });
    $('#kSave').onclick=()=>{
      const name=$('#kN').value.trim(), birth=$('#kB').value; if(!name || !birth) return;
      if(first){ put({...profile(), name, birth, sex}); closeSheet(); return; }
      const id='profile-'+uid();
      put({id, kind:'profile', name, birth, sex, feedInterval:2.5, created:Date.now()});
      put({id:'timers@'+id, kind:'timers', breast:null, sleep:null, pump:null, tummy:null});
      switchChild(id);
    };
  });
}
$('.baby').addEventListener('click', () => children().length>1 ? openChildren() : (tab='settings', render()));

// ---------- boot ----------
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
if(S.family && !S.auth) S.family = null; // family-code era state: sign in instead
readInviteFromUrl();
window.addEventListener('hashchange', () => { readInviteFromUrl(); tryPendingJoin(); });
persist(); render(); sync().then(()=>{ morningSummary(); if(S.family) askWho(); }); refreshPush();
if(S.pendingJoin) setTimeout(tryPendingJoin, 300);
else if(!profile().name && !S.family) setTimeout(()=>openChildForm(true), 300);
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') setTimeout(()=>morningSummary(), 3000); });
