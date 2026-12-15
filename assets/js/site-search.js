(function () {
  'use strict';
  const lang = (document.documentElement.lang || 'cs').split('-')[0];
  const strings = {
    cs: {
      button: 'Hledat', label: 'Hledat na celém webu', title: 'Co hledáš?', placeholder: 'Místo, téma nebo aplikace',
      close: 'Zavřít vyhledávání', loading: 'Načítám vyhledávání…', empty: 'Nic jsem nenašel. Zkus jiný nebo kratší výraz.',
      error: 'Vyhledávání se nepodařilo načíst.', retry: 'Zkusit znovu', foreign: 'Zahrnout další jazyky', czech: 'Česky',
      filters: 'Typ výsledku', types: ['Vše', 'Místa', 'Články', 'Videa', 'Recepty'],
      count: n => 'Nalezeno výsledků: ' + n, limit: ' · zobrazeno prvních 30'
    },
    en: {
      button: 'Search', label: 'Search the website', title: 'What are you looking for?', placeholder: 'A place, topic or project',
      close: 'Close search', loading: 'Loading search…', empty: 'No results. Try another or shorter term.',
      error: 'Search could not be loaded.', retry: 'Try again', foreign: 'Include other languages', czech: 'In Czech',
      filters: 'Result type', types: ['All', 'Places', 'Articles', 'Videos', 'Recipes'],
      count: n => n + ' results', limit: ' · showing the first 30'
    },
    it: {
      button: 'Cerca', label: 'Cerca nel sito', title: 'Che cosa cerchi?', placeholder: 'Un luogo, un tema o un progetto',
      close: 'Chiudi ricerca', loading: 'Caricamento della ricerca…', empty: 'Nessun risultato. Prova un altro termine o un nome più breve.',
      error: 'Impossibile caricare la ricerca.', retry: 'Riprova', foreign: 'Includi altre lingue', czech: 'In ceco',
      filters: 'Tipo di risultato', types: ['Tutti', 'Luoghi', 'Articoli', 'Video', 'Ricette'],
      count: n => n + ' risultati', limit: ' · primi 30 risultati'
    }
  }[lang];
  const header = document.querySelector('.site-header__inner');
  if (!strings || !header || document.querySelector('.site-search-open')) return;

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '/assets/css/site-search.css?v=20261215-search';
  document.head.append(style);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'site-search-open';
  button.setAttribute('aria-label', strings.label);
  button.title = strings.label;
  button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></svg><span></span>';
  button.querySelector('span').textContent = strings.button;
  header.insertBefore(button, header.querySelector('.nav-toggle, .nav'));
  document.dispatchEvent(new Event('site-header-controls-ready'));

  const dialog = document.createElement('dialog');
  dialog.className = 'site-search-dialog';
  dialog.setAttribute('aria-labelledby', 'site-search-title');
  dialog.innerHTML = '<div class="site-search-top"><h2 id="site-search-title"></h2><button type="button" class="site-search-close">×</button></div><form role="search"><label class="site-search-label" for="site-search-query"></label><input id="site-search-query" type="search" autocomplete="off" maxlength="120"><div class="site-search-filters" role="group"></div><label class="site-search-languages"><input type="checkbox"><span></span></label></form><p class="site-search-status" role="status" aria-live="polite"></p><ol class="site-search-results"></ol>';
  document.body.append(dialog);

  const input = dialog.querySelector('#site-search-query');
  const list = dialog.querySelector('ol');
  const status = dialog.querySelector('.site-search-status');
  const close = dialog.querySelector('.site-search-close');
  const filters = dialog.querySelector('.site-search-filters');
  const foreign = dialog.querySelector('input[type="checkbox"]');
  const types = ['', 'place', 'article', 'video', 'recipe'];
  let selectedType = '';
  let request = 0;
  let timer;

  dialog.querySelector('h2').textContent = strings.title;
  dialog.querySelector('.site-search-label').textContent = strings.label;
  dialog.querySelector('.site-search-languages span').textContent = strings.foreign;
  input.placeholder = strings.placeholder;
  close.setAttribute('aria-label', strings.close);
  filters.setAttribute('aria-label', strings.filters);
  types.forEach((type, index) => {
    const filter = document.createElement('button');
    filter.type = 'button';
    filter.textContent = strings.types[index];
    filter.setAttribute('aria-pressed', String(!type));
    filter.addEventListener('click', () => {
      selectedType = type;
      for (const other of filters.children) other.setAttribute('aria-pressed', String(other === filter));
      render();
    });
    filters.append(filter);
  });

  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'´]/g, ' ').toLowerCase().replace(/\s+/g, ' ').trim();

  function classify(url, kind) {
    if (kind === 'recipe' || kind === 'article') return kind;
    if (/#film-[\w-]{11}$/.test(url) || /\/videa(?:\/|\.html)/.test(url)) return 'video';
    if (/\/blog\//.test(url)) return 'article';
    if (/\/cestovani\/italie\/(?:regiony|mista|parky)\//.test(url) ||
        /^(?:\/(?:en|it))?\/cestovani\/[^/]+\/$/.test(url) &&
        !/\/(?:prestavba-dodavky|skryte-klenoty|pracovni-cesty|uzitecne-odkazy)\/$/.test(url)) return 'place';
    return '';
  }

  const indexes = new Map();
  function load(language) {
    if (!indexes.has(language)) {
      const pending = fetch('/assets/data/site-search-' + language + '.json?v=20261215-search')
        .then(response => {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        }).then(rows => rows.map(([url, title, section, text, kind, keywords, targetLang]) => {
          const type = classify(url, kind);
          const normalizedTitle = normalize(title);
          const normalizedSection = normalize(section);
          const normalizedText = normalize(text);
          const aliases = normalize(keywords);
          const path = normalize(decodeURI(url).replace(/[-_/#.]/g, ' '));
          const distinct = type === 'recipe' || /#film-[\w-]{11}$/.test(url) || kind === 'collection';
          const resultUrl = distinct ? url : url.split('#')[0];
          const group = resultUrl.replace(/^\/(?:en|it)(?=\/)/, '');
          return {
            url, title, section, text, kind, type, group, language, targetLang, normalizedTitle,
            normalizedSection, normalizedText, aliases, path,
            searchable: [normalizedTitle, normalizedSection, normalizedText, aliases, path].join(' ')
          };
        })).catch(error => {
          indexes.delete(language);
          throw error;
        });
      indexes.set(language, pending);
    }
    return indexes.get(language);
  }

  // Keep the Czech inflection fallback, but favor exact words and phrases.
  const matches = (text, term) => text.includes(term) ||
    (term.length >= 5 && text.includes(term.slice(0, -1)));

  function score(result, terms, phrase) {
    const { normalizedTitle: title, normalizedSection: section, normalizedText: text, aliases, path } = result;
    let rank = title === phrase ? 70 : title.includes(phrase) ? 26 : 0;
    if (result.kind === 'collection' && aliases.includes(phrase)) rank += 40;
    if (result.kind === 'recipe' && selectedType === 'recipe' && aliases.includes(phrase)) rank += 12;
    for (const term of terms) {
      if (!matches(result.searchable, term)) return -1;
      rank += title.includes(term) ? 14 : matches(title, term) ? 6 : 0;
      if (section !== title && section.includes(term)) rank += 7;
      if (aliases.includes(term)) rank += 4;
      if (text.includes(term)) rank += 2;
      if (path.includes(term)) rank += 3;
    }
    return rank;
  }

  function resultLabel(result) {
    let label = result.title;
    if (result.section && result.section !== result.title) {
      label = result.type === 'video' && /#film-/.test(result.url)
        ? result.section
        : label + ' — ' + result.section;
    }
    const destinationLanguage = result.targetLang || result.language;
    if (destinationLanguage !== lang) label += ' · ' + (destinationLanguage === 'cs' ? strings.czech : destinationLanguage.toUpperCase());
    return label;
  }

  async function render() {
    clearTimeout(timer);
    const current = ++request;
    const phrase = normalize(input.value);
    list.replaceChildren();
    if (!phrase) {
      status.textContent = '';
      return;
    }
    status.textContent = strings.loading;
    try {
      const languages = foreign.checked ? [lang, ...['cs', 'en', 'it'].filter(language => language !== lang)] : [lang];
      const data = (await Promise.all(languages.map(load))).flat();
      if (current !== request) return;
      const terms = phrase.split(' ');
      const ranked = data.filter(result => !selectedType || result.type === selectedType)
        .map(result => ({ result, rank: score(result, terms, phrase) }))
        .filter(match => match.rank >= 0)
        .sort((a, b) => Number(b.result.language === lang) - Number(a.result.language === lang) || b.rank - a.rank);
      const groups = new Map();
      for (const { result } of ranked) {
        if (!groups.has(result.group)) groups.set(result.group, result);
      }
      status.textContent = groups.size ? strings.count(groups.size) + (groups.size > 30 ? strings.limit : '') : strings.empty;
      for (const result of [...groups.values()].slice(0, 30)) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const snippet = document.createElement('span');
        a.href = result.url;
        a.textContent = resultLabel(result);
        if (result.type) {
          const type = document.createElement('small');
          type.className = 'site-search-result-type';
          type.textContent = strings.types[types.indexOf(result.type)];
          li.append(type);
        }
        const positions = terms.map(term => result.normalizedText.indexOf(term)).filter(position => position >= 0);
        const start = Math.max(0, Math.min(...positions, result.text.length) - 65);
        const offset = positions.length ? start : 0;
        snippet.textContent = (offset ? '…' : '') + result.text.slice(offset, offset + 160).trim() +
          (result.text.length > offset + 160 ? '…' : '');
        li.append(a, snippet);
        list.append(li);
      }
    } catch (error) {
      if (current !== request) return;
      status.textContent = strings.error + ' ';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = strings.retry;
      retry.addEventListener('click', render);
      status.append(retry);
    }
  }

  button.addEventListener('click', () => {
    dialog.showModal();
    input.focus();
    load(lang).catch(() => {});
  });
  function dismiss() {
    dialog.close();
    button.focus();
  }
  close.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dismiss(); });
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  foreign.addEventListener('change', render);
  input.addEventListener('input', () => {
    ++request;
    clearTimeout(timer);
    timer = setTimeout(render, 120);
  });
})();
