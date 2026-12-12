/* Masculine wording for boys. app.js uses these keys instead of the default (feminine) ones when the
   current child is a boy. Loaded before app.js. */
'use strict';
const T_M = {
  ar: {
    sleeping:'نايم', awake:'صاحي من', medGivenAt:'انعطى {t}', giveNow:'أعطيته الحين ✅', givenBy:'✅ أعطاه {w} {t}',
    fmLearn:'من رضعاته', fmAutoD:'تتغير تلقائياً مع عمره: {h} ساعة الحين.', fmLearnD:'متوسط الفترة بين رضعاته في آخر ٣ أيام: {h} ساعة الحين.',
    napWindow:'فترة الصحيان المناسبة لعمره {a}', pctl:'أعلى من {p}% من الأولاد بعمره', whoNote:'الخطوط: معدلات منظمة الصحة العالمية للأولاد (٣٪، ٥٠٪، ٩٧٪).',
    askSub:'مساعد ذكي يجاوب من سجله', alFeverUrgent:'حرارة {c}° وعمره أقل من ٣ شهور. تواصل مع الطبيب أو الطوارئ الحين.',
    alFever:'حرارة {c}° في آخر ٢٤ ساعة. راقبه، وإذا استمرت أو معها أعراض ثانية كلّم الطبيب.',
    alWet:'سجلت {n} حفاظات مبللة بس في آخر ٢٤ ساعة. المعتاد ٦ أو أكثر بعد أول أسبوع، تأكد إنه يرضع كفاية.',
    sugg1:'هل رضاعته كافية؟', sugg2:'كيف نومه هالأسبوع؟', sugg3:'وش أتوقع في عمره الحين؟'
  },
  en: {
    fellAsleep:'When did he fall asleep?', wokeUp:'When did he wake up?', fmLearn:'From his feeds',
    fmAutoD:'Changes automatically with his age: {h} h now.', fmLearnD:'Average gap between his feeds over the last 3 days: {h} h now.',
    napWindow:'Wake window for his age {a}', pctl:'Above {p}% of boys his age', whoNote:'Lines: WHO standards for boys (3%, 50%, 97%).',
    askSub:'Smart assistant that reads his log', alFeverUrgent:'Temperature {c}° and he is under 3 months. Contact your doctor or ER now.',
    alWet:'Only {n} wet diapers logged in the last 24h. 6+ is typical after the first week; check he is feeding enough.',
    sugg1:'Is he feeding enough?', sugg2:'How is his sleep this week?', sugg3:'What should I expect at his age?'
  }
};
// Milestones for boys, Arabic (English milestone names are already neutral except 'name').
const MS_M_AR = {
  head:'يرفع راسه وهو على بطنه', laugh:'يضحك بصوت', reach:'يمد يده للألعاب', rollTB:'يتقلب من بطنه لظهره', rollBT:'يتقلب من ظهره لبطنه',
  sit:'يجلس بدون سند', babble:'يبربر (با با، ما ما)', name:'يلتفت لما يسمع اسمه', crawl:'يحبي', stand:'يوقف وهو ماسك شي',
  pincer:'يمسك الأشياء الصغيرة بإصبعين', wave:'يسوي باي باي', cruise:'يمشي وهو ماسك الأثاث', point:'يأشر على الأشياء',
  walk:'يمشي لحاله كويس', words:'يقول كذا كلمة', coo:'يصدر أصوات (مناغاة)'
};
const MS_M_EN = { name:'Responds to his name' };
const EXPECT_M = {
  ar:['أول شهر: نوم كثير ورضعات كل ٢-٣ ساعات. يشوف الوجوه القريبة وينتبه للأصوات. الكثير من الحضن والتلامس يطمّنه.',
      'يبدأ يبتسم لكم ويناغي. يرفع راسه شوي على بطنه. الصحيان يطول تدريجياً.',
      'يتابع الأشياء بعيونه ويضحك أحياناً. وقت البطن يقوّي رقبته. ممكن يبدأ نومه الليلي يطول.',
      'يمسك الألعاب ويحطها في فمه ويضحك بصوت. ممكن يتغير نومه مؤقتاً (تراجع ٤ شهور).',
      'يتقلب ويمد يده لكل شي. يستمتع باللعب معكم ويعرف وجوه أهله.',
      'يتقلب في الاتجاهين ويجلس بمساعدة. بداية الأكل الصلب بعد استشارة الطبيب.',
      'يجلس لحاله تقريباً ويبربر. ممكن يبدأ قلق الغرباء.',
      'يحاول يحبي وينقل الأشياء من يد ليد. يفهم كلمة "لا" أحياناً.',
      'يحبي ويوقف وهو ماسك. انتبهوا للأمان في البيت.',
      'يمسك الأشياء الصغيرة بإصبعين ويسوي باي باي. يحب الألعاب المتكررة مثل الاستغماية.',
      'يمشي ماسك الأثاث وممكن يقول أول كلمة.',
      'يقلّدكم ويفهم كلمات بسيطة. ممكن ياخذ أول خطوات.',
      'سنة كاملة! أغلب الأولاد يبدون يمشون بين ١٢ و١٥ شهر، وكل طفل له وقته.'],
  en:['First month: lots of sleep and feeds every 2–3 hours. He watches nearby faces and turns to sounds. Plenty of cuddles help him feel safe.',
      'He starts smiling at you and cooing, and lifts his head a little on his tummy. Awake times slowly get longer.',
      'He follows objects with his eyes and may laugh. Tummy time builds neck strength. Night sleep may start to stretch.',
      'He grabs toys, mouths them and laughs out loud. Sleep may change for a while (the 4-month regression).',
      'He rolls and reaches for everything, enjoys playing with you and knows family faces.',
      'Rolls both ways and sits with help. Solids can start after checking with your doctor.',
      'Sits mostly alone and babbles. Stranger anxiety may begin.',
      'Tries to crawl and passes things between hands. May understand "no" sometimes.',
      'Crawls and pulls to stand. Time to baby-proof the house.',
      'Pincer grasp and waving bye-bye. Loves repetitive games like peekaboo.',
      'Cruises along furniture and may say a first word.',
      'Copies you and understands simple words. First steps may come.',
      'One year! Most boys start walking between 12 and 15 months, and every child has his own pace.']
};

// Strings for children (switcher, add child, sex).
const T_KIDS = {
  ar: { children:'الأطفال', addChild:'➕ إضافة طفل', newChild:'طفل جديد', sex:'الجنس', girl:'بنت', boy:'ولد',
        delChild:'حذف هذا الطفل', delChildQ:'تبي تحذف {x}؟ تسجيلاته تختفي من التطبيق.', welcome:'أهلاً! عرّفنا على البيبي', start2:'ابدأ',
        sexNote:'نستخدمه لمنحنيات النمو (منظمة الصحة العالمية) وصياغة الكلام.' },
  en: { children:'Children', addChild:'➕ Add a child', newChild:'New child', sex:'Sex', girl:'Girl', boy:'Boy',
        delChild:'Delete this child', delChildQ:'Delete {x}? Their log disappears from the app.', welcome:'Welcome! Tell us about your baby', start2:'Start',
        sexNote:'Used for WHO growth curves and wording.' }
};
