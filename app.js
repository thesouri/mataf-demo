(() => {
  const language = document.documentElement.lang;
  const types = {
    project: 'contact/#project-form',
    career: 'ham-madar/#career-form',
    newsletter: '',
  };
  const labels = {
    fa: ['ثبت نمایشی','اطلاعات فقط در همین نشست مرورگر ثبت می‌شود و به مطاف ارسال نمی‌شود. فایل پیوست ذخیره نمی‌شود.','ثبت نمایشی انجام نشد. دوباره تلاش کن.','درخواست پروژه ثبت شد','درخواست همکاری ثبت شد','عضویت در خبرنامه ثبت شد','کد پیگیری نمایشی','رسید نمایشی پیدا نشد','برای دریافت رسید، فرم را در همین مرورگر تکمیل کن.','بازگشت به فرم','صفحه اصلی'],
    en: ['Demo submission','Data stays in this browser session and is not sent to Mataf. Attachments are not saved.','The demo submission could not be saved. Try again.','Project request recorded','Collaboration request recorded','Newsletter signup recorded','Demo reference','Demo receipt not found','Submit the form in this browser to receive a receipt.','Back to the form','Homepage'],
    ar: ['إرسال تجريبي','تبقى المعلومات في جلسة المتصفح ولا تُرسل إلى مطاف. لا تُحفظ المرفقات.','تعذّر حفظ الطلب التجريبي. حاول مجدداً.','تم تسجيل طلب المشروع','تم تسجيل طلب التعاون','تم تسجيل الاشتراك في النشرة','الرقم المرجعي التجريبي','لم يتم العثور على الإيصال التجريبي','أرسل النموذج في هذا المتصفح للحصول على إيصال.','العودة إلى النموذج','الصفحة الرئيسية'],
    ru: ['Демонстрационная отправка','Данные остаются в текущей сессии браузера и не отправляются в Mataf. Вложения не сохраняются.','Не удалось сохранить демозапись. Попробуйте ещё раз.','Заявка на проект записана','Заявка на сотрудничество записана','Подписка на рассылку записана','Демонстрационный номер','Демонстрационная квитанция не найдена','Отправьте форму в этом браузере, чтобы получить квитанцию.','Вернуться к форме','Главная'],
  };
  const confirmation = {
    fa: {
      project: 'از اینکه مسئله کسب‌وکارت را با مطاف در میان گذاشتی، ممنونیم. همکاران ما ظرف یک روز کاری با تو تماس می‌گیرند تا درباره مسئله و قدم بعدی گفت‌وگو کنیم.',
      career: 'ممنونیم که برای هم‌مدار شدن با مطاف درخواست دادی. رزومه‌ات را بررسی می‌کنیم و در بانک رزومه مطاف نگه می‌داریم. اگر فرصتی متناسب با تخصص و تجربه‌ات پیش بیاید، برای گفت‌وگو با تو تماس می‌گیریم.',
      newsletter: 'خوشحالیم که به جمع خوانندگان مطاف پیوستی. در خبرنامه، تازه‌های مطاف و مطالبی درباره بازاریابی و رشد برند را با تو به اشتراک می‌گذاریم.',
      demo: 'این پیام، نمونه نسخه عملیاتی است. ثبت فعلی فقط در همین نشست مرورگر انجام شده است.',
    },
    en: {
      project: 'Thanks for sharing your business challenge with Mataf. Our team will contact you within one business day to discuss your challenge and the next step.',
      career: 'Thanks for your interest in working with Mataf. We’ll review your résumé and keep it in our talent pool. If an opportunity matches your skills and experience, we’ll reach out for a conversation.',
      newsletter: 'Welcome to the Mataf newsletter. We’ll share news from Mataf and reading on marketing and brand growth.',
      demo: 'This is a preview of the production message. This submission was saved in the current browser session only.',
    },
    ar: {
      project: 'شكراً لمشاركة تحدّي أعمالك مع مطاف. سيتواصل معك فريقنا خلال يوم عمل واحد لمناقشة التحدّي والخطوة التالية.',
      career: 'شكراً لاهتمامك بالعمل مع مطاف. سنراجع سيرتك الذاتية ونحتفظ بها في قاعدة بيانات المرشحين. إذا توفرت فرصة تناسب مهاراتك وخبرتك، سنتواصل معك للحديث عنها.',
      newsletter: 'أهلاً بك في نشرة مطاف. سنشارك معك أخبارنا ومواد عن التسويق ونمو العلامات التجارية.',
      demo: 'هذا نموذج للرسالة في النسخة التشغيلية. حُفظ هذا الطلب في جلسة المتصفح الحالية فقط.',
    },
    ru: {
      project: 'Спасибо, что рассказали Mataf о задаче вашего бизнеса. Наша команда свяжется с вами в течение одного рабочего дня, чтобы обсудить задачу и следующий шаг.',
      career: 'Спасибо за интерес к сотрудничеству с Mataf. Мы рассмотрим ваше резюме и сохраним его в базе кандидатов. Если появится возможность, подходящая вашему опыту и навыкам, мы свяжемся с вами.',
      newsletter: 'Добро пожаловать в рассылку Mataf. Мы поделимся новостями агентства и материалами о маркетинге и росте брендов.',
      demo: 'Это пример сообщения для рабочей версии. Текущая запись сохранена только в этой сессии браузера.',
    },
  };
  const keyFor = type => 'mataf.demo.receipt.' + type;
  const formCopy = labels[language] || labels.fa;

  function notice(form) {
    const note = document.createElement('p');
    note.className = 'form-note';
    note.textContent = formCopy[1];
    form.prepend(note);
  }

  function submit(type, form, status, extra = {}) {
    try {
      const fields = [...new FormData(form)].filter(([name, value]) =>
        typeof value === 'string' && !(type === 'project' && extra.route !== 'service' && name === 'services'));
      const reference = 'MTF-' + crypto.randomUUID().slice(0, 8).toUpperCase();
      sessionStorage.setItem(keyFor(type), JSON.stringify({
        reference, fields, extra, submittedAt: new Date().toISOString(),
      }));
      const params = new URLSearchParams({form: type, lang: language});
      location.assign('/mataf-demo/success/?' + params + '#' + reference);
    } catch {
      if (status) {
        status.textContent = formCopy[2];
        status.tabIndex = -1;
        status.focus();
      }
    }
  }

  window.MatafDemoForms = {notice, submit};

  const receipt = document.querySelector('[data-demo-receipt]');
  if (!receipt) return;
  const params = new URLSearchParams(location.search);
  const preferred = params.get('lang');
  const lang = Object.hasOwn(labels, preferred) ? preferred : 'fa';
  const copy = labels[lang];
  const type = params.get('form');
  const prefix = '/mataf-demo/' + (lang === 'fa' ? '' : lang + '/');
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' || lang === 'ar' ? 'rtl' : 'ltr';
  let record;
  if (Object.hasOwn(types, type)) {
    try { record = JSON.parse(sessionStorage.getItem(keyFor(type))); } catch {}
  }
  const confirmed = Boolean(record?.reference && '#' + record.reference === location.hash);
  const meeting = confirmed && type === 'project' && record.extra?.mode === 'meeting';
  const meetingTitles = {
    fa: 'درخواست مشاوره ثبت شد',
    en: 'Consultation request recorded',
    ar: 'تم تسجيل طلب الاستشارة',
    ru: 'Заявка на консультацию записана',
  };
  const heading = meeting ? meetingTitles[lang] :
    confirmed ? copy[3 + Object.keys(types).indexOf(type)] : copy[7];
  document.title = heading + ' | Mataf';
  receipt.querySelector('.receipt-kicker').textContent = copy[0];
  receipt.querySelector('h1').textContent = heading;
  receipt.querySelector('.receipt-description').textContent = confirmed ? confirmation[lang][type] : copy[8];
  const demoNotice = receipt.querySelector('.receipt-demo-notice');
  if (confirmed) {
    demoNotice.textContent = confirmation[lang].demo;
    demoNotice.hidden = false;
    const art = receipt.querySelector('.receipt-art');
    art.querySelector('img').src = '/mataf-demo/a/' + {
      project: 'collaboration-final-noir.webp',
      career: 'careers-noir.webp',
      newsletter: 'academy-campus-v2-noir.webp',
    }[type];
    art.hidden = false;
  }
  const referenceBlock = receipt.querySelector('.receipt-reference');
  if (confirmed && type === 'project') {
    referenceBlock.hidden = false;
    referenceBlock.querySelector('span').textContent = copy[6];
    referenceBlock.querySelector('bdi').textContent = record.reference;
  }
  const back = receipt.querySelector('.receipt-back');
  back.href = prefix + (Object.hasOwn(types, type) ? types[type] : '');
  back.textContent = type === 'newsletter' ? copy[10] : copy[9];
  const home = receipt.querySelector('.receipt-home');
  home.href = prefix;
  home.textContent = copy[10];
  home.hidden = type === 'newsletter';
  receipt.hidden = false;
})();

(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('.menu-btn');
const menuLabels=({fa:['باز کردن منو','بستن منو'],en:['Open menu','Close menu'],ar:['افتح القائمة','أغلق القائمة'],ru:['Открыть меню','Закрыть меню']})[document.documentElement.lang];
if(menu && menuLabels){
  const nav=$('.head .links');
  if(nav){nav.id ||= 'main-navigation';menu.setAttribute('aria-controls',nav.id);}
  function setMenu(open){
    document.body.classList.toggle('menu-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',menuLabels[Number(open)]);
    menu.textContent=open?'×':'☰';
  }
  setMenu(false);
  menu.addEventListener('click',()=>setMenu(!document.body.classList.contains('menu-open')));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&document.body.classList.contains('menu-open')){setMenu(false);menu.focus();}
  });
  $$('.links a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
}
const portalLabel=({en:'Client portal (Persian)',ar:'بوابة العملاء (بالفارسية)',ru:'Кабинет клиента (на персидском)'})[document.documentElement.lang];
if(portalLabel)$$('.head a[href="/mataf-demo/portal/"]').forEach(link=>{link.textContent=portalLabel;link.setAttribute('hreflang','fa');});

const progress=$('#scroll-progress');document.addEventListener('scroll',()=>{let h=document.documentElement;if(progress)progress.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const serviceList=$('#service-list');
if(serviceList){
  const filters=$$('[data-filter]',serviceList), rows=$$('[data-khan]',serviceList);
  const query=$('#service-query',serviceList), empty=$('#service-empty',serviceList);
  const normalize=value=>value.toLocaleLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,' ').replace(/\s+/g,' ').trim();
  const labels=rows.map(row=>normalize(row.textContent));
  let group='all';
  function renderServices(){
    const words=normalize(query?.value||'').split(' ').filter(Boolean);
    let shown=0;
    rows.forEach((row,index)=>{
      row.hidden=(group!=='all'&&row.dataset.khan!==group)||!words.every(word=>labels[index].includes(word));
      if(!row.hidden)shown++;
    });
    if(empty)empty.hidden=shown!==0;
  }
  filters.forEach(button=>button.addEventListener('click',()=>{
    group=button.dataset.filter;
    filters.forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button));});
    renderServices();
    const url=new URL(location.href);
    if(group==='all')url.searchParams.delete('khan');else url.searchParams.set('khan',group);
    history.replaceState(null,'',url.pathname+url.search+url.hash);
    $$('[data-language]').forEach(anchor=>{
      const target=new URL(anchor.href);
      if(group==='all')target.searchParams.delete('khan');else target.searchParams.set('khan',group);
      anchor.href=target.href;
    });
  }));
  if(query){
    query.closest('.service-search').hidden=false;
    query.addEventListener('input',renderServices);
  }
  $('[data-clear-services]',serviceList.parentElement)?.addEventListener('click',()=>{
    if(query)query.value='';
    filters.find(button=>button.dataset.filter==='all')?.click();
    query?.focus();
  });
  const requested=new URLSearchParams(location.search).get('khan');
  filters.find(button=>button.dataset.filter===requested)?.click();
}
const prismScene = $('[data-prism-scene]');
if (prismScene && matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  let sceneBounds;
  prismScene.addEventListener('pointerenter', () => {
    sceneBounds = prismScene.getBoundingClientRect();
  });
  prismScene.addEventListener('pointermove', event => {
    if (!sceneBounds) return;
    const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
    const x = (event.clientX - sceneBounds.left) / sceneBounds.width - .5;
    const y = (event.clientY - sceneBounds.top) / sceneBounds.height - .5;
    prismScene.style.setProperty('--shift-x', `${(x * direction * 24).toFixed(1)}px`);
    prismScene.style.setProperty('--shift-y', `${(y * 20).toFixed(1)}px`);
  });
  prismScene.addEventListener('pointerleave', () => {
    sceneBounds = null;
    prismScene.style.removeProperty('--shift-x');
    prismScene.style.removeProperty('--shift-y');
  });
}
const career=$('#career-form');
if(career) window.MatafDemoForms.notice(career);
if(career)career.addEventListener('submit', event => {
  event.preventDefault();
  const status = $('#career-status');
  window.MatafDemoForms.submit('career', career, status);
});

})();


(() => {
  const footer = document.querySelector('.footer');
  const top = footer?.querySelector('.footer-top');
  const brand = top?.querySelector(':scope > div:first-child');
  const bottom = footer?.querySelector('.footer-bottom');
  if (!brand?.querySelector('.footer-brand') || !bottom) return;

  const lang = document.documentElement.lang.split('-')[0];
  const translations = {
    fa: {
      titles: ['خدمات مطاف', 'منابع و بینش', 'درباره مطاف', 'راه‌های ارتباطی'],
      links: ['استراتژی و برند','کمپین و ارتباطات','دیجیتال و رشد','همه خدمات','رصدخانه','خردنامه','درباره ما','نمونه‌کارها','هم‌مدار | همکاری با مطاف','مسئولیت اجتماعی','درخواست بررسی پروژه','درخواست جلسه آشنایی','سیاست‌های حریم خصوصی'],
      summary: 'آژانس بازاریابی، ارتباطات و تبلیغات؛ از شناخت مسئله تا اجرا و سنجش.',
      contact: 'از مسئله کسب‌وکارت بگو تا مسیر رشد را با هم پیدا کنیم.',
      media: 'پژواک مطاف', contactLabels: ['ایمیل','تلفن'], iran: 'ایران', uae: 'امارات', whatsapp: 'پیام در واتس‌اپ',
      addressTitle: 'نشانی', address: 'تهران، تجریش، فرمانیه، خیابان پاسداران، کوچه نهال، پلاک ۴۹۷، طبقه همکف', postal: 'کدپستی ۱۹۵۷۹۱۳۳۱۱',

      newsletter: ["خبرنامه مطاف", "تحلیل‌های رصدخانه، مطالب خردنامه و تجربه‌های بازاریابی ساحل و دریا.", "نشانی ایمیل", "عضویت", "عضویت آنلاین در حال حاضر در دسترس نیست."], talk: "هم‌صحبتی مطاف",
    },
    en: {
      titles: ['Services', 'Insights & learning', 'About Mataf', 'Get in touch'],
      links: ['Strategy & brand','Campaigns & communications','Digital & growth','All services','Observatory','Academy','About us','Selected work','Ham-Madar | Work with us','Social responsibility','Discuss a project','Request an introductory meeting','Privacy Policies'],
      summary: 'From business insight to coordinated marketing and measurable delivery.',
      contact: 'Tell us about your business challenge, and together we’ll explore the right path to growth.',
      media: 'Mataf Echo', contactLabels: ['Email','Phone'], iran: 'Iran', uae: 'UAE', whatsapp: 'Message on WhatsApp',
      addressTitle: 'Address', address: 'Ground floor, No. 497, Nahal Alley, Pasdaran Street, Farmanieh, Tajrish, Tehran', postal: 'Postal code 1957913311',

      newsletter: ["Mataf newsletter", "Market analysis, practical resources, and lessons from marine and coastal marketing.", "Email address", "Subscribe", "Online subscription is currently unavailable."], talk: "Talk to Mataf",
    },
    ar: {
      titles: ['الخدمات', 'المعرفة والتعلّم', 'عن مطاف', 'تواصل معنا'],
      links: ['الاستراتيجية والعلامة','الحملات والاتصالات','الرقمي والنمو','جميع الخدمات','المرصد','الأكاديمية','من نحن','مختارات من أعمالنا','هم‌مدار | تعاون معنا','المسؤولية الاجتماعية','ناقش مشروعك','اطلب اجتماعاً تعارفياً','سياسات الخصوصية'],
      summary: 'وكالة تسويق واتصالات وإعلان، من فهم تحدي الأعمال إلى التنفيذ والقياس.',
      contact: 'شاركنا تحدّي أعمالك لنبحث معاً عن المسار الأنسب للنمو.',
      media: 'صدى مطاف', contactLabels: ['البريد الإلكتروني','الهاتف'], iran: 'إيران', uae: 'الإمارات', whatsapp: 'راسلنا عبر واتساب',
      addressTitle: 'العنوان', address: 'طهران، تجريش، فرمانية، شارع باسداران، زقاق نهال، رقم ٤٩٧، الطابق الأرضي', postal: 'الرمز البريدي ١٩٥٧٩١٣٣١١',

      newsletter: ["نشرة مطاف", "تحليلات السوق وموارد عملية ودروس من التسويق البحري والساحلي.", "البريد الإلكتروني", "اشتراك", "الاشتراك عبر الموقع غير متاح حالياً."], talk: "تحدّث مع مطاف",
    },
    ru: {
      titles: ['Услуги', 'Аналитика и обучение', 'О Mataf', 'Связаться с нами'],
      links: ['Стратегия и бренд','Кампании и коммуникации','Диджитал и рост','Все услуги','Обсерватория','Академия','О нас','Избранные проекты','Ham-Madar | Сотрудничество','Социальная ответственность','Обсудить проект','Запросить ознакомительную встречу','Политика конфиденциальности'],
      summary: 'Маркетинг, коммуникации и реклама: от задачи до реализации и оценки.',
      contact: 'Расскажите о задаче вашего бизнеса, и вместе мы найдём путь к росту.',
      media: 'Эхо Mataf', contactLabels: ['Электронная почта','Телефон'], iran: 'Иран', uae: 'ОАЭ', whatsapp: 'Написать в WhatsApp',
      addressTitle: 'Адрес', address: 'Тегеран, Таджриш, Фармание, ул. Пасдаран, пер. Нахаль, дом 497, первый этаж', postal: 'Почтовый индекс 1957913311',

      newsletter: ["Рассылка Mataf", "Аналитика рынка, практические материалы и опыт морского и прибрежного маркетинга.", "Адрес электронной почты", "Подписаться", "Подписка на сайте пока недоступна."], talk: "Связаться с Mataf",
    },
  };
  const labels = translations[lang] || translations.fa;
  const root = '/mataf-demo/';
  const local = lang in translations && lang !== 'fa' ? root + lang + '/' : root;
  const paths = [
    'services/?khan=create#service-list', 'services/?khan=influence#service-list', 'services/?khan=growth#service-list', 'services/',
    'observatory/', 'academy/', 'about/', 'work/', 'ham-madar/', 'social-responsibility/',
    'contact/', 'contact/?mode=meeting', 'privacy/', 'media/', 'connect/',
  ];

  function link(index) {
    const anchor = document.createElement('a');
    anchor.href = local + paths[index];
    anchor.textContent = index === 14 ? labels.talk : index === 13 ? labels.media : labels.links[index];
    return anchor;
  }

  const sheet = document.querySelector('link[href^="/mataf-demo/footer.css"]') || document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = root + 'footer.css?v=brand-review-1';
  if (!sheet.isConnected) document.head.append(sheet);

  brand.classList.add('footer-intro');
  const summary = brand.querySelector('p:not(.brand-tagline)');
  if (summary) {
    summary.textContent = labels.summary;
    summary.classList.add('footer-summary');
  }
  const tagline = brand.querySelector('.brand-tagline');
  if (lang === 'fa' && tagline) {
    tagline.textContent = 'برندها در حرکت';
    tagline.lang = 'fa';
    tagline.dir = 'rtl';
  }
  footer.id ||= 'bottom';
  const social = brand.querySelector('.social-links');
  if (social) {
    social.querySelector('[aria-label="YouTube"]')?.remove();
    const whatsapp = social.querySelector('button[aria-label="WhatsApp"]');
    if (whatsapp) {
      const anchor = document.createElement('a');
      anchor.href = 'https://wa.me/971509877402';
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.setAttribute('aria-label', 'WhatsApp');
      anchor.append(...whatsapp.childNodes);
      whatsapp.replaceWith(anchor);
    }
    const pending = {
      X: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.5 5.5 22H2.3l7.3-8.4L1.9 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z"/></svg>',
      Bale: '<img src="/mataf-demo/a/bale-mark.svg" width="22" height="22" alt="">',
    };
    for (const [name, icon] of Object.entries(pending)) {
      if (social.querySelector('[aria-label="' + name + '"]')) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = true;
      button.title = name;
      button.setAttribute('aria-label', name);
      button.innerHTML = icon;
      social.append(button);
    }
  }

  function contactDetails() {
    const list = document.createElement('ul');
    list.className = 'mataf-contact-details';
    const contacts = [
      ['mailto:info@marcommataf.com', 'info@marcommataf.com'],
      ['tel:+989122103902', '+989122103902'],
      ['https://wa.me/971509877402', '+971509877402'],
    ];
    contacts.forEach(([href, value], index) => {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = href;
      const country = index === 1 ? labels.iran : index === 2 ? labels.uae : '';
      const action = index === 2 ? labels.whatsapp : labels.contactLabels[index];
      anchor.setAttribute('aria-label', [action, country, value].filter(Boolean).join(' '));
      if (index === 1) {
        const flag = document.createElement('span');
        flag.className = 'iran-flag';
        flag.setAttribute('aria-hidden', 'true');
        flag.title = labels.iran;
        flag.innerHTML = '<svg viewBox="0 0 30 18" focusable="false"><path fill="#239f40" d="M0 0h30v6H0z"/><path fill="#fff" d="M0 6h30v6H0z"/><path fill="#da0000" d="M0 12h30v6H0z"/><path d="M15 7v4m-1.6-3.7c-1 1.5-.2 3.2 1.6 3.8 1.8-.6 2.6-2.3 1.6-3.8" fill="none" stroke="#da0000" stroke-width=".8" stroke-linecap="round"/></svg>';
        anchor.append(flag);
      }
      if (index === 2) {
        const flag = document.createElement('span');
        flag.className = 'iran-flag';
        flag.setAttribute('aria-hidden', 'true');
        flag.title = labels.uae;
        flag.innerHTML = '<svg viewBox="0 0 30 18" focusable="false"><path fill="#00732f" d="M0 0h30v6H0z"/><path fill="#fff" d="M0 6h30v6H0z"/><path fill="#000" d="M0 12h30v6H0z"/><path fill="#f00" d="M0 0h8v18H0z"/></svg>';
        anchor.append(flag);
        anchor.classList.add('mataf-whatsapp');
      }
      const details = document.createElement('span');
      if (index === 2) {
        const label = document.createElement('span');
        label.className = 'mataf-whatsapp-label';
        label.textContent = labels.whatsapp;
        details.append(label);
      }
      const text = document.createElement('bdi');
      text.dir = 'ltr';
      text.textContent = value;
      details.append(text);
      anchor.append(details);
      item.append(anchor);
      list.append(item);
    });
    return list;
  }
  const directContact = document.querySelector('[data-connect-details]');
  directContact?.append(contactDetails());

  const groups = [[0, 1, 2, 3], [4, 5], [6, 12, 7, 8, 9, 13], [14, 10, 11]];
  const columns = groups.map((indices, index) => {
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', labels.titles[index]);
    const heading = document.createElement('h3');
    heading.textContent = labels.titles[index];
    nav.append(heading);
    if (index === 3) {
      const intro = document.createElement('p');
      intro.textContent = labels.contact;
      nav.append(intro);
    }
    const list = document.createElement('ul');
    for (const id of indices) {
      const item = document.createElement('li');
      const anchor = link(id);
      if (id === 14) anchor.classList.add('footer-contact-entry');
      if (id === 10) anchor.classList.add('footer-primary');
      item.append(anchor);
      list.append(item);
    }
    nav.append(list);
    if (index === 3) {
      const address = document.createElement('address');
      address.className = 'footer-address';
      const title = document.createElement('strong');
      title.textContent = labels.addressTitle;
      const street = document.createElement('span');
      street.textContent = labels.address;
      const postal = document.createElement('span');
      postal.textContent = labels.postal;
      address.append(title, street, postal);
      nav.append(address);
      if (social) nav.append(social);
      nav.append(contactDetails());
    }
    return nav;
  });

  const trustLabels = {
    fa: ['نماد اعتماد الکترونیکی', 'منقضی'],
    en: ['Electronic trust mark', 'Expired'],
    ar: ['علامة الثقة الإلكترونية', 'منتهي الصلاحية'],
    ru: ['Знак электронного доверия', 'Срок истёк'],
  };
  const [trustName, trustStatus] = trustLabels[lang] || trustLabels.fa;
  const trust = document.createElement('div');
  trust.className = 'footer-trust';
  const seal = document.createElement('div');
  seal.className = 'footer-trust-seal';
  const mark = document.createElement('img');
  mark.src = root + 'a/enamad-mark.png';
  mark.alt = trustName;
  mark.width = 328;
  mark.height = 244;
  const status = document.createElement('span');
  status.className = 'footer-trust-status';
  status.textContent = trustStatus;
  seal.append(mark, status);
  const caption = document.createElement('span');
  caption.className = 'footer-trust-caption';
  caption.textContent = trustName;
  trust.append(seal, caption);
  brand.append(trust);

  top.replaceChildren(brand, ...columns);


  const [newsTitle, newsDescription, emailLabel, subscribe] = labels.newsletter;
  const newsletter = document.createElement('section');
  newsletter.className = 'footer-newsletter';
  newsletter.setAttribute('aria-labelledby', 'footer-newsletter-title');
  newsletter.innerHTML = '<div><h3 id="footer-newsletter-title"></h3><p></p></div><form method="post"><label for="footer-newsletter-email"></label><div class="newsletter-fields"><input id="footer-newsletter-email" name="email" type="email" maxlength="254" required autocomplete="email" dir="ltr"><button type="submit" class="btn yellow"></button></div><p class="newsletter-status" role="status"></p></form>';
  newsletter.querySelector('h3').textContent = newsTitle;
  newsletter.querySelector('div > p').textContent = newsDescription;
  newsletter.querySelector('label').textContent = emailLabel;
  newsletter.querySelector('button').textContent = subscribe;
  const newsletterForm = newsletter.querySelector('form');
  window.MatafDemoForms.notice(newsletterForm);
  newsletterForm.addEventListener('submit', event => {
    event.preventDefault();
    window.MatafDemoForms.submit('newsletter', newsletterForm, newsletter.querySelector('.newsletter-status'));
  });
  bottom.before(newsletter);
  footer.classList.add('mataf-footer');
})();

(() => {
  const rail = document.querySelector('.final-home .clients .client-logos');
  if (!rail || !rail.children.length) return;
  const heading = rail.closest('.clients').querySelector('h2');
  heading.id ||= 'mataf-client-brands';
  rail.setAttribute('role', 'region');
  rail.setAttribute('aria-labelledby', heading.id);
  rail.tabIndex = 0;
  const track = document.createElement('div');
  track.className = 'brand-carousel-track';
  const group = document.createElement('div');
  group.className = 'brand-carousel-group';
  group.append(...rail.children);
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.querySelectorAll('img').forEach(image => image.alt = '');
  track.append(group, duplicate);
  rail.append(track);
  rail.classList.add('brand-carousel');
})();

(() => {
  const regions = 'main :is(.prism-scene,.final-route,.service-directory-grid > a,.service-row)';
  if (!document.querySelector(regions)) return;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const halo = document.createElement('span');
  halo.className = 'mataf-cursor';
  halo.setAttribute('aria-hidden', 'true');
  document.body.append(halo);

  const hide = () => halo.removeAttribute('data-mode');
  document.addEventListener('pointermove', event => {
    if (!finePointer.matches || event.pointerType !== 'mouse') return hide();
    const region = event.target.closest(regions);
    if (!region) return hide();
    const action = event.target.closest('a,button');
    if (!action && !region.matches('.prism-scene')) return hide();
    halo.style.setProperty('--cursor-x', event.clientX + 'px');
    halo.style.setProperty('--cursor-y', event.clientY + 'px');
    halo.dataset.mode = action ? 'action' : 'prism';
  }, {passive: true});
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  finePointer.addEventListener('change', hide);
})();

(() => {
  const selector='main :is(.final-route,.showcase-card > a,.market-service,.home-work-grid > a,.service-directory-grid > a,.service-row,.market-hero figure,.intro-art,.service-hero > img)';
  const items=[...document.querySelectorAll(selector)];
  if(!items.length)return;
  if(!document.querySelector('link[href^="/mataf-demo/site-interactions.css"]')){
    const sheet=document.createElement('link');
    sheet.rel='stylesheet';
    sheet.href='/mataf-demo/site-interactions.css?v=1';
    document.head.append(sheet);
  }
  const allowed=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  for(const item of items){
    const art=item.matches('figure,.intro-art,img');
    item.classList.add(art?'mataf-pointer-art':'mataf-pointer-card');
    let frame=0;
    function stop(){
      cancelAnimationFrame(frame);
      frame=0;
      item.removeAttribute('data-pointer-active');
    }
    item.addEventListener('pointermove',event=>{
      if(!allowed.matches||event.pointerType!=='mouse')return;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const bounds=item.getBoundingClientRect();
        const x=Math.max(0,Math.min(1,(event.clientX-bounds.left)/bounds.width));
        const y=Math.max(0,Math.min(1,(event.clientY-bounds.top)/bounds.height));
        item.style.setProperty('--pointer-x',Math.round(x*100)+'%');
        item.style.setProperty('--pointer-y',Math.round(y*100)+'%');
        item.style.setProperty('--pointer-dx',((x-.5)*8).toFixed(1)+'px');
        item.style.setProperty('--pointer-dy',((y-.5)*8).toFixed(1)+'px');
        item.setAttribute('data-pointer-active','');
      });
    },{passive:true});
    item.addEventListener('pointerleave',stop);
    item.addEventListener('pointercancel',stop);
    allowed.addEventListener('change',stop);
  }
})();

// Keep repeated action labels concise across existing landing pages.
const matafActionCopy = {
  fa: {
    'از پروژه‌ات بگو': 'گفت‌وگو با مطاف',
    'درخواست بررسی پروژه': 'مشاوره تخصصی رایگان',
    'درخواست بررسی این خدمت': 'مشاوره تخصصی رایگان',
    'بررسی این خدمت': 'مشاوره تخصصی رایگان',
    'دیدن خدمات این صفحه': 'خدمات کمپین',
  },
  en: {
    'Let’s discuss your brief': 'Free expert consultation',
    'Tell us what you need': 'Free expert consultation',
    'Tell us about your project': 'Talk to Mataf',
    'Discuss this service': 'Free expert consultation',
  },
  ar: {
    'حدّثنا عن مشروعك': 'تحدّث مع مطاف',
    'ناقش هذه الخدمة': 'استشارة تخصصية مجانية',
  },
  ru: {
    'Расскажите о проекте': 'Связаться с Mataf',
    'Обсудить услугу': 'Бесплатная консультация специалиста',
  },
}[document.documentElement.lang] || {};
document.querySelectorAll('a[href*="/contact/"]').forEach(link => {
  for (const node of link.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const label = node.textContent.trim();
    if (Object.hasOwn(matafActionCopy, label)) node.textContent = node.textContent.replace(label, matafActionCopy[label]);
  }
});

// Keep existing service landings and artwork; load the localized details only on these routes.
if (/^\/mataf-demo\/(?:en\/|ar\/|ru\/)?services\/[^/]+\/(?:index\.html)?$/.test(location.pathname)) {
  const detailsStyle = document.createElement('link');
  detailsStyle.rel = 'stylesheet';
  detailsStyle.href = '/mataf-demo/service-details.css?v=interiors1';
  document.head.append(detailsStyle);
  const detailsScript = document.createElement('script');
  detailsScript.src = '/mataf-demo/service-details.js?v=final-journey';
  document.head.append(detailsScript);
}

// Contextual navigation is shared by the public site in four languages.
(() => {
 if(!document.querySelector('.head .nav'))return;
 if(!document.querySelector('link[href*="/journey.css"]')){
  const css=document.createElement('link');css.rel='stylesheet';css.href='/mataf-demo/journey.css?v=faq-1';document.head.append(css);
 }
 const script=document.createElement('script');script.src='/mataf-demo/journey.js?v=actions-1';document.head.append(script);
})();

// Give destination links visible, localized action labels instead of decorative arrows.
(() => {
  const lang = document.documentElement.lang;
  const copy = {
    fa: {service:'مشاهده خدمت', services:'مشاهده خدمات', project:'مشاهده پروژه', academy:'وقت خواندنه', article:'خواندن مقاله', about:'بیشتر بدانیم', step:'جزئیات مرحله', detail:'مشاهده جزئیات'},
    en: {service:'Explore service', services:'Explore services', project:'View project', academy:'Time to read', article:'Read article', about:'Learn more', step:'View stage', detail:'View details'},
    ar: {service:'عرض الخدمة', services:'عرض الخدمات', project:'عرض المشروع', academy:'حان وقت القراءة', article:'اقرأ المقال', about:'اعرف المزيد', step:'تفاصيل المرحلة', detail:'عرض التفاصيل'},
    ru: {service:'Об услуге', services:'Смотреть услуги', project:'Смотреть проект', academy:'Время читать', article:'Читать статью', about:'Узнать больше', step:'Подробнее об этапе', detail:'Подробнее'},
  }[lang];
  if (!copy) return;
  const cardSelectors = '.home-khan,.home-shortcut,.home-process-step,.home-project,.home-editorial,.service-row,.article-row,.service-directory-grid > a a,.service-directory-grid > a,.final-route,.showcase-card > a';
  function labelFor(link) {
    if (link.matches('.home-khan')) return copy.services;
    if (link.matches('.home-process-step')) return copy.step;
    if (link.matches('.home-shortcut')) return copy.about;
    if (link.matches('.home-project,.showcase-card > a')) return copy.project;
    const href = link.getAttribute('href') || '';
    if (href.includes('/academy/')) return copy.academy;
    if (href.includes('/observatory/')) return copy.article;
    if (href.includes('/services/')) return copy.service;
    return copy.detail;
  }
  function update(link) {
    if (link.dataset.actionReady || !link.hasAttribute('href')) return;
    link.dataset.actionReady = 'true';
    const arrows = [...link.querySelectorAll('.arr,.home-arr,[aria-hidden="true"]')].filter(node =>
      node.matches('.arr,.home-arr') || /^[\s↗↖←→➜➝➔⟶]+$/.test(node.textContent) && node.textContent.trim()
    );
    arrows.forEach(node => node.remove());
    const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement.closest('svg') && /[↗↖←→➜➝➔⟶]/.test(node.textContent)) node.textContent = node.textContent.replace(/[↗↖←→➜➝➔⟶]/g, '').trimEnd();
    }
    if (link.matches('.academy-read')) link.textContent = copy.academy;
    if (link.matches(cardSelectors)) {
      let action = link.querySelector('.showcase-link,.mataf-action-label');
      if (!action) {
        action = document.createElement('span');
        action.textContent = labelFor(link);
        const content = link.matches('.home-editorial') ? link.querySelector('div') : link;
        content.append(action);
      }
      action.classList.add('mataf-action-label');
    } else if (link.matches('main .text-link,.market-service-cta,.academy-read')) {
      link.classList.add('mataf-action-button');
    } else if (!link.textContent.trim() && arrows.length) {
      link.textContent = labelFor(link);
      link.classList.add('mataf-action-button');
    }
  }
  document.querySelectorAll('a[href]').forEach(update);
  const main = document.querySelector('main');
  if (main) new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      if (node.matches('a[href]')) update(node);
      node.querySelectorAll('a[href]').forEach(update);
    }
  }).observe(main, {childList:true,subtree:true});
})();

// The public promotion is controlled by the published campaign configuration.
(() => {
  const head = document.querySelector('.head');
  if (!head) return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '/mataf-demo/promotions.css?v=yalda-1';
  document.head.append(style);
  const script = document.createElement('script');
  script.src = '/mataf-demo/promotions.js?v=yalda-1';
  document.head.append(script);
})();
