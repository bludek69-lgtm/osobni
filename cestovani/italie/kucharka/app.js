(() => {
  'use strict';

  const { regions, recipes, journeys, guides, cucina, language, recipeVideos = {}, recipeAliases = {}, ingredientTips = {},
    recipeProducts = {},
    shoppingLinks = [], shoppingCategories = [] } = window.cookbook;
  const main = document.querySelector('main');
  const photoPreview = document.querySelector('#photo-preview');
  const regionById = new Map(regions.map(region => [region.id, region]));
  const recipeById = new Map(recipes.map(recipe => [recipe.id, recipe]));
  const demoRecipe = recipeById.get('panzanella');
  const storageKey = 'cestovatel69.kucharka.v1';
  const number = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 3 });
  const filters = { query: '', region: '', type: '', time: '', difficulty: '' };
  const indexFilters = { query: '', language: 'it', letter: '' };
  const indexCollators = { cs: new Intl.Collator('cs'), it: new Intl.Collator('it') };
  const servings = new Map();
  const completed = new Map();
  const symbols = {
    tomato: '🍅', basil: '🌿', aubergine: '🍆', default: '🍽'
  };
  const mapTones = ['sand', 'pink', 'olive', 'peach', 'gold'];
  const recipePageSize = 24;
  const timerLimitMinutes = 24 * 60;
  let visibleRecipeCount = recipePageSize;
  let storageAvailable = true;
  let saved = readStorage();
  let cooking = null;
  let timer = { end: 0, total: 0, remaining: 0, interval: 0, finished: false };
  let renderedHash = '';
  let selectedRegion = 'toskansko';
  let demoStep = 0;
  let demoFinished = false;

  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function searchText(value) {
    return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  }

  function readStorage() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
      return {
        favorites: Array.isArray(value.favorites) ? value.favorites.filter(id => recipeById.has(id)) : [],
        shopping: Array.isArray(value.shopping) ? value.shopping.filter(item =>
          typeof item?.key === 'string' && typeof item.name === 'string' && typeof item.unit === 'string'
          && (item.amount === null || (Number.isFinite(item.amount) && item.amount >= 0))) : [],
        hiddenGuides: Array.isArray(value.hiddenGuides) ? value.hiddenGuides.filter(id => Object.hasOwn(guides, id)) : []
      };
    } catch {
      storageAvailable = false;
      return { favorites: [], shopping: [], hiddenGuides: [] };
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
    updateNav();
  }

  function announce(message) {
    const status = document.querySelector('#announcement');
    status.textContent = '';
    requestAnimationFrame(() => { status.textContent = message; });
  }

  function updateNav() {
    for (const kind of ['favorites', 'shopping']) {
      const count = saved[kind].length;
      document.querySelector(`[data-count="${kind}"]`).textContent = count || '';
    }
  }

  function links(items) {
    return `<ul class="link-list">${items.map(item =>
      `<li>${sourceLink(item.url, item.title)}</li>`).join('')}</ul>`;
  }

  function sourceLink(url, label) {
    if (!url) return escape(label);
    const external = /^https?:\/\//i.test(url) && !/^https?:\/\/(?:www\.)?cestovatel69\.cz(?:[/:?#]|$)/i.test(url);
    return `<a href="${escape(url)}"${external ? ' target="_blank" rel="noopener"' : ''}>${escape(label)}</a>`;
  }

  function isVideoPlatform(url) {
    return /^https?:\/\/(?:[\w-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtu\.be)(?:[/:?#]|$)/i.test(url);
  }

  function purchaseLinks(items) {
    if (!items.length) return '';
    return `<div class="purchase-links">
      <ul class="link-list">${items.map(item =>
        `<li><a href="${escape(item.url)}" target="_blank" rel="sponsored noopener">${escape(item.title)}</a></li>`).join('')}</ul>
      <p>Nákupem přes tyto odkazy nám pomáháš tvořit další recepty. Můžeme za něj získat provizi.</p>
    </div>`;
  }

  function purchaseOptions(ingredients, featured = []) {
    const names = ingredients.filter(item => item.shop !== false).map(item => searchText(item.name));
    const products = [...new Map(featured.map(item => [item.url, item])).values()];
    const featuredCategories = new Set(products.map(item => item.category));
    const categories = shoppingCategories.filter(category =>
      !featuredCategories.has(category.id) && names.some(name => category.matches.test(name)));
    return [...products, ...categories.slice(0, Math.max(0, 3 - products.length)), ...shoppingLinks];
  }

  function regionLink(id) {
    return `<a href="#region/${id}">${escape(regionById.get(id).cs)}</a>`;
  }

  function recipeCount(count) {
    if (!count) return 'Bez receptu';
    if (count === 1) return '1 recept';
    return `${count} ${count < 5 ? 'recepty' : 'receptů'}`;
  }

  function duration(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return hours ? `${hours} h${remainder ? ` ${remainder} min` : ''}` : `${minutes} min`;
  }

  function pageHeader(kicker, title, description = '') {
    return `<header class="page-heading"><p class="eyebrow">${escape(kicker)}</p>
      <h1>${escape(title)}</h1>${description ? `<p>${escape(description)}</p>` : ''}</header>`;
  }

  function favoriteButton(recipe) {
    const active = saved.favorites.includes(recipe.id);
    return `<button type="button" class="secondary favorite" data-action="favorite" data-id="${recipe.id}" aria-pressed="${active}" aria-label="${active ? 'Odebrat z oblíbených' : 'Uložit do oblíbených'}: ${escape(recipe.it)}"><span aria-hidden="true">${active ? '♥' : '♡'}</span> ${active ? 'Uloženo' : 'Oblíbit'}</button>`;
  }

  function photoButton(image, description) {
    return `<button type="button" class="photo-open" data-action="photo-open" aria-haspopup="dialog"
      aria-label="Zvětšit fotografii – ${escape(description)}">${image}</button>`;
  }

  function recipeVisual(recipe, enlarge = false) {
    if (recipe.image) {
      const credit = recipe.imageCredit;
      const visualClass = credit?.uncropped ? 'visual visual--uncropped' : 'visual';
      const label = credit?.uncropped ? '' : `<span class="visual-label">${escape(credit?.label || 'Ilustrační snímek · AI')}</span>`;
      const description = credit?.alt || recipe.it;
      const image = `<img src="./media/${escape(recipe.image)}" alt="${escape(description)}" loading="lazy">${label}`;
      return `<div class="${visualClass}">${enlarge ? photoButton(image, description) : image}</div>`;
    }
    return `<div class="visual placeholder ${escape(recipe.tone || 'default')}"><span aria-hidden="true">${symbols[recipe.tone] || symbols.default}</span><span class="visual-label">${recipe.coverSource ? 'Fotografie u zdroje' : 'Zástupný obrázek'}</span></div>`;
  }

  function photoCredit(photo) {
    return [escape(photo.author || photo.publisher), sourceLink(photo.url, photo.title ? 'Zdroj snímku: ' + photo.title : 'Zdroj fotografie'),
      photo.license && sourceLink(photo.licenseUrl, photo.license),
      escape(photo.changes)].filter(Boolean).join(' · ');
  }

  function recipePicture(recipe) {
    const credit = recipe.imageCredit;
    const source = recipe.coverSource;
    const hasCredit = credit?.author || credit?.publisher;
    return `<div class="recipe-picture">${recipeVisual(recipe, true)}${hasCredit
      ? `<p class="photo-credit">${credit.note ? escape(credit.note) + '<br>' : ''}${photoCredit(credit)}</p>` : ''}
      ${!hasCredit && source ? `<p class="photo-credit">${sourceLink(source.url, 'Fotografie hotového jídla u zdroje')}${source.note ? `<br>${escape(source.note)}` : ''}</p>` : ''}</div>`;
  }

  function stepPhotos(step) {
    const photos = step.photos || (step.picture
      ? [{ file: step.picture, alt: step.title, note: 'Ilustrační snímek · AI' }] : []);
    if (!photos.length) return '';
    return `<div class="step-photos">${photos.map(photo => {
      const description = photo.alt || step.title;
      const image = `<img src="./media/${escape(photo.file)}" alt="${escape(description)}" loading="lazy">`;
      return `<figure>${photoButton(image, description)}
        <figcaption>${escape(photo.note)}${photo.author ? `<span class="photo-credit">${photoCredit(photo)}</span>` : ''}</figcaption>
        </figure>`;
    }).join('')}</div>`;
  }

  function card(recipe) {
    return `<article class="recipe-card">
      <a class="card-image-link" href="#recept/${recipe.id}" aria-label="${escape(recipe.it)}">${recipeVisual(recipe)}</a>
      <div class="card-content"><p class="eyebrow">${recipe.regions.map(regionLink).join(' · ')}</p>
        <h3><a href="#recept/${recipe.id}"><span lang="it">${escape(recipe.it)}</span></a></h3>
        <p>${escape(recipe.cs)}</p><div class="card-bottom"><span>${duration(recipe.prep + recipe.cook + recipe.rest)} · ${escape(recipe.difficulty)}</span>${favoriteButton(recipe)}</div>
      </div></article>`;
  }

  function guideCard(id, context) {
    const guide = guides[id];
    if (saved.hiddenGuides.includes(id)) {
      return `<div data-guide="${id}" data-context="${context}"><button type="button" class="secondary" data-action="guide" data-id="${id}">Zobrazit průvodce · ${guide.name}</button></div>`;
    }
    const media = guide.media[language]?.[context];
    const hasVideo = Boolean(media?.video && media?.captions);
    const portrait = `<div class="portrait ${id}" role="img" aria-label="${escape(guide.look)}"></div>`;
    const movie = hasVideo ? `<video class="guide-media" controls playsinline preload="metadata" aria-label="${guide.name} · video s titulky" src="${escape(media.video)}" poster="./media/${id}.webp">
      ${location.protocol === 'file:' ? '' : `<track kind="captions" src="${escape(media.captions)}" srclang="${language}" label="Čeština" default>`}
      </video>` : portrait;
    return `<article class="guide-card${hasVideo ? ' guide-video' : ''}" data-guide="${id}" data-context="${context}">
      ${movie}
      <div class="guide-copy"><p class="eyebrow">Digitální průvodce</p><h3>${guide.name} <small>${guide.role}</small></h3>
        <p>${escape(guide[context])}</p>
        ${hasVideo ? `<div class="guide-play-row"><button type="button" class="secondary guide-play" data-action="guide-play" aria-label="Přehrát video · ${guide.name}"><span aria-hidden="true">▶</span> Přehrát video</button> ${videoLanguage(language)}</div>
          <p class="muted media-status" data-media-status role="status" hidden></p>`
          : media?.audio ? `<audio class="guide-media" controls preload="none" src="${escape(media.audio)}"></audio>`
          : '<p class="muted media-status">Textová ukázka</p>'}
        <div class="guide-links"><button type="button" class="text-button" data-action="guide" data-id="${id}">Skrýt průvodce · ${guide.name}</button>
          ${media?.source ? `<a href="${escape(media.source)}">Jak video vzniklo</a>` : ''}</div>
      </div></article>`;
  }

  function addLocalCaptions() {
    if (location.protocol !== 'file:' || typeof VTTCue !== 'function') return;
    for (const video of main.querySelectorAll('.guide-video video')) {
      if (video.textTracks.length) continue;
      const { guide, context } = video.closest('[data-guide]').dataset;
      const cues = guides[guide].media[language][context].cues;
      if (!cues?.length) continue;
      const track = video.addTextTrack('captions', 'Čeština', language);
      for (const [start, end, text] of cues) track.addCue(new VTTCue(start, end, text));
      track.mode = 'showing';
    }
  }

  function home() {
    const showVideos = guides.sofia.media[language]?.intro?.video;
    return `<section class="hero">
      <div class="hero-copy"><p class="eyebrow">Interaktivní italská kuchařka</p>
        <h1>Itálie na talíři<span>Cesta 20 regiony</span></h1>
        <p>Vyzkoušej ${recipeCount(recipes.length)} z ${regions.length} regionů, od alpských údolí po Sicílii. Přepočítej porce a vař krok za krokem.</p>
        <div class="actions"><button type="button" class="button" data-action="open-kitchen">Vařit se Sofií</button><a class="button secondary" href="#regiony">Objevit regiony</a>
          ${showVideos ? '<a class="text-button" href="#pruvodci">Seznámit se se Sofií</a>' : ''}</div>
      </div>
      <figure class="hero-photo"><a class="hero-picture" href="#recept/${demoRecipe.id}">
        <img src="./media/${escape(demoRecipe.image)}" alt="${escape(demoRecipe.imageCredit?.alt || demoRecipe.it)}" fetchpriority="high">
        <div class="hero-caption"><span><strong>Panzanella</strong><small>Toskánsko</small></span></div>
      </a>${demoRecipe.imageCredit ? `<figcaption class="photo-credit">${photoCredit(demoRecipe.imageCredit)}</figcaption>` : ''}</figure>
    </section>
    <section class="section kitchen" id="kitchen" aria-labelledby="kitchen-heading">
      <div class="section-heading"><h2 id="kitchen-heading" tabindex="-1">Panzanella se Sofií</h2><a href="#recept/${demoRecipe.id}">Celý recept</a></div>
      <div class="kitchen-grid"><figure class="kitchen-photo"><div id="kitchen-scene"></div><figcaption id="kitchen-credit"></figcaption></figure>
        <div class="panel kitchen-controls" id="cooking-demo"></div></div>
    </section>
    <section class="section" aria-labelledby="guides"><div class="section-heading"><h2 id="guides">Sofia</h2></div>
      ${guideCard('sofia', 'intro')}
    </section>
    <section class="section" aria-labelledby="featured"><div class="section-heading"><h2 id="featured">Vybrané recepty</h2><a href="#recepty">Všechny recepty</a></div>
      <div class="recipe-grid">${recipes.slice(0, 6).map(card).join('')}</div>
    </section>`;
  }

  function mapPreview(region) {
    const localRecipes = recipes.filter(recipe => recipe.regions.includes(region.id));
    return `<div class="map-preview-copy"><p class="eyebrow" lang="it">${escape(region.it)}</p>
      <h2>${escape(region.cs)}</h2><p>${escape(region.intro)}</p>
      <p><strong>Co ochutnat</strong> · ${escape(region.dishes)}</p>
      ${localRecipes.length ? `<ul class="map-recipes" role="list">${localRecipes.slice(0, 3).map(recipe => `<li><a href="#recept/${recipe.id}" lang="it">${escape(recipe.it)}</a></li>`).join('')}</ul>`
        : '<p class="muted">Recepty zatím připravujeme.</p>'}
      <a class="button secondary" href="#region/${region.id}">Otevřít region${localRecipes.length ? ` · ${recipeCount(localRecipes.length)}` : ''}</a></div>`;
  }

  function regionMap() {
    const map = window.italyMap;
    if (!map) return '';
    const paths = regions.map(region => {
      const shape = map.paths[region.code];
      const tone = mapTones[region.code % mapTones.length];
      return `<a href="#region/${region.id}" aria-label="${escape(region.cs)}" data-map-region="${region.id}" data-map-pick${region.id === selectedRegion ? ' aria-current="true"' : ''}>
        <path d="${shape.path}" class="map-region ${tone}" fill-rule="evenodd"><title>${escape(region.cs)}</title></path>
        <circle class="map-pin" cx="${shape.x}" cy="${shape.y}" r="3.5"/>
      </a>`;
    }).join('');
    return `<figure class="map-panel"><div class="map-header"><span>Mapa Itálie</span><strong id="map-selected">${escape(regionById.get(selectedRegion).cs)}</strong></div>
      <svg class="map" viewBox="${map.viewBox}" role="group" aria-label="Interaktivní mapa 20 italských regionů">${paths}</svg>
      <figcaption>Hranice: <a href="https://github.com/guglielmo/geojson-italy">ISTAT přes geojson-italy</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.cs">CC BY 4.0</a>. Zjednodušené obrysy.</figcaption></figure>`;
  }

  function regionList() {
    const rows = regions.map(region => {
      const count = recipes.filter(recipe => recipe.regions.includes(region.id)).length;
      return `<li><a href="#region/${region.id}" data-map-region="${region.id}">
        <span><strong>${escape(region.cs)}</strong><small lang="it">${escape(region.it)}</small></span>
        <span class="region-count">${recipeCount(count)}</span>
      </a></li>`;
    }).join('');
    return pageHeader('Cesta 20 regiony', 'Regiony Itálie', 'Vyber region na mapě nebo v seznamu a podívej se, co se tam vaří.')
      + (window.italyMap ? '<button type="button" class="text-button map-skip" data-action="region-list">Přejít na seznam regionů</button>' : '')
      + `<div class="atlas">${regionMap()}<div class="atlas-details">
        ${window.italyMap ? `<section class="panel map-preview" id="map-preview" tabindex="-1" aria-label="Vybraný region">${mapPreview(regionById.get(selectedRegion))}</section>` : ''}
        <ul class="region-list" tabindex="-1" aria-label="Seznam regionů">${rows}</ul></div></div>`;
  }

  function pickRegion(id) {
    selectedRegion = id;
    const region = regionById.get(id);
    const preview = main.querySelector('#map-preview');
    preview.innerHTML = mapPreview(region);
    main.querySelector('#map-selected').textContent = region.cs;
    for (const link of main.querySelectorAll('[data-map-pick]')) {
      if (link.dataset.mapRegion === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    const title = preview.querySelector('h2');
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    preview.scrollIntoView({ block: 'nearest' });
  }

  function regionDetail(region) {
    const localRecipes = recipes.filter(recipe => recipe.regions.includes(region.id));
    const shape = window.italyMap?.paths[region.code];
    const area = shape ? `<svg viewBox="${shape.box}" role="img" aria-label="Obrys regionu ${escape(region.cs)}"><path d="${shape.path}" fill-rule="evenodd"/></svg>` : '<span aria-hidden="true">🍽</span>';
    const related = (journeys[region.id] || []).filter(source => !isVideoPlatform(source.url));
    return `<a class="back" href="#regiony">Všechny regiony</a>
      <div class="region-intro">
        ${pageHeader(region.it, region.cs, region.intro)}
        <figure class="region-art">${area}<figcaption>${shape ? 'Obrys z dat ISTAT · CC BY 4.0' : 'Zástupný obrázek regionu'}</figcaption></figure>
      </div>
      <dl class="facts panel"><div><dt>Typické suroviny</dt><dd>${escape(region.ingredients)}</dd></div>
        <div><dt>Co ochutnat</dt><dd>${escape(region.dishes)}</dd></div></dl>
      ${region.id === 'toskansko' ? `<section class="section"><h2>Toskánsko se Sofií</h2>${guideCard('sofia', 'region')}</section>` : ''}
      <section class="section"><h2>Recepty z regionu</h2>${localRecipes.length
        ? `<div class="recipe-grid">${localRecipes.map(card).join('')}</div>`
        : '<div class="panel empty"><p>Pro tento region zatím nemáme recept se surovinami a postupem.</p><a href="#recepty">Prohlédnout dostupné recepty</a></div>'}</section>
      ${related.length ? `<section class="section panel"><h2>Na cestách s Luďkem</h2>${links(related)}</section>` : ''}
      <section class="section panel"><h2>Zdroje</h2>${links([{ title: 'Regionální kuchyně a tradice', url: region.url },
        ...(shape ? [{ title: 'Geografická data ISTAT, úprava obrysu · CC BY 4.0', url: 'https://github.com/guglielmo/geojson-italy' }] : [])])}</section>`;
  }

  function selectFilter(name, label, options) {
    return `<label><span id="filter-${name}-label">${label}</span><select name="${name}" aria-labelledby="filter-${name}-label"><option value="">Vše</option>${options.map(([value, text]) =>
      `<option value="${escape(value)}" ${value === filters[name] ? 'selected' : ''}>${escape(text)}</option>`).join('')}</select></label>`;
  }

  function recipeList() {
    return pageHeader('Kuchařka', 'Všechny recepty', 'Hledej česky, italsky nebo podle surovin.')
      + '<p class="actions"><a href="#rejstrik">Abecední rejstřík receptů</a></p>'
      + `<form class="panel filter" id="filters">
        <label class="search">Hledat <input type="search" name="query" value="${escape(filters.query)}" placeholder="Například rajčata, Panzanella"></label>
        ${selectFilter('region', 'Region', regions.map(region => [region.id, region.cs]))}
        ${selectFilter('type', 'Druh jídla', [...new Set(recipes.map(recipe => recipe.type))].map(type => [type, type]))}
        ${selectFilter('time', 'Celková doba', [['30', 'Do 30 min'], ['45', 'Do 45 min'], ['60', 'Do 60 min']])}
        ${selectFilter('difficulty', 'Obtížnost', [...new Set(recipes.map(recipe => recipe.difficulty))].map(level => [level, level]))}
        <button type="reset" class="text-button">Vymazat filtry</button>
      </form><div id="results"></div>`;
  }

  function renderResults() {
    const target = document.querySelector('#results');
    if (!target) return;
    const words = searchText(filters.query.trim()).split(/\s+/).filter(Boolean);
    const matches = recipes.filter(recipe => {
      const searchable = searchText([recipe.cs, recipe.it, ...recipe.ingredients.map(item => item.name)].join(' '));
      return words.every(word => searchable.includes(word))
        && (!filters.region || recipe.regions.includes(filters.region))
        && (!filters.type || recipe.type === filters.type)
        && (!filters.time || recipe.prep + recipe.cook + recipe.rest <= Number(filters.time))
        && (!filters.difficulty || recipe.difficulty === filters.difficulty);
    });
    const visible = matches.slice(0, visibleRecipeCount);
    const remaining = matches.length - visible.length;
    target.innerHTML = `<p class="result-count" role="status">Počet receptů: ${matches.length}${remaining ? ` · Zobrazeno ${visible.length}` : ''}</p>`
      + (visible.length ? `<div class="recipe-grid">${visible.map(card).join('')}</div>`
        : '<div class="panel empty"><h2>Žádný recept neodpovídá</h2><p>Zkus jiné slovo nebo uprav filtry.</p></div>')
      + (remaining ? `<div class="actions"><button class="button secondary" type="button" data-action="more-recipes">Zobrazit další recepty (${Math.min(remaining, recipePageSize)})</button></div>` : '');
  }

  function recipeIndex() {
    return pageHeader('Kuchařka', 'Rejstřík receptů', 'Procházej recepty podle abecedy nebo hledej podle názvu, regionu a surovin.')
      + `<form id="index-filters" class="panel index-filters">
        <label for="index-query">Hledat v rejstříku<input id="index-query" type="search" name="query" value="${escape(indexFilters.query)}"></label>
        <label for="index-language">Řadit podle<select id="index-language" name="language">
          <option value="it"${indexFilters.language === 'it' ? ' selected' : ''}>Italského názvu</option>
          <option value="cs"${indexFilters.language === 'cs' ? ' selected' : ''}>Českého názvu</option>
        </select></label>
      </form>
      <div id="index-letters" class="index-letters" role="group" aria-label="Počáteční písmeno"></div>
      <p class="result-count" id="index-count" role="status"></p>
      <div id="index-results"></div>`;
  }

  function indexSearchText(value) {
    return searchText(value).replace(/[’']/g, '').replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
  }

  function renderIndexResults() {
    const target = main.querySelector('#index-results');
    if (!target) return;
    const { language: order, query, letter } = indexFilters;
    const collator = indexCollators[order];
    const words = indexSearchText(query).split(' ').filter(Boolean);
    const groups = new Map();
    const entries = [...recipes].sort((a, b) => collator.compare(a[order], b[order]));
    for (const recipe of entries) {
      const regionNames = recipe.regions.map(id => regionById.get(id).cs);
      const searchable = indexSearchText([recipe.it, recipe.cs, ...regionNames, ...(recipeAliases[recipe.id] || []),
        ...recipe.ingredients.map(item => item.name)].join(' '));
      if (!words.every(word => searchable.includes(word))) continue;
      const title = recipe[order].toLocaleUpperCase(order);
      const initial = order === 'cs' && title.startsWith('CH') ? 'CH' : title[0];
      if (!groups.has(initial)) groups.set(initial, []);
      groups.get(initial).push(recipe);
    }

    const letters = main.querySelector('#index-letters');
    letters.innerHTML = groups.size ? ['', ...[...groups.keys()].sort(collator.compare)].map(value =>
      `<button class="secondary" type="button" data-action="index-letter" data-letter="${escape(value)}" aria-pressed="${value === letter}">${escape(value || 'Všechna písmena')}</button>`).join('') : '';
    const visible = letter ? [[letter, groups.get(letter) || []]] : [...groups].sort(([a], [b]) => collator.compare(a, b));
    const count = visible.reduce((total, [, items]) => total + items.length, 0);
    main.querySelector('#index-count').textContent = `Počet receptů: ${count}`;
    const alternate = order === 'it' ? 'cs' : 'it';
    target.innerHTML = count ? visible.map(([initial, items]) =>
      `<section class="panel index-group"><h2>${escape(initial)}</h2><ul class="index-entries">${items.map(recipe =>
        `<li><div><a href="#recept/${recipe.id}" lang="${order}">${escape(recipe[order])}</a><span lang="${alternate}">${escape(recipe[alternate])}</span></div>
          <div class="index-region">${recipe.regions.map(regionLink).join(' · ')}</div></li>`).join('')}</ul></section>`).join('')
      : '<div class="panel empty"><h2>Žádný recept neodpovídá</h2><p>Zkus jiný název, region nebo surovinu.</p></div>';
  }

  function portionCount(recipe) {
    return servings.get(recipe.id) ?? recipe.portions;
  }

  function quantity(item, scale = 1) {
    if (item.amount === null) return item.note || 'podle chuti';
    const amount = item.amount * scale;
    const unit = item.unit === 'stroužky' ? (amount === 1 ? 'stroužek' : amount === 2 || amount === 3 || amount === 4 ? 'stroužky' : Number.isInteger(amount) ? 'stroužků' : 'stroužku') : item.unit;
    const formattedAmount = amount > 0 && amount < 0.001 ? '< 0,001' : number.format(amount);
    return [formattedAmount, unit].filter(Boolean).join(' ');
  }

  function ingredientList(recipe) {
    const scale = portionCount(recipe) / recipe.portions;
    return `<ul class="ingredients">${recipe.ingredients.map(item =>
      `<li><span>${escape(item.name)}</span><strong>${escape(quantity(item, scale))}</strong></li>`).join('')}</ul>`;
  }

  function videoLanguage(code) {
    const labels = { cs: 'Česky', it: 'Italsky', en: 'Anglicky', de: 'Německy', es: 'Španělsky',
      'it-en': 'Italsky a anglicky', und: 'Původní jazyk' };
    return `<span class="video-language">${escape(labels[code] || labels.und)}</span>`;
  }

  function recipeVideoPlayer(recipe, video) {
    const isPeer = Boolean(video.peerPlayer);
    const author = video.author || 'GialloZafferano';
    let embed;
    if (isPeer) {
      if (location.protocol !== 'http:' || !['127.0.0.1', 'localhost', 'localhost.'].includes(location.hostname)) return '';
      // Peer.tv supplies a script embed. Use a separate loopback origin so it cannot access cookbook data.
      const player = new URL(video.peerPlayer, location.href);
      player.hostname = location.hostname === 'localhost.' ? 'localhost' : 'localhost.';
      embed = player.href;
    } else if (video.facebookVideoUrl) {
      if (!/^https:\/\/www\.facebook\.com\/[\w.-]+\/videos\/\d+\/$/.test(video.facebookVideoUrl)) return '';
      const options = new URLSearchParams({ href: video.facebookVideoUrl, show_text: '0', width: '560' });
      embed = `https://www.facebook.com/plugins/video.php?${options}`;
    } else {
      if (!/^[\w-]{11}$/.test(video.embedId)) return '';
      embed = `https://www.youtube-nocookie.com/embed/${video.embedId}?autoplay=1&rel=0`;
      if (Number.isInteger(video.startSeconds) && video.startSeconds > 0) embed += `&start=${video.startSeconds}`;
      if (Number.isInteger(video.endSeconds) && video.endSeconds > (video.startSeconds ?? 0)) embed += `&end=${video.endSeconds}`;
    }
    return `<details class="recipe-video" data-recipe-embed="${escape(embed)}"${isPeer ? ' data-recipe-peer' : ''}>
      <summary>${escape(video.label || 'Přehrát videopostup ' + author)} ${videoLanguage(video.language)}</summary>
      <div class="recipe-video-screen${isPeer ? ' recipe-video-screen--with-credit' : ''}" data-video-title="Videopostup ${escape(author)} – ${escape(recipe.it)}"></div>
      ${video.notes ? `<p class="muted">${escape(video.notes)}</p>` : ''}
    </details>`;
  }

  function recipeVideoPlayers(recipe) {
    const video = recipe.gialloZafferano?.video || recipe.regionalReference?.video;
    if (!video) return '';
    const parts = Array.isArray(video) ? video : [video];
    return parts.map(part => recipeVideoPlayer(recipe, part)).join('');
  }

  function localRecipeVideo(recipe) {
    const video = recipeVideos[recipe.id];
    if (!video) return '';
    return `<details class="recipe-video" data-local-recipe-video>
      <summary>Přehrát videorecept se Sofií ${videoLanguage('cs')}</summary>
      <div class="recipe-video-screen"><video controls playsinline preload="none" src="${escape(video.file)}" aria-label="Videorecept se Sofií – ${escape(recipe.it)}">
        <track kind="captions" src="${escape(video.captions)}" srclang="cs" label="Čeština">
      </video></div>
      <p><a href="${escape(video.page)}">Kapitoly, zdroje a licence videa</a></p>
    </details>`;
  }

  function recipeDetail(recipe) {
    const related = recipes.filter(other => other.id !== recipe.id && other.regions.some(id => recipe.regions.includes(id)));
    const suggested = related.length ? related.slice(0, 3) : recipes.filter(other => other.id !== recipe.id).slice(0, 2);
    const places = recipe.regions.flatMap(id => journeys[id] || []).filter(source => !isVideoPlatform(source.url));
    const ingredientTip = ingredientTips[recipe.id];
    const buyingOptions = purchaseOptions(recipe.ingredients, [...(ingredientTip?.links || []), ...(recipeProducts[recipe.id] || [])]);
    const reference = recipe.gialloZafferano;
    const regionalSource = recipe.regionalReference;
    const procedure = [
      reference?.url && { url: reference.url, title: reference.blog ? 'Postup na blogu GialloZafferano' : 'Postup na GialloZafferano' },
      regionalSource?.url && { url: regionalSource.url, title: regionalSource.title },
      ...recipe.sources
    ].filter(source => source?.url && !isVideoPlatform(source.url));
    const writtenSources = procedure.filter((source, index) => procedure.findIndex(item => item.url === source.url) === index);
    const writtenUrls = new Set(writtenSources.map(source => source.url));
    const photoSources = (recipe.methodPhotoLinks || []).filter(source => !writtenUrls.has(source.url));
    return `<a class="back" href="#recepty">Všechny recepty</a>
      <div class="recipe-heading"><div><p class="eyebrow">${recipe.regions.map(regionLink).join(' · ')} · ${escape(recipe.type)}</p>
        <h1 lang="it">${escape(recipe.it)}</h1><p class="subtitle">${escape(recipe.cs)}</p><p>${escape(recipe.intro)}</p>
        <ul class="timings"><li>Příprava <b>${duration(recipe.prep)}</b></li>${recipe.cook ? `<li>Vaření <b>${duration(recipe.cook)}</b></li>` : ''}
        ${recipe.rest ? `<li>Odležení <b>${duration(recipe.rest)}</b></li>` : ''}<li>Obtížnost <b>${escape(recipe.difficulty)}</b></li></ul>
        <div class="actions"><button class="button" type="button" data-action="cook" data-id="${recipe.id}">Vařit se Sofií</button>
          ${favoriteButton(recipe)}</div>
      </div>${recipePicture(recipe)}</div>
      ${recipe.guide ? `<section class="section"><h2>Sofia radí</h2>${guideCard(recipe.guide, 'recipe')}</section>` : ''}
      <div class="recipe-layout section" data-recipe="${recipe.id}">
        <section class="panel ingredient-panel"><h2>Suroviny</h2>
          <div class="portions"><label for="portions">Počet porcí</label><button class="secondary square" data-action="portion" data-delta="-1" aria-label="Ubrat porci">−</button>
          <input id="portions" type="number" inputmode="numeric" min="1" max="30" step="1" value="${portionCount(recipe)}">
          <button class="secondary square" data-action="portion" data-delta="1" aria-label="Přidat porci">+</button></div>
          <div id="ingredient-values">${ingredientList(recipe)}</div>
          <p class="muted">Výchozí dávka: ${recipe.portions} porce. Celé kusy a velikost nádoby přizpůsob podle potřeby.</p>
          ${ingredientTip || buyingOptions.length ? `<aside class="ingredient-tip" aria-labelledby="ingredient-tip-heading">
            <h3 id="ingredient-tip-heading">Tip k nákupu</h3>
            ${ingredientTip?.text ? `<p>${escape(ingredientTip.text)}</p>` : ''}
            ${purchaseLinks(buyingOptions)}
          </aside>` : ''}
          <button type="button" class="button" data-action="shop-add" data-id="${recipe.id}">Přidat do nákupního seznamu</button>
          <p id="shopping-feedback" role="status" hidden></p>
        </section>
        <section class="panel"><h2>Postup</h2>${localRecipeVideo(recipe)}${recipeVideoPlayers(recipe)}<ol class="steps">${recipe.steps.map(item =>
          `<li><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p>${stepPhotos(item)}</li>`).join('')}</ol></section>
      </div>
      <section class="section panel notes"><div><h2>Původ a tradice</h2><p>${escape(recipe.origin)}</p>
        <p class="muted">Podoba jídla se může lišit podle místa i domácnosti.</p></div>
        <div><h2>Tip a častá chyba</h2><p>${escape(recipe.tip)}</p></div>
        <div><h2>Možné náhrady</h2><p>${escape(recipe.substitute)}</p></div>
        <div><h2>Alergeny</h2><p>${escape(recipe.allergens)} U konkrétních výrobků zkontroluj složení a upozornění na možnou křížovou kontaminaci.</p></div>
      </section>
      <section class="section panel"><h2>Zdroje a inspirace</h2>${writtenSources.length ? links(writtenSources) : ''}
        ${photoSources.length ? `<details class="photo-sources"><summary>Další obrazové zdroje</summary>${links(photoSources)}</details>` : ''}
        ${recipe.imageCredit?.url && !recipe.imageCredit.author && !recipe.imageCredit.publisher ? links([{ title: recipe.imageCredit.label, url: recipe.imageCredit.url }]) : ''}
        ${places.length ? `<h3>Výlet k receptu</h3>${links(places)}` : `<p><a href="${cucina}">Italská kuchyně na cestovatel69.cz</a></p>`}
      </section>
      <section class="section"><h2>Další recepty</h2><div class="recipe-grid">${suggested.map(card).join('')}</div></section>
      <dialog id="cooking" aria-labelledby="cook-title"></dialog>`;
  }

  function storageDescription() {
    return storageAvailable
      ? 'Položky se ukládají v tomto prohlížeči. V jiném prohlížeči či zařízení se nemusí objevit.'
      : 'Úložiště prohlížeče je nedostupné. Položky jsou k dispozici po dobu otevření této stránky.';
  }

  function favorites() {
    const items = saved.favorites.map(id => recipeById.get(id));
    return pageHeader('Moje kuchařka', 'Oblíbené recepty', storageDescription())
      + (items.length ? `<div class="recipe-grid">${items.map(card).join('')}</div>`
        : '<div class="panel empty"><h2>Zatím je tu prázdno</h2><p>Ulož si recept pomocí volby Oblíbit.</p><a href="#recepty">Procházet recepty</a></div>');
  }

  function shopping() {
    return pageHeader('Moje kuchařka', 'Nákupní seznam', storageDescription())
      + (saved.shopping.length ? `<div class="panel shopping-panel"><p id="shopping-summary" role="status"></p>
        <ul class="shopping-list">${saved.shopping.map(item => `<li class="${item.checked ? 'checked' : ''}"><label>
          <input type="checkbox" data-shop-check="${escape(item.key)}" ${item.checked ? 'checked' : ''}>
          <span>${escape(item.name)}</span></label><strong>${escape(quantity(item))}</strong>
          <button type="button" class="text-button" data-action="shop-remove" data-key="${escape(item.key)}" aria-label="Odebrat: ${escape(item.name)}">Odebrat</button></li>`).join('')}</ul>
        <section class="section" aria-labelledby="shopping-purchase-heading">
          <h2 id="shopping-purchase-heading">Kde nakoupit</h2>
          ${purchaseLinks(purchaseOptions(saved.shopping))}
          <p>Registrovaní zákazníci ItalyShopu mohou sbírat body v jeho ${sourceLink('https://www.italyshop.cz/vernostni-program/', 'věrnostním programu Matteoliry')}.</p>
        </section>
      </div>` : '<div class="panel empty"><h2>Seznam je prázdný</h2><p>Otevři recept, nastav počet porcí a přidej jeho suroviny.</p><a href="#recepty">Vybrat recept</a></div>');
  }

  function updateShoppingSummary() {
    const target = document.querySelector('#shopping-summary');
    if (target) target.textContent = `Nakoupeno ${saved.shopping.filter(item => item.checked).length} z ${saved.shopping.length} položek`;
  }

  function addShopping(recipe) {
    const scale = portionCount(recipe) / recipe.portions;
    for (const item of recipe.ingredients.filter(item => item.shop !== false)) {
      const key = [item.name.toLowerCase().normalize(), item.unit, item.amount === null ? item.note ?? 'podle chuti' : 'quantity'].join('|');
      const existing = saved.shopping.find(row => row.key === key);
      if (existing) {
        if (item.amount !== null) existing.amount += item.amount * scale;
        existing.checked = false;
      } else {
        saved.shopping.push({ ...item, key, amount: item.amount === null ? null : item.amount * scale, checked: false });
      }
    }
    save();
    const feedback = document.querySelector('#shopping-feedback');
    feedback.hidden = false;
    feedback.innerHTML = `Suroviny pro ${portionCount(recipe)} porcí byly přidány. <a href="#nakup">Otevřít nákupní seznam</a>`;
  }

  function render() {
    const hash = location.hash.slice(1);
    if (hash === 'main') {
      main.focus();
      return;
    }
    const [page, id] = hash.split('/');
    if (cooking) closeCooking();
    if (photoPreview.open) photoPreview.close();
    let body;
    switch (page) {
      case '': case 'domu': case 'pruvodci': body = home(); break;
      case 'regiony': body = regionList(); break;
      case 'recepty': body = recipeList(); break;
      case 'rejstrik': body = recipeIndex(); break;
      case 'region': if (regionById.has(id)) body = regionDetail(regionById.get(id)); break;
      case 'recept': if (recipeById.has(id)) body = recipeDetail(recipeById.get(id)); break;
      case 'oblibene': body = favorites(); break;
      case 'nakup': body = shopping(); break;
    }
    for (const media of main.querySelectorAll('video, audio')) {
      if (!media.paused) media.pause();
    }
    main.innerHTML = body || pageHeader('Kuchařka', 'Stránka nebyla nalezena') + '<p><a href="#domu">Přejít na úvod kuchařky</a></p>';
    if (main.querySelector('#cooking-demo')) {
      completed.set(demoRecipe.id, completed.get(demoRecipe.id) || new Set());
      cooking = { recipe: demoRecipe, index: demoStep, showIngredients: false, inline: true };
      cookingBody();
    }
    addLocalCaptions();
    renderResults();
    renderIndexResults();
    updateShoppingSummary();
    updateNav();
    const heading = main.querySelector('h1');
    document.title = page === '' || page === 'domu' || page === 'pruvodci' || !body
      ? 'Itálie na talíři – cesta 20 regiony | Cestovatel69'
      : heading.textContent + ' | Itálie na talíři';
    for (const link of document.querySelectorAll('.site-header nav a')) {
      const active = link.hash === '#' + page || (page === 'region' && link.hash === '#regiony')
        || (page === 'recept' && link.hash === '#recepty');
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    renderedHash = hash;
  }

  function navigate() {
    if (location.hash === '#main') {
      main.focus();
      return;
    }
    const hash = location.hash.slice(1);
    if (renderedHash !== hash) {
      const onHome = main.querySelector('#cooking-demo') && ['', 'domu', 'pruvodci'].includes(hash);
      if (onHome) renderedHash = hash;
      else render();
    }
    const target = location.hash === '#pruvodci' ? document.querySelector('#guides') : main.querySelector('h1');
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      if (location.hash === '#pruvodci') target.scrollIntoView();
      else window.scrollTo(0, 0);
    }
  }

  function cookDialog() {
    return document.querySelector('#cooking');
  }

  function demoPhoto(item, index) {
    const scene = document.querySelector('#kitchen-scene');
    if (scene.dataset.step === String(index)) return;
    const photo = item.photos?.[0] || demoRecipe.imageCredit;
    const picture = photo?.file || demoRecipe.image;
    scene.dataset.step = index;
    scene.innerHTML = `<img src="./media/${escape(picture)}" alt="${escape(photo?.alt || demoRecipe.it)}" loading="lazy"><span class="scene-step">Krok ${index + 1} z ${demoRecipe.steps.length}</span>`;
    document.querySelector('#kitchen-credit').innerHTML = photo ? photoCredit(photo) : '';
  }

  function demoProgress(recipe, index, done) {
    return `<div class="cook-progress" role="group" aria-label="Kroky ukázky">${recipe.steps.map((step, position) =>
      `<button type="button" data-action="cook-jump" data-index="${position}" aria-label="Krok ${position + 1}, ${escape(step.title)}${done.has(position) ? ', hotovo' : ''}" ${position === index && !demoFinished ? 'aria-current="step"' : ''}>${done.has(position) ? '✓' : position + 1}</button>`).join('')}</div>`;
  }

  function demoPortions(recipe) {
    const count = portionCount(recipe);
    const scale = count / recipe.portions;
    return `<div class="demo-servings" role="group" aria-label="Počet porcí">
      <button type="button" class="secondary square" data-action="demo-serving" data-delta="-1" aria-label="Ubrat porci" ${count === 1 ? 'disabled' : ''}>−</button>
      <span><strong>${count}</strong> ${count < 5 ? 'porce' : 'porcí'}</span>
      <button type="button" class="secondary square" data-action="demo-serving" data-delta="1" aria-label="Přidat porci" ${count === 30 ? 'disabled' : ''}>+</button>
      <small>${recipe.ingredients.slice(0, 2).map(ingredient => `${escape(ingredient.name)} ${escape(quantity(ingredient, scale))}`).join(' · ')}</small></div>`;
  }

  function cookingBody(focus = '') {
    const { recipe, index, showIngredients, inline } = cooking;
    const item = recipe.steps[index];
    const done = completed.get(recipe.id);
    const surface = inline ? document.querySelector('#cooking-demo') : cookDialog();
    const previousMinutes = document.querySelector('#timer-minutes')?.value;
    const keepMinutes = ['cook-done', 'cook-ingredients', 'serving-up', 'serving-down'].includes(focus);
    const defaultMinutes = keepMinutes && previousMinutes !== undefined
      ? previousMinutes : item.minutes || 5;
    if (inline) demoPhoto(item, index);
    if (inline && demoFinished) {
      surface.innerHTML = `${demoProgress(recipe, index, done)}<h3 id="cook-title">Ukázka dokončena</h3>
        <p>Označeno jako hotové: ${done.size} z ${recipe.steps.length} kroků.</p>
        <div class="actions"><a class="button" href="#recept/${recipe.id}">Otevřít celý recept</a>
        <button type="button" class="secondary" data-action="demo-restart">Začít znovu</button></div>`;
    } else {
      const titleTag = inline ? 'h3' : 'h2';
      const last = index + 1 === recipe.steps.length;
      const nextAction = last ? (inline ? 'demo-finish' : 'cook-close') : 'cook-next';
      const nextText = last ? (inline ? 'Dokončit ukázku' : 'Zpět na recept') : 'Další krok';
      const photos = inline ? '' : stepPhotos(item);
      const progress = `<p class="eyebrow">Krok ${index + 1} z ${recipe.steps.length} · hotovo ${done.size}</p>`;
      surface.innerHTML = `<div class="cook-top">${inline ? progress : `<div class="cook-guide">
        <img src="./media/sofia.webp" alt="" width="48" height="48">
        <div><strong>${guides.sofia.name}</strong>${progress}</div></div>`}
      ${inline ? '' : '<button type="button" class="secondary" data-action="cook-close">Zavřít</button>'}</div>
      ${inline ? demoProgress(recipe, index, done) : ''}
      <${titleTag} id="cook-title">${escape(item.title)}</${titleTag}><p class="cook-step">${escape(item.text)}</p>
      ${photos}
      ${inline ? demoPortions(recipe) : ''}
      <div class="actions"><button type="button" class="secondary" data-action="cook-done" aria-pressed="${done.has(index)}">${done.has(index) ? 'Hotovo ✓' : 'Označit jako hotové'}</button>
      <button type="button" class="secondary" data-action="cook-ingredients" aria-expanded="${showIngredients}" aria-controls="cook-ingredient-values">${showIngredients ? 'Skrýt suroviny' : 'Zobrazit suroviny'}</button></div>
      <div id="cook-ingredient-values" ${showIngredients ? '' : 'hidden'}>${ingredientList(recipe)}</div>
      <div class="timer"><label for="timer-minutes">Minutka (min)</label>
        <input id="timer-minutes" type="number" required min="1" max="${timerLimitMinutes}" step="1" inputmode="numeric" value="${escape(defaultMinutes)}">
        <button type="button" class="secondary" data-action="timer-start">Spustit</button>
        <button type="button" class="text-button" data-action="timer-reset">Vynulovat</button>
        <span id="timer-display" role="timer"></span><span id="timer-end" class="sr-only" role="status"></span>
        <progress id="timer-progress" aria-label="Průběh minutky" hidden></progress>
      </div>
      <nav class="cook-nav" aria-label="Kroky receptu"><button type="button" class="secondary" data-action="cook-prev" ${index === 0 ? 'disabled' : ''}>Předchozí krok</button>
        <button type="button" class="button" data-action="${nextAction}">${nextText}</button></nav>`;
    }
    updateTimer();
    if (focus) {
      const selector = focus === 'heading' ? '#cook-title' :
        focus.startsWith('serving-') ? `[data-action="demo-serving"][data-delta="${focus === 'serving-up' ? '1' : '-1'}"]` : `[data-action="${focus}"]`;
      const target = surface.querySelector(selector);
      if (target) {
        if (focus === 'heading') target.tabIndex = -1;
        if (target.disabled) surface.querySelector('[data-action="demo-serving"]:not(:disabled)')?.focus();
        else target.focus();
      }
    }
  }

  function moveCookingStep(index) {
    cooking.index = index;
    if (cooking.inline) {
      demoStep = index;
      demoFinished = false;
    }
    cookingBody('heading');
  }

  function startCooking(recipe) {
    completed.set(recipe.id, completed.get(recipe.id) || new Set());
    cooking = { recipe, index: 0, showIngredients: false, opener: document.activeElement };
    cookingBody();
    cookDialog().addEventListener('close', closeCooking, { once: true });
    cookDialog().showModal();
    const title = document.querySelector('#cook-title');
    title.tabIndex = -1;
    title.focus();
  }

  function closeCooking() {
    if (!cooking) return;
    const opener = cooking.opener;
    cooking = null;
    resetTimer();
    if (cookDialog()?.open) cookDialog().close();
    opener?.focus();
  }

  function updateTimer() {
    if (timer.end) {
      timer.remaining = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
      if (!timer.remaining) {
        clearInterval(timer.interval);
        timer.end = 0;
        timer.finished = true;
        const status = document.querySelector('#timer-end');
        if (status) status.textContent = 'Minutka doběhla.';
      }
    }
    const display = document.querySelector('#timer-display');
    if (display) {
      const minutes = Math.floor(timer.remaining / 60);
      const seconds = String(timer.remaining % 60).padStart(2, '0');
      const clock = minutes < 60 ? `${minutes}:${seconds}`
        : `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${seconds}`;
      display.textContent = timer.finished ? 'Minutka doběhla' : clock;
    }
    const progress = document.querySelector('#timer-progress');
    if (progress) {
      progress.hidden = !timer.total;
      progress.max = timer.total || 1;
      progress.value = timer.total - timer.remaining;
    }
  }

  function resetTimer() {
    clearInterval(timer.interval);
    timer = { end: 0, total: 0, remaining: 0, interval: 0, finished: false };
    updateTimer();
  }

  function startTimer() {
    const input = document.querySelector('#timer-minutes');
    if (!input.reportValidity()) {
      input.focus();
      return;
    }
    clearInterval(timer.interval);
    timer.total = input.valueAsNumber * 60;
    timer.end = Date.now() + timer.total * 1000;
    timer.finished = false;
    timer.interval = setInterval(updateTimer, 250);
    updateTimer();
  }

  function updatePortions(input, value) {
    const recipe = recipeById.get(input.closest('[data-recipe]').dataset.recipe);
    const updated = Number.isFinite(value) ? Math.min(30, Math.max(1, Math.round(value))) : portionCount(recipe);
    input.value = updated;
    servings.set(recipe.id, updated);
    document.querySelector('#ingredient-values').innerHTML = ingredientList(recipe);
    document.querySelector('#shopping-feedback').hidden = true;
  }

  function toggleFavorite(id, button) {
    if (saved.favorites.includes(id)) {
      saved.favorites = saved.favorites.filter(item => item !== id);
      announce('Recept odebrán z oblíbených.');
    } else {
      saved.favorites.push(id);
      announce('Recept uložen mezi oblíbené.');
    }
    save();
    if (location.hash === '#oblibene') {
      const alternative = button.closest('.recipe-card').nextElementSibling || button.closest('.recipe-card').previousElementSibling;
      const nextId = alternative?.querySelector('[data-action="favorite"]').dataset.id;
      render();
      (nextId ? main.querySelector(`[data-action="favorite"][data-id="${nextId}"]`) : main.querySelector('.empty a'))?.focus();
    } else {
      for (const existing of main.querySelectorAll(`[data-action="favorite"][data-id="${id}"]`)) {
        const focused = existing === document.activeElement;
        existing.outerHTML = favoriteButton(recipeById.get(id));
        if (focused) main.querySelector(`[data-action="favorite"][data-id="${id}"]`)?.focus();
      }
    }
  }

  main.addEventListener('toggle', event => {
    const player = event.target;
    if (player.matches('details[data-local-recipe-video]') && !player.open) player.querySelector('video').pause();
    if (!player.matches('details[data-recipe-embed]')) return;
    const screen = player.querySelector('.recipe-video-screen');
    if (!player.open) {
      screen.replaceChildren();
      return;
    }
    if (screen.firstElementChild) return;
    const frame = document.createElement('iframe');
    frame.title = screen.dataset.videoTitle;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    if (player.hasAttribute('data-recipe-peer')) frame.sandbox = 'allow-scripts allow-same-origin allow-presentation allow-popups';
    frame.src = player.dataset.recipeEmbed;
    screen.append(frame);
  }, true);

  main.addEventListener('click', event => {
    const region = event.target.closest('[data-map-pick]');
    if (region && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      pickRegion(region.dataset.mapRegion);
      return;
    }
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const { action, id, key, delta } = button.dataset;
    switch (action) {
      case 'photo-open': {
        const image = button.querySelector('img');
        const previewImage = photoPreview.querySelector('img');
        previewImage.src = image.currentSrc || image.src;
        previewImage.alt = image.alt;
        photoPreview.querySelector('#photo-preview-title').textContent = image.alt;
        photoPreview.showModal();
        break;
      }
      case 'favorite': toggleFavorite(id, button); break;
      case 'index-letter':
        indexFilters.letter = button.dataset.letter;
        renderIndexResults();
        main.querySelector('#index-letters [aria-pressed="true"]')?.focus();
        break;
      case 'more-recipes': {
        const next = visibleRecipeCount;
        visibleRecipeCount += recipePageSize;
        renderResults();
        main.querySelectorAll('#results .card-image-link')[next]?.focus();
        break;
      }
      case 'open-kitchen': {
        const title = main.querySelector('#kitchen-heading');
        title.focus({ preventScroll: true });
        title.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        break;
      }
      case 'region-list': {
        const list = main.querySelector('.region-list');
        list.focus({ preventScroll: true });
        list.scrollIntoView({ block: 'start' });
        break;
      }
      case 'guide': {
        const element = button.closest('[data-guide]');
        element.querySelector('video, audio')?.pause();
        saved.hiddenGuides = saved.hiddenGuides.includes(id)
          ? saved.hiddenGuides.filter(guide => guide !== id) : [...saved.hiddenGuides, id];
        save();
        element.outerHTML = guideCard(id, element.dataset.context);
        addLocalCaptions();
        main.querySelector(`[data-guide="${id}"] [data-action="guide"]`)?.focus();
        break;
      }
      case 'guide-play': {
        const card = button.closest('.guide-video');
        const video = card.querySelector('video');
        const status = card.querySelector('[data-media-status]');
        status.hidden = true;
        if (!video.paused) video.pause();
        else video.play().catch(() => {
          status.hidden = false;
          status.textContent = 'Video se nepodařilo spustit. Zkus přehrávač přímo u portrétu.';
        });
        break;
      }
      case 'demo-serving': {
        const count = Math.min(30, Math.max(1, portionCount(demoRecipe) + Number(delta)));
        servings.set(demoRecipe.id, count);
        cookingBody(Number(delta) > 0 ? 'serving-up' : 'serving-down');
        announce(`Počet porcí ${count}.`);
        break;
      }
      case 'portion': {
        const input = document.querySelector('#portions');
        updatePortions(input, input.valueAsNumber + Number(delta));
        break;
      }
      case 'shop-add': addShopping(recipeById.get(id)); break;
      case 'shop-remove': {
        const row = button.closest('li');
        const adjacent = row.nextElementSibling || row.previousElementSibling;
        saved.shopping = saved.shopping.filter(item => item.key !== key);
        save();
        row.remove();
        if (!saved.shopping.length) render();
        updateShoppingSummary();
        (adjacent?.querySelector('button') || main.querySelector('.empty a'))?.focus();
        announce('Položka odebrána.');
        break;
      }
      case 'cook': startCooking(recipeById.get(id)); break;
      case 'cook-close': closeCooking(); break;
      case 'cook-next': moveCookingStep(cooking.index + 1); break;
      case 'cook-prev': moveCookingStep(cooking.index - 1); break;
      case 'cook-jump': moveCookingStep(Number(button.dataset.index)); break;
      case 'demo-finish': demoFinished = true; resetTimer(); cookingBody('heading'); break;
      case 'demo-restart': completed.get(demoRecipe.id).clear(); moveCookingStep(0); break;
      case 'cook-done': {
        const done = completed.get(cooking.recipe.id);
        if (done.has(cooking.index)) done.delete(cooking.index);
        else done.add(cooking.index);
        cookingBody('cook-done');
        break;
      }
      case 'cook-ingredients': cooking.showIngredients = !cooking.showIngredients; cookingBody('cook-ingredients'); break;
      case 'timer-start': startTimer(); break;
      case 'timer-reset': resetTimer(); break;
    }
  });

  function updateGuidePlayback(event) {
    const video = event.target;
    const card = video.closest?.('.guide-video');
    if (!card || video.tagName !== 'VIDEO') return;
    const playing = event.type === 'play';
    if (playing) {
      for (const other of main.querySelectorAll('.guide-video video')) {
        if (other !== video && !other.paused) other.pause();
      }
    }
    card.classList.toggle('is-playing', playing);
    const button = card.querySelector('[data-action="guide-play"]');
    const name = guides[card.dataset.guide].name;
    const action = playing ? 'Pozastavit video' : 'Přehrát video';
    button.setAttribute('aria-label', `${action} · ${name}`);
    button.innerHTML = `<span aria-hidden="true">${playing ? 'Ⅱ' : '▶'}</span> ${action}`;
  }

  for (const event of ['play', 'pause', 'ended']) main.addEventListener(event, updateGuidePlayback, true);

  main.addEventListener('input', event => {
    if (event.target.closest('#index-filters')) {
      indexFilters[event.target.name] = event.target.value;
      indexFilters.letter = '';
      renderIndexResults();
      return;
    }
    if (!event.target.closest('#filters')) return;
    filters[event.target.name] = event.target.value;
    visibleRecipeCount = recipePageSize;
    renderResults();
  });

  main.addEventListener('change', event => {
    const input = event.target;
    if (input.id === 'portions') updatePortions(input, input.valueAsNumber);
    if (input.hasAttribute('data-shop-check')) {
      const item = saved.shopping.find(row => row.key === input.dataset.shopCheck);
      item.checked = input.checked;
      input.closest('li').classList.toggle('checked', item.checked);
      save();
      updateShoppingSummary();
    }
  });

  main.addEventListener('submit', event => {
    if (['filters', 'index-filters'].includes(event.target.id)) event.preventDefault();
  });
  main.addEventListener('reset', event => {
    if (event.target.id !== 'filters') return;
    event.preventDefault();
    for (const field of Object.keys(filters)) {
      filters[field] = '';
      event.target.elements[field].value = '';
    }
    visibleRecipeCount = recipePageSize;
    renderResults();
    event.target.elements.query.focus();
  });

  function highlightRegion(event) {
    const link = event.target.closest('[data-map-region]');
    const label = document.querySelector('#map-selected');
    if (!link || !label) return;
    const id = link.dataset.mapRegion;
    const leaving = event.type === 'pointerout' || event.type === 'focusout';
    if (leaving && link.contains(event.relatedTarget)) return;
    const hoveredOrFocused = leaving ? main.querySelector('[data-map-region]:focus, [data-map-region]:hover') : link;
    const active = hoveredOrFocused?.dataset.mapRegion;
    label.textContent = regionById.get(active || selectedRegion).cs;
    for (const target of main.querySelectorAll('[data-map-region]')) {
      target.classList.toggle('map-active', Boolean(active) && target.dataset.mapRegion === active);
    }
  }

  for (const event of ['pointerover', 'pointerout', 'focusin', 'focusout']) main.addEventListener(event, highlightRegion);
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  });
  window.addEventListener('hashchange', navigate);
  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    saved = readStorage();
    if (['#oblibene', '#nakup'].includes(location.hash)) render();
    else {
      updateNav();
      for (const button of main.querySelectorAll('[data-action="favorite"]')) {
        button.outerHTML = favoriteButton(recipeById.get(button.dataset.id));
      }
    }
  });
  if (location.hash === '#main') {
    history.replaceState(null, '', '#domu');
    render();
    main.focus();
  } else {
    render();
    if (location.hash === '#pruvodci') navigate();
  }
})();
