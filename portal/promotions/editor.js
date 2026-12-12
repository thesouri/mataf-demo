(() => {
  const root = '/mataf-demo/';
  const draftId = crypto.randomUUID();
  const channel = 'BroadcastChannel' in window ? new BroadcastChannel('mataf-offer-' + draftId) : null;
  let draft;
  if (channel) channel.onmessage = event => { if (draft && event.data === 'preview') channel.postMessage(draft); };
  const form = document.querySelector('#promotion-form');
  const fields = ['message','button','landingUrl','title','description','ctaLabel','ctaUrl'];
  const input = id => document.getElementById(id);
  let data, lang = 'fa';

  function sync() {
    data.enabled = input('enabled').checked;
    data.landingEnabled = input('landingEnabled').checked;
    data.campaign = input('campaign').value.trim();
    data.startAt = input('startAt').value.trim();
    data.endAt = input('endAt').value.trim();
    data.pages = input('pages').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    for (const field of fields) data.locales[lang][field] = input(field).value.trim();
  }

  function render() {
    const entry = data.locales[lang];
    for (const field of fields) {
      input(field).value = entry[field] || '';
      if (!field.endsWith('Url')) input(field).dir = ['fa','ar'].includes(lang) ? 'rtl' : 'ltr';
    }
    document.querySelectorAll('[data-locale]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.locale === lang)));
    preview();
  }

  function preview() {
    sync();
    const entry = data.locales[lang];
    input('mock-bar').hidden = !data.enabled;
    input('mock-site').dir = ['fa','ar'].includes(lang) ? 'rtl' : 'ltr';
    for (const [id, field] of Object.entries({'mock-message':'message','mock-button':'button','mock-title':'title','mock-description':'description','mock-cta':'ctaLabel'})) input(id).textContent = entry[field];
    const local = lang === 'fa' ? root : root + lang + '/';
    input('preview-link').href = local + '?promo-preview=1&draft='+draftId;
    input('landing-link').href = local + 'offers/?campaign=' + encodeURIComponent(data.campaign) + '&promo-preview=1&draft='+draftId;
  }

  function validUrl(value, optional = false) {
    if (!value) return optional;
    try {
      const url = new URL(value, location.origin);
      return !url.username && !url.password && (url.protocol === 'https:' || (url.origin === location.origin && url.pathname.startsWith(root)));
    } catch { return false; }
  }

  function prepare() {
    sync();
    if (!form.reportValidity()) return null;
    const timestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;
    const validDate = value => !value || timestamp.test(value) && Number.isFinite(Date.parse(value));
    if (!validDate(data.startAt) || !validDate(data.endAt) || (data.startAt && data.endAt && Date.parse(data.startAt)>=Date.parse(data.endAt)) || data.pages.some(page=>!/^\/(?:[a-z0-9-]+\/)*$/.test(page))) {
      input('editor-feedback').textContent = 'بازه زمانی یا قالب مسیرهای نمایش را بررسی کن.';
      return null;
    }
    for (const [locale, entry] of Object.entries(data.locales)) {
      if ((data.enabled && !data.landingEnabled && !entry.landingUrl) || fields.some(field => field !== 'landingUrl' && !entry[field]) || !validUrl(entry.ctaUrl) || !validUrl(entry.landingUrl, true)) {
        lang = locale;
        render();
        input('editor-feedback').textContent = 'اطلاعات یا لینک‌های این زبان را بررسی کن.';
        return null;
      }
    }
    return JSON.stringify(data,null,2) + '\n';
  }

  function save() {
    const json = prepare();
    if (!json) return null;
    draft = JSON.parse(json);
    input('editor-feedback').textContent = 'پیش‌نمایش آماده است. با بستن پنل، تغییرات آزمایشی از بین می‌روند.';
    return json;
  }

  fetch(root + 'promotions.json',{cache:'no-store'}).then(response => {
    if (!response.ok) throw new Error();
    return response.json();
  }).then(published => {
    input('publication-status').textContent = published.enabled ? 'تنظیمات نمونه: فعال' : 'تنظیمات نمونه: غیرفعال';
    data = structuredClone(published);
    input('startAt').value = data.startAt || '';
    input('endAt').value = data.endAt || '';
    input('pages').value = (data.pages || []).join('\n');
    input('enabled').checked = data.enabled;
    input('landingEnabled').checked = data.landingEnabled !== false;
    input('campaign').value = data.campaign;
    render();
    form.hidden = false;
  }).catch(() => {input('editor-error').hidden = false;});

  document.querySelectorAll('[data-locale]').forEach(button => button.addEventListener('click',() => { sync(); lang=button.dataset.locale; render(); }));
  form.addEventListener('input',preview);
  form.addEventListener('submit',event => {event.preventDefault();save();});
  for (const id of ['preview-link','landing-link']) input(id).addEventListener('click',event => {if (!save()) event.preventDefault();});
  input('copy-config').addEventListener('click',async () => {
    const json = save();
    if (!json) return;
    try { await navigator.clipboard.writeText(json);input('editor-feedback').textContent = 'تنظیمات آزمایشی کپی شد.'; }
    catch { input('editor-feedback').textContent = 'کپی ممکن نشد؛ از دکمه دانلود فایل استفاده کن.'; }
  });
  input('download-config').addEventListener('click',() => {
    const json = save();
    if (!json) return;
    const url = URL.createObjectURL(new Blob([json],{type:'application/json'}));
    const link = document.createElement('a');
    link.href=url;link.download='promotions.json';link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    input('editor-feedback').textContent = 'فایل تنظیمات آزمایشی آماده شد.';
  });
})();
