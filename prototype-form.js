(() => {
  const form = document.getElementById('project-form');
  if (!form) return;
  const copy = window.MATAF_PROTOTYPE_FORM[document.documentElement.lang];
  const params = new URLSearchParams(location.search);
  const fields = [...form.querySelectorAll('input[required], textarea[required]')];
  const stages = [...form.querySelectorAll('[data-project-stage]')];
  const service = form.querySelector('#prototype-service');
  const choices = [...service.querySelectorAll('input[type="checkbox"]')];
  const khans = [...service.querySelectorAll('details')];
  const serviceError = form.querySelector('#prototype-service-error');
  const contact = form.querySelector('#prototype-contact');
  const status = form.querySelector('[data-project-status]');
  const submit = form.querySelector('button[type="submit"]');
  const failure = form.querySelector('[data-project-failure]');
  let stage = 'route';
  let route = 'challenge';
  let sending = false;
  function show(next, focus = true) {
    stage = next;
    for (const section of stages) section.hidden = section.dataset.projectStage !== next;
    if (focus) stages.find(section=>!section.hidden)?.querySelector('summary,textarea,button')?.focus();
  }
  function error(field, message) {
    const note = document.getElementById(field.id + '-error');
    note.textContent = message;
    note.hidden = !message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    const ids = (field.getAttribute('aria-describedby') || '').split(' ').filter(id => id && id !== note.id);
    if (message) ids.push(note.id);
    if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
    if (message) field.focus();
    return !message;
  }
  function updateServices() {
    for (const khan of khans) {
      const count = khan.querySelectorAll('input:checked').length;
      khan.querySelector('[data-service-count]').textContent = count
        ? new Intl.NumberFormat(document.documentElement.lang).format(count) : '';
    }
    if (choices.some(choice => choice.checked)) serviceError.hidden = true;
  }
  function nextFromServices() {
    if (choices.some(choice => choice.checked)) {
      show('details');
      return;
    }
    serviceError.hidden = false;
    khans[0].open = true;
    choices[0].focus();
  }
  service.addEventListener('change', updateServices);
  function valid(field) {
    const value = field.value.trim();
    if (!value) return error(field,copy[20]);
    if (field === contact) {
      const normalized = value.replace(/[۰-۹٠-٩]/g,d=>String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.indexOf(d)%10));
      const number = normalized.replace(/\D/g,'');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !(/^\+?[\d\s().-]+$/.test(normalized) && number.length>=7 && number.length<=15)) return error(field,copy[21]);
    }
    return true;
  }
  for (const field of fields) field.addEventListener('input',()=>error(field,''));
  form.querySelectorAll('[data-project-route]').forEach(button=>button.addEventListener('click',()=>{
    route = button.dataset.projectRoute;
    show(route === 'service' ? 'service' : 'details');
  }));
  form.querySelector('[data-project-next]').addEventListener('click',nextFromServices);
  form.querySelectorAll('[data-project-back]').forEach(button=>button.addEventListener('click',()=>{
    status.textContent='';
    show(stage==='details' && route==='service' ? 'service' : 'route');
  }));
  const incoming = params.get('service');
  const preselected = choices.find(choice => choice.value === incoming);
  if (preselected) {
    preselected.checked = true;
    preselected.closest('details').open = true;
    updateServices();
    route = 'service';
    show('service', false);
  }
  if (params.get('mode')==='meeting') document.getElementById('form-mode').textContent=copy[1];
  if (params.get('from')==='social-responsibility' && !incoming) show('details',false);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (stage==='service') {nextFromServices();return;}
    if (stage!=='details' || sending || !fields.every(valid)) return;
    sending=true;
    const simulateFailure=failure.checked;
    const active=stages.find(section=>!section.hidden);
    active.disabled=true;
    form.setAttribute('aria-busy','true');
    status.textContent=copy[16];
    window.setTimeout(()=>{
      sending=false;
      active.disabled=false;
      form.removeAttribute('aria-busy');
      if (simulateFailure) {
        failure.checked=false;
        submit.textContent=copy[19];
        status.textContent=copy[18];
      } else {
        form.reset();
        khans.forEach((khan,index)=>{khan.open=index===0;});
        updateServices();
        show('route',false);
        submit.textContent=copy[14];
        status.textContent=copy[17];
      }
      status.focus();
    },350);
  });
})();
