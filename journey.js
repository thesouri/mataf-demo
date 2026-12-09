(() => {
 const root='/mataf-demo/';
 const lang=['fa','en','ar','ru'].includes(document.documentElement.lang)?document.documentElement.lang:'fa';
 const local=root+(lang==='fa'?'':lang+'/');
 const nav=document.querySelector('.head .nav');
 if(!nav)return;
 const copy={
 fa:['جست‌وجو','جست‌وجوی خدمات و صفحات مطاف','نام خدمت یا مسئله‌ات را بنویس','در حال آماده‌سازی فهرست…','خدمتی با این عبارت پیدا نشد.','بستن','همه خدمات','دربارهٔ مطاف','ردپای مطاف','خردنامه','رصدخانه','دریافت مشاوره تخصصی','کانال‌های تبلیغاتی','گفت‌وگو دربارهٔ پروژه','موضوع، هدف و شرایط پروژه را مطرح کن تا مسیر مناسب را بررسی کنیم.'],
 en:['Search','Search Mataf services and pages','Search for a service or challenge','Loading options…','No matching service.','Close','All services','About Mataf','Our work','Academy','Observatory','Specialist consultation','Advertising channels','Discuss your project','Tell us your objective and constraints so we can assess the right next step.'],
 ar:['بحث','ابحث في خدمات وصفحات مطاف','اكتب اسم الخدمة أو التحدي','جارٍ إعداد القائمة…','لم نجد خدمة مطابقة.','إغلاق','كل الخدمات','عن مطاف','أعمالنا','الأكاديمية','المرصد','استشارة متخصصة','القنوات الإعلانية','ناقش مشروعك','أخبرنا عن هدفك وظروف المشروع لتقييم الخطوة المناسبة.'],
 ru:['Поиск','Поиск услуг и страниц Mataf','Введите услугу или задачу','Загрузка списка…','Совпадений не найдено.','Закрыть','Все услуги','О Mataf','Наши проекты','Академия','Обсерватория','Консультация специалиста','Рекламные каналы','Обсудить проект','Расскажите о цели и условиях проекта, чтобы определить следующий шаг.']
 }[lang];
 const element=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const links=[['services/',copy[6]],['services/media-channels/',copy[12]],['about/',copy[7]],['work/',copy[8]],['academy/',copy[9]],['observatory/',copy[10]],['contact/?mode=meeting',copy[11]]].map(([url,title])=>({url:local+url,title,description:''}));
 const trigger=element('button','mataf-find-trigger');trigger.type='button';trigger.title=copy[0];trigger.setAttribute('aria-label',copy[0]);
 trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.3 15.3 5 5"/></svg>';
 nav.insertBefore(trigger,nav.querySelector('.menu-btn'));
 const dialog=element('dialog','mataf-search-dialog');dialog.setAttribute('aria-label',copy[1]);
 const header=element('header');const close=element('button','',copy[5]);close.type='button';header.append(element('h2','',copy[1]),close);
 const search=element('input');search.type='search';search.placeholder=copy[2];search.setAttribute('aria-label',copy[2]);
 const status=element('p','mataf-search-status');status.setAttribute('role','status');
 const results=element('div','mataf-search-results');const fallback=element('a','text-link',copy[11]);fallback.href=local+'contact/?mode=meeting';
 dialog.append(header,search,status,results,fallback);document.body.append(dialog);
 const normalize=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,' ').replace(/\s+/g,' ').trim();
 let records=links,loading=false,loaded=false;
 function render(){const words=normalize(search.value).split(' ').filter(Boolean);const matches=records.filter(x=>words.every(w=>normalize(x.title+' '+x.description).includes(w))).slice(0,16);results.replaceChildren();
 for(const x of matches){const a=element('a');a.href=x.url;a.append(element('strong','',x.title));if(x.description)a.append(element('small','',x.description));results.append(a)}
 status.textContent=loading?copy[3]:matches.length?'':copy[4];
 }
 async function read(path){
  try{const response=await fetch(local+path+'index.html');if(!response.ok)return [];const doc=new DOMParser().parseFromString(await response.text(),'text/html');
  if(path==='services/')return [...doc.querySelectorAll('.service-row')].map(row=>({url:row.getAttribute('href'),title:row.querySelector('h2').textContent,description:row.querySelector('p')?.textContent||''}));
  if(path==='work/'||path==='academy/'||path==='observatory/')return [...doc.querySelectorAll('main a[href]')].filter(a=>a.querySelector('h3')&&a.getAttribute('href').startsWith(local)).map(a=>({url:a.getAttribute('href'),title:a.querySelector('h3').textContent,description:a.querySelector('p')?.textContent||''}));
  return [...doc.querySelectorAll('article.market-service[id]')].map(card=>({url:local+path+'#'+card.id,title:card.querySelector('h2,h3').textContent,description:card.querySelector('p')?.textContent||''}));
  }catch{return []}
 }
 async function load(){if(loaded||loading)return;loading=true;render();const items=await Promise.all(['services/','services/media-channels/','services/media-and-markets/','services/campaign-delivery/','work/','academy/','observatory/'].map(read));const merged=new Map(links.concat(...items).map(r=>[r.url,r]));records=[...merged.values()];loaded=true;loading=false;render()}
 trigger.addEventListener('click',()=>{if(typeof dialog.showModal==='function'){dialog.showModal();search.focus();render();load()}else location.href=local+'services/#service-list'});
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>trigger.focus());search.addEventListener('input',render);
 const projects=document.querySelector('#project-list'); const cards=projects?[...projects.querySelectorAll('.showcase-card')]:[];
 if(cards.length>1){
   const names=[...new Set(cards.map(c=>c.querySelector('.showcase-type')?.textContent.trim()).filter(Boolean))];
   const filter=element('div','mataf-project-filters');const all={fa:'همه پروژه‌ها',en:'All projects',ar:'كل المشاريع',ru:'Все проекты'}[lang];
   for(const name of [all,...names]){
     const b=element('button','chip',name);b.type='button';b.setAttribute('aria-pressed',String(name===all));
     b.addEventListener('click',()=>{for(const button of filter.children)button.setAttribute('aria-pressed',String(button===b));for(const card of cards)card.hidden=name!==all&&card.querySelector('.showcase-type')?.textContent.trim()!==name});
     filter.append(b);
   }
   projects.querySelector('h2')?.after(filter);
 }
 const main=document.querySelector('main');
 const regional={"en":{"title":"From insight to growth","lead":"Select the capability that fits the business challenge.","items":[["Research and strategy","Audience insight, positioning and market entry."],["Media and advertising","Channel planning, campaign buying and measurement."],["Production","Photography, video, editing and delivery."],["Integrated campaigns","Creative, PR, activation and coordination."],["Technology and AI","Content, automation and measurement."],["International market development","Market assessment, exhibitions and commercial follow-up."]],"about":["Our approach to marketing and MarCom","Customer value is the starting point. Integrated communications make that value understood, while customer experience proves it.",["Value and market design","Research, segmentation, targeting, positioning and market entry."],["Integrated communications","Brand, PR, content, paid media and experiences aligned with an agreed message."],["Commercial growth","Conversion, CRM, acquisition cost, lifetime value and measurable commercial performance."],"Marketing in a changing world","Customers move between search, social, AI assistants and experiences. We use first-party data, tests and accountable human oversight to connect decisions to business results."]},"ar":{"title":"من فهم السوق إلى النمو","lead":"اختر الخبرة المناسبة لتحدّي عملك.","items":[["البحث والاستراتيجية","فهم الجمهور والتموضع ودخول السوق."],["الإعلام والإعلان","تخطيط القنوات والشراء وقياس النتائج."],["إنتاج المحتوى","تصوير وفيديو ومونتاج وتسليم."],["الحملات المتكاملة","الإبداع والعلاقات العامة والتفعيل والتنسيق."],["التقنية والذكاء الاصطناعي","المحتوى والأتمتة والقياس."],["تطوير الأسواق الدولية","تقييم الأسواق والمعارض والمتابعة التجارية."]],"about":["رؤية مطاف للتسويق والاتصالات","قيمة العميل هي البداية. توضح الاتصالات المتكاملة هذه القيمة وتؤكدها تجربة العميل.",["تصميم القيمة والسوق","بحث وتقسيم واستهداف وتموضع ودخول السوق."],["الاتصالات المتكاملة","العلامة والعلاقات العامة والمحتوى والإعلام والتجربة ضمن رسالة مشتركة."],["النمو التجاري","التحويل وإدارة علاقات العملاء وتكلفة الاكتساب والقيمة العمرية والربحية."],"التسويق في عالم يتغير","ينتقل العملاء بين البحث والشبكات والمساعدات الذكية والتجارب. نستخدم البيانات المباشرة والاختبارات والمراجعة البشرية لربط القرارات بنتائج الأعمال."]},"ru":{"title":"От понимания рынка к росту","lead":"Подберите компетенции под задачу бизнеса.","items":[["Исследования и стратегия","Аудитория, позиционирование и выход на рынок."],["Медиа и реклама","Медиапланирование, закупки и измерение."],["Продакшн","Фото, видео, монтаж и подготовка материалов."],["Комплексные кампании","Креатив, PR, активации и управление."],["Технологии и ИИ","Контент, автоматизация и аналитика."],["Развитие международных рынков","Оценка рынков, выставки и работа с партнёрами."]],"about":["Подход Mataf к маркетингу и MarCom","В основе — ценность для клиента. Коммуникации помогают понять эту ценность, а опыт клиента её подтверждает.",["Ценность и рынок","Исследования, сегментация, позиционирование и выход на рынок."],["Комплексные коммуникации","Бренд, PR, контент, реклама и опыт в рамках общего плана."],["Коммерческий рост","Конверсия, CRM, стоимость привлечения, пожизненная ценность клиента и прибыльность."],"Маркетинг в меняющемся мире","Покупатели переходят между поиском, соцсетями, ИИ и офлайн-опытом. Мы используем собственные данные, тесты и человеческий контроль для оценки бизнес-результатов."]}}[lang];
 if(regional&&main){
 const routes=[['services/research/','create-noir.webp','research'],['services/media-and-markets/','media-growth.webp','media'],['services/production-crew/','production-crew.webp','production'],['services/campaign-delivery/','campaign-delivery.webp','influence'],['services/ai-content/','growth-noir.webp','digital'],['services/media-and-markets/#international-sales','marine-noir.webp','markets']];
 function mark(symbol){const x=element('span');x.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><use href="'+root+'a/service-marks.svg#'+symbol+'"/></svg>';return x.firstElementChild}
 const home=main.querySelector('.home-work');if(home){const section=element('section','section mataf-topics');const wrap=element('div','wrap');const head=element('div','mataf-section-head');const intro=element('div');intro.append(element('h2','',regional.title),element('p','',regional.lead));head.append(intro);const grid=element('div','mataf-topic-grid');regional.items.forEach(([title,desc],i)=>{const [url,img,symbol]=routes[i];const a=element('a','mataf-topic');a.href=local+url;const figure=element('figure');const pic=element('img');pic.src=root+'a/'+img;pic.alt='';pic.loading='lazy';figure.append(pic);const content=element('div','mataf-topic-copy');content.append(mark(symbol),element('h3','',title),element('p','',desc),element('span','',copy[6]+' ↗'));a.append(figure,content);grid.append(a)});const shortcut=element('a','text-link',copy[12]+' ↗');shortcut.href=local+'services/media-channels/';wrap.append(head,grid,shortcut);section.append(wrap);home.before(section)}
 const about=main.querySelector('#about-purpose');if(about){const p=regional.about;const section=element('section','section');section.id='about-marcom';const wrap=element('div','wrap');const head=element('div','mataf-section-head');const intro=element('div');intro.append(element('h2','',p[0]),element('p','',p[1]));head.append(intro);const grid=element('div','mataf-topic-grid mataf-philosophy');p.slice(2,5).forEach(([title,body],i)=>{const card=element('article','mataf-topic-copy');card.append(mark(['create','influence','growth'][i]),element('h3','',title),element('p','',body));grid.append(card)});const insight=element('div','mataf-insight');const img=element('img');img.src=root+'a/growth-noir.webp';img.alt='';img.loading='lazy';const text=element('div');text.append(element('h3','',p[5]),element('p','',p[6]));insight.append(img,text);wrap.append(head,grid,insight);section.append(wrap);about.before(section)}
 }
 const path=location.pathname.replace(/index\.html$/,'');

 const hubCards=main?[...main.querySelectorAll('article.market-service[id]')]:[];
 if(hubCards.length){
   const isServiceHub=/\/services\/(media-channels|media-and-markets|campaign-delivery)\/$/.test(path);
   if(isServiceHub){
     const labels={
       fa:['جزئیات بیشتر','بازگشت به همهٔ خدمات این صفحه','خدمات مرتبط'],
       en:['Explore this service','Back to all services on this page','Related services'],
       ar:['تفاصيل الخدمة','العودة إلى كل خدمات الصفحة','خدمات مرتبطة'],
       ru:['Подробнее об услуге','Все услуги этой страницы','Связанные услуги']
     }[lang];
     const selected=new URLSearchParams(location.search).get('channel');
     const card=hubCards.find(c=>c.id===selected);
     function channelUrl(id){const uri=new URL(location.href);uri.search='';uri.hash='';uri.searchParams.set('channel',id);return uri.pathname+uri.search;}
     if(card){
       const heading=card.querySelector('h2,h3');
       const hero=main.querySelector('.market-hero h1');if(hero&&heading){hero.textContent=heading.textContent;document.title=heading.textContent+' | Mataf';}
       const lead=main.querySelector('.market-hero .market-lead');const description=card.querySelector('p');if(lead&&description)lead.textContent=description.textContent;
       const heroAction=main.querySelector('.market-hero .actions a[href*="/contact/"]');const cardAction=card.querySelector('a[href*="/contact/?service="]');if(heroAction&&cardAction)heroAction.href=cardAction.href;
       const back=element('a','text-link',labels[1]+' ↗');back.href=path;main.querySelector('.market-hero .actions')?.append(back);
       for(const other of hubCards){if(other!==card)other.hidden=true;}
       for(const section of main.querySelectorAll('.channel-group')){if(!section.contains(card))section.hidden=true;}
       for(const jump of main.querySelectorAll('.market-nav'))jump.hidden=true;
       const parent=card.parentElement;parent.classList.add('mataf-focused-card');
       const related=element('section','wrap mataf-related-services');related.append(element('h2','',labels[2]));
       const siblings=element('div','mataf-related-links');for(const other of hubCards.filter(x=>x!==card).slice(0,4)){
        const a=element('a','chip',other.querySelector('h2,h3')?.textContent+' ↗');a.href=channelUrl(other.id);siblings.append(a);
       }
       related.append(siblings);main.append(related);
       const detail=card.querySelector('details.service-detail-expand');if(detail)detail.open=true;
       else {const observer=new MutationObserver(()=>{const found=card.querySelector('details.service-detail-expand');if(found){found.open=true;observer.disconnect()}});observer.observe(card,{childList:true,subtree:true});}
     }else for(const article of hubCards){
       const a=element('a','text-link mataf-card-detail',labels[0]+' ↗');a.href=channelUrl(article.id);article.append(a);
     }
   }
 }
 if(main&&/^\/mataf-demo\/(?:en\/|ar\/|ru\/)?services\/[^/]+\/$/.test(path)){
 const box=element('section','wrap mataf-service-next');const text=element('div');text.append(element('h2','',copy[13]),element('p','',copy[14]));const action=element('a','btn yellow',copy[11]);const selection=new URLSearchParams(location.search).get('channel');const selectedCard=selection&&hubCards.find(c=>c.id===selection);const relevant=selectedCard?selectedCard.querySelector('a[href*="/contact/?service="]'):main.querySelector('.service-hero a[href*="/contact/?service="]');action.href=relevant?relevant.href:local+'contact/?mode=meeting';box.append(text,action);main.append(box);
 }
})();