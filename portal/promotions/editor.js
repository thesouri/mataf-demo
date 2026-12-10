(() => {
  const root = '/mataf-demo/';
  const storageKey = 'mataf-promotion-draft-v1';
  const form = document.querySelector('#promotion-form');
  const fields = ['message','button','landingUrl','title','description','ctaLabel','ctaUrl'];
  const input = id => document.getElementById(id);
  let data, lang = 'fa';

  function sync() {
    data.enabled = input('enabled').checked;
    data.landingEnabled = input('landingEnabled').checked;
    data.campaign = input('campaign').value.trim();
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
    input('preview-link').href = local + '?promo-preview=1';
    input('landing-link').href = local + 'offers/?campaign=' + encodeURIComponent(data.campaign) + '&promo-preview=1';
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
    try { localStorage.setItem(storageKey,json); }
    catch { input('editor-feedback').textContent = 'ذخیره در مرورگر ممکن نیست.'; return null; }
    input('editor-feedback').textContent = 'پیش‌نمایش ذخیره شد. برای انتشار عمومی، تنظیمات را در گیت‌هاب ثبت کن.';
    return json;
  }

  fetch(root + 'promotions.json',{cache:'no-store'}).then(response => {
    if (!response.ok) throw new Error();
    return response.json();
  }).then(published => {
    input('publication-status').textContent = published.enabled ? 'نسخه عمومی: فعال' : 'نسخه عمومی: غیرفعال';
    try { data = JSON.parse(localStorage.getItem(storageKey)) || published; } catch { data = published; }
    if (!data.locales?.fa || !data.locales?.en || !data.locales?.ar || !data.locales?.ru) data = published;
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
    try { await navigator.clipboard.writeText(json);input('editor-feedback').textContent = 'تنظیمات کپی شد؛ فایل گیت‌هاب را با آن جایگزین کن.'; }
    catch { input('editor-feedback').textContent = 'کپی ممکن نشد؛ از دکمه دانلود فایل استفاده کن.'; }
  });
  input('download-config').addEventListener('click',() => {
    const json = save();
    if (!json) return;
    const url = URL.createObjectURL(new Blob([json],{type:'application/json'}));
    const link = document.createElement('a');
    link.href=url;link.download='promotions.json';link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    input('editor-feedback').textContent = 'فایل تنظیمات برای انتشار آماده شد.';
  });
})();
