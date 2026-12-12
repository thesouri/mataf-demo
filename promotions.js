(() => {
  const root = '/mataf-demo/';
  const lang = document.documentElement.lang.split('-')[0];
  const local = lang === 'fa' ? root : root + lang + '/';
  const params = new URLSearchParams(location.search);
  const preview = params.get('promo-preview') === '1';
  const campaignPage = document.querySelector('[data-promotion-landing]');
  const head = document.querySelector('.head');
  if (!head && !campaignPage) return;

  const copy = {
    fa: ['پیشنهاد مطاف', 'این پیشنهاد به پایان رسیده است.', 'از مسئله‌ات بگو', 'پیش‌نمایش کمپین'],
    en: ['Mataf offer', 'This offer has ended.', 'Tell us your challenge', 'Campaign preview'],
    ar: ['عرض مطاف', 'انتهى هذا العرض.', 'أخبرنا عن تحديك', 'معاينة الحملة'],
    ru: ['Предложение Mataf', 'Это предложение завершилось.', 'Расскажите о задаче', 'Предпросмотр кампании'],
  }[lang] || ['Mataf offer', 'This offer has ended.', 'Tell us your challenge', 'Campaign preview'];

  function destination(value) {
    if (!value || typeof value !== 'string') return '';
    try {
      const url = new URL(value, location.origin);
      if (url.origin === location.origin && url.pathname.startsWith(root)) return url.href;
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }

  async function config() {
    if (preview && params.has('draft') && 'BroadcastChannel' in window) {
      const draft = await new Promise(resolve => {
        const channel = new BroadcastChannel('mataf-offer-' + params.get('draft'));
        const finish = value => {clearTimeout(timer);channel.close();resolve(value);};
        const timer = setTimeout(()=>finish(null),1000);
        channel.onmessage = event => finish(event.data);
        channel.postMessage('preview');
      });
      if (draft) return draft;
    }
    const response = await fetch(root + 'promotions.json', {cache:'no-store'});
    if (!response.ok) throw new Error('Offer unavailable');
    return response.json();
  }

  function inWindow(data) {
    const now = Date.now();
    const start = data.startAt ? Date.parse(data.startAt) : -Infinity;
    const end = data.endAt ? Date.parse(data.endAt) : Infinity;
    return start <= now && now < end;
  }

  function showLanding(data, entry) {
    if (!campaignPage) return;
    head?.querySelectorAll('.links a[aria-current="page"]').forEach(link => link.removeAttribute('aria-current'));
    const isCurrent = data?.landingEnabled !== false && entry?.title && inWindow(data) && (!params.has('campaign') || params.get('campaign') === data.campaign);
    const title = campaignPage.querySelector('h1');
    const description = campaignPage.querySelector('[data-promotion-description]');
    const action = campaignPage.querySelector('[data-promotion-action]');
    if (isCurrent) {
      const customLanding = destination(entry.landingUrl);
      if (!preview && customLanding && new URL(customLanding).pathname !== location.pathname) {
        location.replace(customLanding);
        return;
      }
      campaignPage.querySelector('.offer-kicker').textContent = entry.prototypeLabel || copy[0];
      title.textContent = entry.title;
      description.textContent = entry.description || '';
      action.textContent = entry.ctaLabel || copy[2];
      action.href = destination(entry.ctaUrl) || local + 'contact/';
      document.title = entry.title + ' | Mataf';
    } else {
      title.textContent = copy[1];
      description.hidden = true;
      action.textContent = copy[2];
      action.href = local + 'contact/';
    }
    campaignPage.hidden = false;
  }

  function showBar(data, entry) {
    if (!head || campaignPage || data?.enabled !== true || !entry?.message || !entry?.button) return;
    const page = '/' + location.pathname.slice(local.length).replace(/index\.html$/,'');
    if (!inWindow(data) || (data.pages?.length && !data.pages.includes(page))) return;
    if (data.landingEnabled === false && !destination(entry.landingUrl)) return;
    const bar = document.createElement('div');
    bar.className = 'promotion-bar';
    const wrap = document.createElement('div');
    wrap.className = 'wrap promotion-bar-inner';
    const message = document.createElement('p');
    message.textContent = entry.message;
    const label = document.createElement('span');
    label.className = 'promotion-bar-label';
    label.textContent = preview ? copy[3] : (entry.prototypeLabel || copy[0]);
    const action = document.createElement('a');
    action.className = 'promotion-bar-action';
    action.textContent = entry.button;
    action.href = destination(entry.landingUrl) || local + 'offers/?campaign=' + encodeURIComponent(data.campaign) + (preview ? '&promo-preview=1&draft=' + encodeURIComponent(params.get('draft') || '') : '');
    wrap.append(label, message, action);
    bar.append(wrap);
    head.prepend(bar);
    head.classList.add('has-promotion');
    const resize = () => document.documentElement.style.setProperty('--promotion-header-height', head.offsetHeight + 'px');
    resize();
    new ResizeObserver(resize).observe(head);
    document.documentElement.classList.add('has-promotion-header');
  }

  config().then(data => {
    const entry = data?.locales?.[lang] || data?.locales?.fa;
    showBar(data, entry);
    showLanding(data, entry);
  }).catch(() => showLanding(null, null));
})();
