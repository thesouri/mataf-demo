(() => {
  const root = '/mataf-demo/';
  const main = document.querySelector('main');
  if (!main) return;

  const platformMarks = {
    rubika: 'platform-rubika.webp',
    eitaa: 'platform-eitaa.webp',
    bale: 'bale-mark.svg?v=mono',
    soroush: 'platform-soroush.webp',
    neshan: 'platform-neshan.webp',
    balad: 'platform-balad.webp',
    'yektanet-ads': 'platform-yektanet.webp',
    'tapsell-ads': 'platform-tapsell.webp',
  };

  function element(tag, className = '', content = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function icon(slug, symbol) {
    const frame = element('span', 'service-detail-mark');
    frame.setAttribute('aria-hidden', 'true');
    const platform = platformMarks[slug];
    if (platform) {
      const image = element('img');
      image.src = root + 'a/' + platform;
      image.width = 32;
      image.height = 32;
      image.alt = '';
      image.decoding = 'async';
      frame.append(image);
    } else {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 64 64');
      svg.setAttribute('focusable', 'false');
      const use = document.createElementNS(ns, 'use');
      use.setAttribute('href', root + 'a/service-marks.svg#' + symbol);
      svg.append(use);
      frame.append(svg);
    }
    return frame;
  }

  function block(title, content, tag) {
    const box = element('div', 'service-detail-block');
    box.append(element(tag, '', title));
    if (Array.isArray(content)) {
      const list = element('ul');
      content.forEach(item => list.append(element('li', '', item)));
      box.append(list);
    } else {
      box.append(element('p', '', content));
    }
    return box;
  }

  function brief(slug, entry, labels, standalone) {
    const [symbol, fit, process, outputs, measurement] = entry;
    const [heading, fitLabel, processLabel, outputLabel, measureLabel] = labels;
    const wrapper = element(standalone ? 'section' : 'details', standalone ? 'wrap service-detail-panel' : 'service-detail-expand');
    const title = element(standalone ? 'h2' : 'summary', 'service-detail-title');
    if (standalone) title.append(icon(slug, symbol));
    title.append(element('span', '', heading));
    wrapper.append(title);
    const grid = element('div', 'service-detail-grid');
    const level = standalone ? 'h3' : 'h4';
    if (fit) grid.append(block(fitLabel, fit, level));
    if (process) grid.append(block(processLabel, process, level));
    grid.append(block(outputLabel, outputs, level), block(measureLabel, measurement, level));
    wrapper.append(grid);
    return wrapper;
  }

  const lang = ['fa', 'en', 'ar', 'ru'].includes(document.documentElement.lang) ? document.documentElement.lang : 'fa';
  const pageSlug = location.pathname.replace(/index\.html$/, '').split('/').filter(Boolean).at(-1);
  const articles = [...main.querySelectorAll('article.market-service[id]')];
  fetch(root + 'i18n/service-details-' + lang + '.json?v=regional-media2')
    .then(response => {
      if (!response.ok) throw new Error('Service details unavailable');
      return response.json();
    })
    .then(({labels, services}) => {
      const panelAnchor = main.querySelector('.service-hero, .market-hero');
      if (panelAnchor && services[pageSlug]) {
        const panel = brief(pageSlug, services[pageSlug], labels, true);
        const firstLink = main.querySelector('.service-hero .actions a, .market-hero .actions a[href*="/contact/"]');
        if (firstLink) {
          const action = element('a', 'text-link service-detail-action', labels[5]);
          action.href = firstLink.href;
          panel.append(action);
        }
        // Insert below the hero without changing the existing artwork or story sections.
        const after = panelAnchor.matches('.service-hero') ? panelAnchor.parentElement : panelAnchor;
        after.after(panel);
      }
      for (const article of articles) {
        const entry = services[article.id];
        if (!entry) continue;
        const heading = article.querySelector('h2, h3');
        if (platformMarks[article.id] && heading) {
          article.classList.add('service-platform');
          const line = element('div', 'service-platform-heading');
          heading.before(line);
          line.append(icon(article.id, entry[0]), heading);
        }
        const detail = brief(article.id, entry, labels, false);
        const action = article.querySelector('.market-service-cta');
        if (action) action.before(detail);
        else article.append(detail);
      }
      function expandActiveService() {
        const detail = document.getElementById(location.hash.slice(1))?.querySelector('.service-detail-expand');
        if (detail) detail.open = true;
      }
      expandActiveService();
      if (articles.length) window.addEventListener('hashchange', expandActiveService);
    })
    .catch(() => {
      // The original descriptions and request links are available without this enhancement.
    });
})();
