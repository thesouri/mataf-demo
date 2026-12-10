(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('.menu-btn');if(menu)menu.addEventListener('click',()=>{const open=document.body.classList.toggle('menu-open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'بستن منو':'بازکردن منو');menu.textContent=open?'×':'☰'});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open'))menu.click()});
const progress=$('#scroll-progress');document.addEventListener('scroll',()=>{let h=document.documentElement;progress.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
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
const form=$('#project-form');if(form){form.noValidate=true;let stage=0,khan=new Set(),chosen=new Set(),lead=null;const S=window.MATAF_SERVICES;const params=new URLSearchParams(location.search);let seed=params.get('service');if(seed){let s=S.find(a=>a.slug===seed);if(s){khan.add(s.khan);chosen.add(s.code)}}let group=params.get('khan');if(['create','influence','growth'].includes(group))khan.add(group);let mode=params.get('mode')==='meeting'?'initial_meeting':'project';form.dataset.requestType=mode;form.addEventListener('mataf:restore-mode',e=>{mode=e.detail;form.dataset.requestType=mode;if(mode==='initial_meeting'){$('#form-mode').textContent='درخواست جلسهٔ آشنایی';$('#submit-project').textContent='ثبت درخواست جلسه آشنایی'}});if(mode==='initial_meeting'){$('#form-mode').textContent='درخواست جلسهٔ آشنایی';$('#submit-project').textContent='ثبت درخواست جلسه آشنایی'}
const status=$('#form-status');const setError=s=>{status.textContent=s;status.className='status error';status.focus()};const paintServices=()=>{let area=$('#service-options');area.innerHTML=S.filter(s=>khan.size&&khan.has(s.khan)).map(s=>'<label class="check"><input type="checkbox" value="'+s.code+'" '+(chosen.has(s.code)?'checked':'')+'><span>'+s.title+'</span></label>').join('');$$('input',area).forEach(x=>x.onchange=()=>{if(x.checked)chosen.add(x.value);else chosen.delete(x.value)});$$('[data-pick-khan]').forEach(x=>{let on=khan.has(x.dataset.pickKhan);x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))})};
$$('[data-pick-khan]').forEach(b=>b.onclick=()=>{let k=b.dataset.pickKhan;if(khan.has(k)){khan.delete(k);S.filter(s=>s.khan===k).forEach(s=>chosen.delete(s.code))}else khan.add(k);paintServices()});paintServices();
function show(n){stage=n;$$('[data-step]').forEach(x=>x.hidden=+x.dataset.step!==n);$$('.step-indicator span').forEach((x,i)=>x.classList.toggle('active',i<=n));status.textContent='';$('#project-form').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});let first=$('[data-step="'+n+'"] input,[data-step="'+n+'"] textarea,[data-step="'+n+'"] button');if(first)first.focus({preventScroll:true})}
const serviceError=$('#service-error'), otherRequest=$('#other-request-button');
const detailsHeading=$('#project-details-heading'), defaultDetailsHeading=detailsHeading?.textContent;
let otherPath=false;
function openDetails(isOther){
  otherPath=isOther;
  if(detailsHeading)detailsHeading.textContent=isOther?detailsHeading.dataset.otherHeading:defaultDetailsHeading;
  show(1);
  if(isOther)$('#goal').focus({preventScroll:true});
}
function fieldError(field,message){
  const id=field.id+'-error';
  let note=document.getElementById(id);
  if(!note){
    note=document.createElement('p');
    note.id=id;
    note.className='status error';
    note.setAttribute('role','alert');
    field.insertAdjacentElement('afterend',note);
  }
  note.textContent=message;
  field.setAttribute('aria-invalid','true');
  const descriptions=(field.getAttribute('aria-describedby')||'').split(' ').filter(Boolean);
  field.setAttribute('aria-describedby',[...new Set([...descriptions,id])].join(' '));
  field.focus();
  return false;
}
form.addEventListener('input',event=>{
  const field=event.target;
  const id=field.id+'-error';
  const note=document.getElementById(id);
  if(!note)return;
  note.remove();
  field.removeAttribute('aria-invalid');
  const descriptions=(field.getAttribute('aria-describedby')||'').split(' ').filter(value=>value&&value!==id);
  if(descriptions.length)field.setAttribute('aria-describedby',descriptions.join(' '));
  else field.removeAttribute('aria-describedby');
});
function validateStep(){
  const fields=$$('[data-step="'+stage+'"] [required]');
  for(const field of fields){
    if(!field.value.trim())return fieldError(field,field.dataset.missing||field.validationMessage);
  }
  return true;
}
function advance(){
  if(stage===0&&serviceError){
    if(chosen.size===0){serviceError.hidden=false;serviceError.focus();return}
    openDetails(false);
    return;
  }
  if(!validateStep())return;
  show(stage+1);
}
$$('[data-next]').forEach(b=>b.onclick=advance);
$$('[data-prev]').forEach(b=>b.onclick=()=>show(stage-1));
otherRequest?.addEventListener('click',()=>{serviceError.hidden=true;openDetails(true)});
$('#service-options').addEventListener('change',()=>{if(serviceError&&chosen.size)serviceError.hidden=true});
$('#not-sure')?.addEventListener('click',()=>{khan.clear();chosen.clear();paintServices();show(1)});
if(params.get('from')==='social-responsibility')form.dataset.social='true';if(form.dataset.social==='true'){stage=1;$$('[data-step]').forEach(x=>x.hidden=x.dataset.step!=='1');$$('.step-indicator span').forEach((x,i)=>{x.hidden=i===0;x.classList.toggle('active',i===1)});const prev=$('[data-step="1"] [data-prev]');if(prev)prev.hidden=true}
form.addEventListener('submit',async e=>{e.preventDefault();if(stage<2){advance();return}if(!validateStep()||!form.reportValidity())return;const raw=$('#phone').value.replace(/[۰-۹]/g,x=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(x))).replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x)));const digits=raw.replace(/\D/g,'').replace(/^00/,'');if(!/^\+?[\d\s()\-]+$/.test(raw)||digits.length<7||digits.length>15){fieldError($('#phone'),$('#phone').dataset.invalid||'شمارهٔ تماس معتبر وارد کنید.');return}if(form.dataset.demoMessage){setError(form.dataset.demoMessage);status.className='status';return}const btn=$('#submit-project');btn.disabled=true;btn.textContent='در حال ثبت…';try{let data=Object.fromEntries(new FormData(form));data.language=document.documentElement.lang;data.services=otherPath?[]:[...chosen];data.khans=otherPath?[]:[...khan];data.request_type=mode;data.source_path=location.pathname;data.source_content=params.get('from')||'';let res=await fetch('/mataf-demo/api/leads',{method:'POST',headers:{'content-type':'application/json','x-mataf-language':document.documentElement.lang},body:JSON.stringify(data)});let j=await res.json();if(!res.ok)throw Error(j.error||'درخواست ثبت نشد. دوباره تلاش کنید.');lead=j;$('#desired_result').value=$('#goal').value;form.hidden=true;let sp=$('#project-success');sp.hidden=false;$('.ref',sp).textContent=j.reference;$('#brief-services').value=data.services.join(',');sp.scrollIntoView({behavior:'smooth',block:'start'});buildBrief();}catch(err){setError(err.message)}finally{btn.disabled=false;btn.textContent=mode==='initial_meeting'?'ثبت درخواست جلسه آشنایی':'ارسال درخواست همکاری'}});
function buildBrief(){let box=$('#conditional-brief'),qs=[];const has=(...ns)=>!otherPath&&ns.some(n=>chosen.has('MTF-SRV-'+String(n).padStart(2,'0')));const add=(name,label,required=false)=>qs.push({name,label,required});
if(has(1,2,3,4)){if(has(1,2,3))add('decision','چه تصمیمی باید با کمک این پروژه گرفته شود؟',true);if(has(1))add('existing_research','چه اطلاعات یا پژوهش‌هایی دربارهٔ مشتری و بازار دارید؟');add('competitors','رقبا یا گزینه‌های جایگزین مشتری کدام‌اند؟');if(has(2,3))add('brand_reason','مشتری چرا شما را انتخاب می‌کند و چه شواهدی دارید؟');if(has(2))add('active_channels','کدام کانال‌های بازاریابی فعال‌اند و دربارهٔ عملکردشان چه می‌دانید؟');if(has(3,4))add('brand_constraints','چه بخش‌هایی از برند باید حفظ شوند و چه چیزهایی تغییر کنند؟',true);if(has(4))add('identity_use','هویت و اقلام برند در چه جاهایی استفاده خواهند شد؟',true);add('constraints','چه محدودیت‌ها یا الزاماتی باید در پژوهش، برنامه‌ریزی یا طراحی رعایت شوند؟')}
if(has(5,6,7,8,9)){add('audience_action','مخاطب پس از محتوا یا رویداد چه چیزی را بفهمد یا چه اقدامی انجام دهد؟',true);if(has(5,6,7,9))add('message','چه پیام، پیشنهاد یا محصولی محور پروژه است؟',true);if(has(5,6,7))add('formats','محتوا در چه کانال‌هایی منتشر می‌شود و چه قالب یا تعدادی نیاز دارید؟');if(has(8))add('raw_files','چه فایل‌های خامی دارید و خروجی تدوین چه ویژگی‌هایی داشته باشد؟',true);if(has(5,6,7,8))add('rights','چه الزاماتی برای لحن، تصویر، استفاده از هوش مصنوعی یا حقوق انتشار دارید؟');if(has(9))add('event','نوع رویداد، محل احتمالی و تعداد تقریبی مهمانان چیست؟',true);add('responsibilities','کدام بخش‌ها را تیم شما تأمین می‌کند و از مطاف چه مسئولیت‌هایی انتظار دارید؟');if(has(9)){add('exhibition','اگر نمایشگاهی است، نام نمایشگاه، کشور و وضعیت غرفه چیست؟');add('marine','اگر تجربهٔ دریایی یا ساحلی است، چه فضا یا شناوری مدنظر دارید؟')}}
if(has(10,11,12,13,14,15,16)){if(has(10,11,12))add('existing','الان چه سایت، اپلیکیشن یا ابزار دیجیتالی دارید؟ لینک و مشکل اصلی را بنویسید.');if(has(10,11))add('capabilities','کاربر باید بتواند چه کارهایی انجام دهد؟ قابلیت‌های ضروری شروع چیست؟');if(has(12))add('game_audience','بازی برای چه مخاطبی است و چه تجربه یا اقدامی ایجاد کند؟');if(has(13,14,16))add('channels','از چه کانال‌هایی مشتری می‌گیرید و کجا نیاز به بهبود می‌بینید؟');if(has(14))add('seo_priority','برای سئو، چه محصولات، خدمات یا بازارهایی اولویت دارند؟');if(has(15))add('data','چه داده و گزارش‌هایی دارید و می‌خواهید دربارهٔ چه چیزی تصمیم بگیرید؟');if(has(16))add('target_market','می‌خواهید وارد چه بازاری شوید یا فروش کدام محصول را توسعه دهید؟');if(has(13,16))add('sales','بعد از دریافت درخواست مشتری، پیگیری و فروش چطور انجام می‌شود؟');if(has(10,11,12,15))add('integration','پروژه باید به چه سامانه‌هایی متصل شود یا چه محدودیت فنی دارد؟')}
box.innerHTML=qs.map(q=>'<div class="field"><label for="'+q.name+'">'+q.label+(q.required?' *':'')+'</label><textarea id="'+q.name+'" name="'+q.name+'" rows="2" '+(q.required?'required':'')+' maxlength="4000"></textarea></div>').join('')}
$('#show-brief').onclick=()=>{$('#brief-form').hidden=false;$('#show-brief').hidden=true;$('#brief-form').scrollIntoView({behavior:'smooth'})};$('#brief-form').onsubmit=async e=>{e.preventDefault();const f=e.target,btn=$('button[type=submit]',f);if(!f.reportValidity())return;btn.disabled=true;try{const data=Object.fromEntries(new FormData(f));data.lead_id=lead.lead_id;data.token=lead.token;let res=await fetch('/mataf-demo/api/brief',{method:'POST',headers:{'content-type':'application/json','x-mataf-language':document.documentElement.lang},body:JSON.stringify(data)}),j=await res.json();if(!res.ok)throw Error(j.error);f.innerHTML='<div class="success-panel"><h2>بریف تکمیلی ثبت شد.</h2><p>این اطلاعات به درخواست اولیهٔ شما پیوست شد.</p></div>'}catch(err){$('#brief-status').textContent=err.message||'ثبت نشد؛ دوباره تلاش کنید.'}finally{btn.disabled=false}};
}
const career=$('#career-form');if(career)career.onsubmit=async e=>{e.preventDefault();if(!career.reportValidity())return;const file=$('#resume').files[0],link=$('#portfolio').value.trim(),status=$('#career-status'),btn=$('button[type=submit]',career);if(!$$('input[name=areas]:checked',career).length||!$$('input[name=modes]:checked',career).length){status.textContent='حوزه و شکل همکاری را انتخاب کن.';return}if(!file&&!link){status.textContent='حداقل فایل رزومه یا لینک نمونه‌کار را وارد کنید.';return}if(file&&file.size>5*1024*1024){status.textContent='حجم فایل باید حداکثر ۵ مگابایت باشد.';return}btn.disabled=true;btn.textContent='در حال ثبت…';try{let data=new FormData(career);data.set('language',document.documentElement.lang);let res=await fetch('/mataf-demo/api/careers',{method:'POST',headers:{'x-mataf-language':document.documentElement.lang},body:data}),j=await res.json();if(!res.ok)throw Error(j.error);career.innerHTML='<div class="success-panel"><h2>اطلاعاتت ثبت شد.</h2><p>ممنون که خودت را معرفی کردی. اگر فرصت مرتبطی داشته باشیم، با تو تماس می‌گیریم.</p><div class="ref">'+j.reference+'</div></div>'}catch(err){status.textContent=err.message||'ثبت نشد؛ دوباره تلاش کنید.'}finally{btn.disabled=false;btn.textContent='ارسال برای همکاری'}};
})();

(()=>{const menu=document.querySelector('.menu-btn');document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>{if(document.body.classList.contains('menu-open')){document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','بازکردن منو');menu.textContent='☰'}}));})();

(() => {
  const footer = document.querySelector('.footer');
  const top = footer?.querySelector('.footer-top');
  const brand = top?.querySelector(':scope > div:first-child');
  const bottom = footer?.querySelector('.footer-bottom');
  if (!brand?.querySelector('.footer-brand') || !bottom) return;

  const lang = document.documentElement.lang.split('-')[0];
  const translations = {
    fa: {
      titles: ['خدمات مطاف', 'منابع و بینش', 'دربارهٔ مطاف', 'راه‌های ارتباطی'],
      links: ['استراتژی و برند','کمپین و ارتباطات','دیجیتال و رشد','همهٔ خدمات','رصدخانه','خردنامه','دربارهٔ ما','نمونه‌کارها','هم‌مدار | همکاری با مطاف','مسئولیت اجتماعی','درخواست بررسی پروژه','درخواست جلسهٔ آشنایی','سیاست‌های حریم خصوصی'],
      summary: 'مطاف، شریک تخصصی کسب‌وکارها در رشد. از شناخت بازار و طراحی راه‌حل تا اجرای یکپارچهٔ بازاریابی و ارتباطات کنار تیم شما هستیم.',
      contact: 'از مسئله کسب‌وکارت بگو تا مسیر رشد را با هم پیدا کنیم.',
      media: 'پژواک مطاف', contactLabels: ['ایمیل','تلفن'], iran: 'ایران', uae: 'امارات', whatsapp: 'پیام در واتس‌اپ',
      addressTitle: 'نشانی', address: 'تهران، تجریش، فرمانیه، خیابان پاسداران، کوچهٔ نهال، پلاک ۴۹۷، طبقهٔ همکف', postal: 'کدپستی ۱۹۵۷۹۱۳۳۱۱',
      specialty: "از ساحل تا دل دریا، بعضی فرصت‌ها فقط از نزدیک دیده می‌شوند. تجربهٔ میدانی مطاف در مارینا، گردشگری ساحلی و کسب‌وکارهای دریایی، در کنار تحلیل تقاضا و رفتار مشتری، نشان می‌دهد کدام فرصت ارزش سرمایه‌گذاری دارد.",
      newsletter: ["خبرنامهٔ مطاف", "تحلیل‌های رصدخانه، مطالب خردنامه و تجربه‌های بازاریابی ساحل و دریا.", "نشانی ایمیل", "عضویت", "پیش‌نمایش خبرنامه: ایمیل ثبت یا ارسال نمی‌شود."], talk: "هم‌صحبتی مطاف",
    },
    en: {
      titles: ['Services', 'Insights & learning', 'About Mataf', 'Get in touch'],
      links: ['Strategy & brand','Campaigns & communications','Digital & growth','All services','Observatory','Academy','About us','Selected work','Ham-Madar | Work with us','Social responsibility','Discuss a project','Request an introductory meeting','Privacy Policies'],
      summary: 'Mataf is a specialist growth partner. We work alongside your team from market research and solution design through integrated marketing and communications.',
      contact: 'Tell us about your business challenge, and together we’ll explore the right path to growth.',
      media: 'Mataf Echo', contactLabels: ['Email','Phone'], iran: 'Iran', uae: 'UAE', whatsapp: 'Message on WhatsApp',
      addressTitle: 'Address', address: 'Ground floor, No. 497, Nahal Alley, Pasdaran Street, Farmanieh, Tajrish, Tehran', postal: 'Postal code 1957913311',
      specialty: "From the shoreline to open water, some opportunities only come into view up close. Mataf has a way into these spaces and uses data to decide which opportunities are worth pursuing.",
      newsletter: ["Mataf newsletter", "Market analysis, practical resources, and lessons from marine and coastal marketing.", "Email address", "Subscribe", "Newsletter preview: your email is not stored or sent."], talk: "Talk to Mataf",
    },
    ar: {
      titles: ['الخدمات', 'المعرفة والتعلّم', 'عن مطاف', 'تواصل معنا'],
      links: ['الاستراتيجية والعلامة','الحملات والاتصالات','الرقمي والنمو','جميع الخدمات','المرصد','الأكاديمية','من نحن','مختارات من أعمالنا','هم‌مدار | تعاون معنا','المسؤولية الاجتماعية','ناقش مشروعك','اطلب اجتماعاً تعارفياً','سياسات الخصوصية'],
      summary: 'مطاف شريك متخصص في نمو الأعمال، من فهم السوق وتصميم الحل إلى تنفيذ التسويق والاتصالات المتكاملة.',
      contact: 'شاركنا تحدّي أعمالك لنبحث معاً عن المسار الأنسب للنمو.',
      media: 'صدى مطاف', contactLabels: ['البريد الإلكتروني','الهاتف'], iran: 'إيران', uae: 'الإمارات', whatsapp: 'راسلنا عبر واتساب',
      addressTitle: 'العنوان', address: 'طهران، تجريش، فرمانية، شارع باسداران، زقاق نهال، رقم ٤٩٧، الطابق الأرضي', postal: 'الرمز البريدي ١٩٥٧٩١٣٣١١',
      specialty: "من الساحل إلى عرض البحر، لا تتضح بعض الفرص إلا عن قرب. لمطاف حضور يتيح لها الوصول إلى هذه المساحات، وتحلّل البيانات لتعرف أيّ الفرص تستحقّ المتابعة.",
      newsletter: ["نشرة مطاف", "تحليلات السوق وموارد عملية ودروس من التسويق البحري والساحلي.", "البريد الإلكتروني", "اشتراك", "هذه معاينة للنشرة؛ لن يُحفظ بريدك الإلكتروني أو يُرسل."], talk: "تحدّث مع مطاف",
    },
    ru: {
      titles: ['Услуги', 'Аналитика и обучение', 'О Mataf', 'Связаться с нами'],
      links: ['Стратегия и бренд','Кампании и коммуникации','Диджитал и рост','Все услуги','Обсерватория','Академия','О нас','Избранные проекты','Ham-Madar | Сотрудничество','Социальная ответственность','Обсудить проект','Запросить ознакомительную встречу','Политика конфиденциальности'],
      summary: 'Mataf — партнёр по росту бизнеса: от исследований рынка и разработки решения до комплексного маркетинга и коммуникаций.',
      contact: 'Расскажите о задаче вашего бизнеса, и вместе мы найдём путь к росту.',
      media: 'Эхо Mataf', contactLabels: ['Электронная почта','Телефон'], iran: 'Иран', uae: 'ОАЭ', whatsapp: 'Написать в WhatsApp',
      addressTitle: 'Адрес', address: 'Тегеран, Таджриш, Фармание, ул. Пасдаран, пер. Нахаль, дом 497, первый этаж', postal: 'Почтовый индекс 1957913311',
      specialty: "От берега до открытой воды некоторые возможности видны только вблизи. У Mataf есть доступ к этим пространствам, а данные помогают понять, за какие возможности стоит взяться.",
      newsletter: ["Рассылка Mataf", "Аналитика рынка, практические материалы и опыт морского и прибрежного маркетинга.", "Адрес электронной почты", "Подписаться", "Демонстрация рассылки: адрес не сохраняется и не отправляется."], talk: "Связаться с Mataf",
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
  sheet.href = root + 'footer.css?v=actions-1';
  if (!sheet.isConnected) document.head.append(sheet);

  brand.classList.add('footer-intro');
  const summary = brand.querySelector('p:not(.brand-tagline)');
  if (summary) {
    summary.textContent = labels.summary;
    summary.classList.add('footer-summary');
  }
  const specialty = document.createElement('p');
  specialty.className = 'footer-specialty';
  specialty.textContent = labels.specialty;
  summary?.after(specialty);
  const tagline = brand.querySelector('.brand-tagline');
  if (lang === 'fa' && tagline) {
    tagline.textContent = 'برندها در حرکت';
    tagline.lang = 'fa';
    tagline.dir = 'rtl';
  }
  footer.id ||= 'bottom';
  const social = brand.querySelector('.social-links');
  const baleName = lang === 'fa' || lang === 'ar' ? 'بله' : 'Bale';
  const baleIcon = '<img class="bale-mark" src="/mataf-demo/a/bale-mark.svg?v=mono" width="22" height="22" alt="" aria-hidden="true">';
  if (social) {
    const bale = document.createElement('button');
    bale.type = 'button';
    bale.disabled = true;
    bale.title = baleName;
    bale.setAttribute('aria-label', baleName);
    bale.innerHTML = baleIcon;
    social.append(bale);
    social.querySelector('[aria-label="WhatsApp"]')?.remove();
    social.querySelector('[aria-label="YouTube"]')?.remove();
    if (!social.querySelector('[aria-label="X"]')) {
      const x = document.createElement('button');
      x.type = 'button';
      x.disabled = true;
      x.title = 'X';
      x.setAttribute('aria-label', 'X');
      x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.5 5.5 22H2.3l7.3-8.4L1.9 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z"/></svg>';
      social.append(x);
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
  const network = document.querySelector('.connect-network ul');
  const pendingNetwork = network?.querySelector('.connect-social-pending');
  if (pendingNetwork) {
    const item = document.createElement('li');
    const card = pendingNetwork.cloneNode(true);
    card.querySelector('svg').outerHTML = baleIcon;
    card.querySelector('span').textContent = baleName;
    item.append(card);
    network.append(item);
  }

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
      if (social?.querySelector('a[href]')) nav.append(social);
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

  const [newsTitle, newsDescription, emailLabel, subscribe, preview] = labels.newsletter;
  const newsletter = document.createElement('section');
  newsletter.className = 'footer-newsletter';
  newsletter.setAttribute('aria-labelledby', 'footer-newsletter-title');
  newsletter.innerHTML = '<div><h3 id="footer-newsletter-title"></h3><p></p></div><form><label for="footer-newsletter-email"></label><div class="newsletter-fields"><input id="footer-newsletter-email" name="email" type="email" maxlength="254" required autocomplete="email" dir="ltr" aria-describedby="footer-newsletter-note"><button type="submit" class="btn yellow"></button></div><small id="footer-newsletter-note"></small><p class="newsletter-status" role="status"></p></form>';
  newsletter.querySelector('h3').textContent = newsTitle;
  newsletter.querySelector('div > p').textContent = newsDescription;
  newsletter.querySelector('label').textContent = emailLabel;
  newsletter.querySelector('button').textContent = subscribe;
  newsletter.querySelector('small').textContent = preview;
  const newsletterForm = newsletter.querySelector('form');
  window.addEventListener('submit', event => {
    if (event.target !== newsletterForm) return;
    event.preventDefault();
    event.stopPropagation();
    newsletter.querySelector('.newsletter-status').textContent = preview;
  }, true);
  bottom.before(newsletter);
  footer.classList.add('mataf-footer');
})();

(() => {
  const section = document.querySelector('.final-home .clients');
  const rail = section?.querySelector('.client-logos');
  const heading = section?.querySelector('h2');
  if (!rail || !heading || !rail.children.length) return;

  const names = {
    fa: ['برندهای قبلی', 'برندهای بعدی'],
    en: ['Previous brands', 'Next brands'],
    ar: ['العلامات السابقة', 'العلامات التالية'],
    ru: ['Предыдущие бренды', 'Следующие бренды'],
  };
  const labels = names[document.documentElement.lang] || names.en;
  const rtl = getComputedStyle(rail).direction === 'rtl';
  const sign = rtl ? -1 : 1;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  heading.id ||= 'mataf-client-brands';
  rail.id ||= 'mataf-brand-rail';
  rail.setAttribute('role', 'region');
  rail.setAttribute('aria-labelledby', heading.id);

  const controls = document.createElement('div');
  controls.className = 'brand-rail-controls';
  controls.hidden = true;
  [-1, 1].forEach((direction, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', labels[index]);
    button.setAttribute('aria-controls', rail.id);
    button.textContent = labels[index];
    button.addEventListener('click', () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const position = Math.abs(rail.scrollLeft);
      const atEdge = direction > 0 ? position >= max - 2 : position <= 2;
      const destination = atEdge ? (direction > 0 ? 0 : max) : position + direction * rail.clientWidth * .66;
      rail.scrollTo({left: destination * sign, behavior: reduceMotion.matches ? 'instant' : 'smooth'});
    });
    controls.append(button);
  });
  rail.after(controls);

  const syncOverflow = () => {
    const scrollable = rail.scrollWidth > rail.clientWidth + 2;
    controls.hidden = !scrollable;
    rail.tabIndex = scrollable ? 0 : -1;
  };
  new ResizeObserver(syncOverflow).observe(rail);
  new MutationObserver(syncOverflow).observe(rail, {childList: true});
  syncOverflow();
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
