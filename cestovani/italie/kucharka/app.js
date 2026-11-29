(() => {
  'use strict';

  const { regions, recipes, journeys, guides, cucina, language } = window.cookbook;
  const main = document.querySelector('main');
  const regionById = new Map(regions.map(region => [region.id, region]));
  const recipeById = new Map(recipes.map(recipe => [recipe.id, recipe]));
  const storageKey = 'cestovatel69.kucharka.v1';
  const number = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 3 });
  const filters = { query: '', region: '', type: '', time: '', difficulty: '' };
  const servings = new Map();
  const completed = new Map();
  const symbols = {
    tomato: '🍅', basil: '🌿', aubergine: '🍆', default: '🍽'
  };
  const mapTones = ['sand', 'pink', 'olive', 'peach', 'gold'];
  let storageAvailable = true;
  let saved = readStorage();
  let cooking = null;
  let timer = { end: 0, remaining: 0, interval: 0, finished: false };
  let renderedHash = '';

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
      `<li><a href="${escape(item.url)}">${escape(item.title)}</a></li>`).join('')}</ul>`;
  }

  function regionLink(id) {
    return `<a href="#region/${id}">${escape(regionById.get(id).cs)}</a>`;
  }

  function pageHeader(kicker, title, description = '') {
    return `<header class="page-heading"><p class="eyebrow">${escape(kicker)}</p>
      <h1>${escape(title)}</h1>${description ? `<p>${escape(description)}</p>` : ''}</header>`;
  }

  function favoriteButton(recipe) {
    const active = saved.favorites.includes(recipe.id);
    return `<button type="button" class="secondary favorite" data-action="favorite" data-id="${recipe.id}" aria-pressed="${active}" aria-label="${active ? 'Odebrat z oblíbených' : 'Uložit do oblíbených'}: ${escape(recipe.it)}"><span aria-hidden="true">${active ? '♥' : '♡'}</span> ${active ? 'Uloženo' : 'Oblíbit'}</button>`;
  }

  function recipeVisual(recipe) {
    if (recipe.image) {
      return `<div class="visual"><img src="./media/${escape(recipe.image)}" alt="${escape(recipe.imageCredit?.alt || '')}" loading="lazy"><span class="visual-label">${escape(recipe.imageCredit?.label || 'Ilustrační snímek · AI')}</span></div>`;
    }
    return `<div class="visual placeholder ${escape(recipe.tone || 'default')}"><span aria-hidden="true">${symbols[recipe.tone] || symbols.default}</span><span class="visual-label">Zástupný obrázek</span></div>`;
  }

  function card(recipe) {
    return `<article class="recipe-card">
      <a class="card-image-link" href="#recept/${recipe.id}" aria-label="${escape(recipe.it)}">${recipeVisual(recipe)}</a>
      <div class="card-content"><p class="eyebrow">${recipe.regions.map(regionLink).join(' · ')}</p>
        <h3><a href="#recept/${recipe.id}"><span lang="it">${escape(recipe.it)}</span></a></h3>
        <p>${escape(recipe.cs)}</p><div class="card-bottom"><span>${recipe.prep + recipe.cook + recipe.rest} min · ${escape(recipe.difficulty)}</span>${favoriteButton(recipe)}</div>
      </div></article>`;
  }

  function guideCard(id, context) {
    const guide = guides[id];
    if (saved.hiddenGuides.includes(id)) {
      return `<div data-guide="${id}" data-context="${context}"><button type="button" class="secondary" data-action="guide" data-id="${id}">Zobrazit průvodce · ${guide.name}</button></div>`;
    }
    const media = guide.media[language]?.[context];
    const mediaMarkup = media?.video && media?.captions
      ? `<video class="guide-media" controls preload="none" src="${escape(media.video)}"><track kind="captions" src="${escape(media.captions)}" srclang="${language}" label="Čeština" default></video>`
      : media?.audio ? `<audio class="guide-media" controls preload="none" src="${escape(media.audio)}"></audio>` : '';
    return `<article class="guide-card" data-guide="${id}" data-context="${context}">
      <div class="portrait ${id}" role="img" aria-label="${escape(guide.look)}"></div>
      <div class="guide-copy"><p class="eyebrow">Fiktivní digitální průvodce · portrét AI</p><h3>${guide.name} <small>${guide.role}</small></h3>
        <p>${escape(guide[context])}</p>
        ${mediaMarkup || '<p class="muted media-status">Textová ukázka</p>'}
        <button type="button" class="text-button" data-action="guide" data-id="${id}">Skrýt průvodce · ${guide.name}</button>
      </div></article>`;
  }

  function home() {
    const featured = recipeById.get('panzanella');
    return `<section class="hero">
      <div class="hero-copy"><p class="eyebrow">Interaktivní italská kuchařka</p>
        <h1>Itálie na talíři<span>Cesta 20 regiony</span></h1>
        <p>Vydej se od toskánských chlebových jídel po těstoviny z Katánie. Najdi recept, přepočítej porce a vař krok za krokem.</p>
        <div class="actions"><a class="button" href="#recepty">Procházet recepty</a><a class="button secondary" href="#regiony">Objevit regiony</a></div>
      </div>
      <a class="hero-picture" href="#recept/${featured.id}">
        <img src="./media/panzanella.webp" alt="Mísa panzanelly s kousky chleba, rajčaty, okurkou a bazalkou" fetchpriority="high">
        <div class="hero-caption"><span><strong>Panzanella</strong><small>Toskánsko</small></span><span>Ilustrační snímek · AI</span></div>
      </a>
    </section>
    <section class="section" aria-labelledby="featured"><div class="section-heading"><h2 id="featured">První recepty</h2><a href="#recepty">Všechny recepty</a></div>
      <div class="recipe-grid">${recipes.map(card).join('')}</div>
    </section>
    <section class="section" aria-labelledby="guides"><div class="section-heading"><h2 id="guides">Sofia a Marco</h2></div>
      <div class="guide-grid">${guideCard('sofia', 'intro')}${guideCard('marco', 'intro')}</div>
    </section>`;
  }

  function regionMap() {
    const map = window.italyMap;
    if (!map) return '';
    const paths = regions.map(region => {
      const shape = map.paths[region.code];
      const tone = mapTones[region.code % mapTones.length];
      return `<a href="#region/${region.id}" aria-label="${escape(region.cs)}" data-map-region="${region.id}">
        <path d="${shape.path}" class="map-region ${tone}" fill-rule="evenodd"><title>${escape(region.cs)}</title></path>
        <circle class="map-pin" cx="${shape.x}" cy="${shape.y}" r="3.5"/>
      </a>`;
    }).join('');
    return `<figure class="map-panel"><div class="map-header"><span>Mapa Itálie</span><strong id="map-selected">Vyber region</strong></div>
      <svg class="map" viewBox="${map.viewBox}" role="group" aria-label="Interaktivní mapa 20 italských regionů">${paths}</svg>
      <figcaption>Hranice: <a href="https://github.com/guglielmo/geojson-italy">ISTAT přes geojson-italy</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.cs">CC BY 4.0</a>. Zjednodušené obrysy.</figcaption></figure>`;
  }

  function regionList() {
    const rows = regions.map(region => {
      const count = recipes.filter(recipe => recipe.regions.includes(region.id)).length;
      return `<li><a href="#region/${region.id}" data-map-region="${region.id}">
        <span><strong>${escape(region.cs)}</strong><small lang="it">${escape(region.it)}</small></span>
        <span class="region-count">${count ? count === 1 ? '1 recept' : `${count} recepty` : 'Bez receptu'}</span>
      </a></li>`;
    }).join('');
    return pageHeader('Cesta 20 regiony', 'Regiony Itálie', 'Vyber region na mapě nebo v seznamu a podívej se, co se tam vaří.')
      + (window.italyMap ? '<button type="button" class="text-button map-skip" data-action="region-list">Přejít na seznam regionů</button>' : '')
      + `<div class="atlas">${regionMap()}<ul class="region-list" tabindex="-1" aria-label="Seznam regionů">${rows}</ul></div>`;
  }

  function regionDetail(region) {
    const localRecipes = recipes.filter(recipe => recipe.regions.includes(region.id));
    const shape = window.italyMap?.paths[region.code];
    const area = shape ? `<svg viewBox="${shape.box}" role="img" aria-label="Obrys regionu ${escape(region.cs)}"><path d="${shape.path}" fill-rule="evenodd"/></svg>` : '<span aria-hidden="true">🍽</span>';
    const related = journeys[region.id];
    return `<a class="back" href="#regiony">Všechny regiony</a>
      <div class="region-intro">
        ${pageHeader(region.it, region.cs, region.intro)}
        <figure class="region-art">${area}<figcaption>${shape ? 'Obrys z dat ISTAT · CC BY 4.0' : 'Zástupný obrázek regionu'}</figcaption></figure>
      </div>
      <dl class="facts panel"><div><dt>Typické suroviny</dt><dd>${escape(region.ingredients)}</dd></div>
        <div><dt>Co ochutnat</dt><dd>${escape(region.dishes)}</dd></div></dl>
      ${region.id === 'toskansko' ? `<section class="section"><h2>Toskánsko s Marcem</h2>${guideCard('marco', 'region')}</section>` : ''}
      <section class="section"><h2>Recepty z regionu</h2>${localRecipes.length
        ? `<div class="recipe-grid">${localRecipes.map(card).join('')}</div>`
        : '<div class="panel empty"><p>Pro tento region zatím nemáme recept se surovinami a postupem.</p><a href="#recepty">Prohlédnout dostupné recepty</a></div>'}</section>
      ${related ? `<section class="section panel"><h2>Na cestách s Luďkem</h2>${links(related)}</section>` : ''}
      <section class="section panel"><h2>Zdroje</h2>${links([{ title: 'Regionální kuchyně a tradice', url: region.url },
        ...(shape ? [{ title: 'Geografická data ISTAT, úprava obrysu · CC BY 4.0', url: 'https://github.com/guglielmo/geojson-italy' }] : [])])}</section>`;
  }

  function selectFilter(name, label, options) {
    return `<label>${label}<select name="${name}"><option value="">Vše</option>${options.map(([value, text]) =>
      `<option value="${escape(value)}" ${value === filters[name] ? 'selected' : ''}>${escape(text)}</option>`).join('')}</select></label>`;
  }

  function recipeList() {
    return pageHeader('Kuchařka', 'Všechny recepty', 'Hledej česky, italsky nebo podle surovin.')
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
    target.innerHTML = `<p class="result-count" role="status">Počet receptů: ${matches.length}</p>`
      + (matches.length ? `<div class="recipe-grid">${matches.map(card).join('')}</div>`
        : '<div class="panel empty"><h2>Žádný recept neodpovídá</h2><p>Zkus jiné slovo nebo uprav filtry.</p></div>');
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

  function recipeDetail(recipe) {
    const related = recipes.filter(other => other.id !== recipe.id && other.regions.some(id => recipe.regions.includes(id)));
    const suggested = related.length ? related : recipes.filter(other => other.id !== recipe.id).slice(0, 2);
    const places = recipe.regions.flatMap(id => journeys[id] || []);
    return `<a class="back" href="#recepty">Všechny recepty</a>
      <div class="recipe-heading"><div><p class="eyebrow">${recipe.regions.map(regionLink).join(' · ')} · ${escape(recipe.type)}</p>
        <h1 lang="it">${escape(recipe.it)}</h1><p class="subtitle">${escape(recipe.cs)}</p><p>${escape(recipe.intro)}</p>
        <ul class="timings"><li>Příprava <b>${recipe.prep} min</b></li>${recipe.cook ? `<li>Vaření <b>${recipe.cook} min</b></li>` : ''}
        ${recipe.rest ? `<li>Odležení <b>${recipe.rest} min</b></li>` : ''}<li>Obtížnost <b>${escape(recipe.difficulty)}</b></li></ul>
        <div class="actions"><button class="button" type="button" data-action="cook" data-id="${recipe.id}">Spustit režim vaření</button>${favoriteButton(recipe)}</div>
      </div>${recipeVisual(recipe)}</div>
      ${recipe.guide ? `<section class="section"><h2>Sofia radí</h2>${guideCard(recipe.guide, 'recipe')}</section>` : ''}
      <div class="recipe-layout section" data-recipe="${recipe.id}">
        <section class="panel ingredient-panel"><h2>Suroviny</h2>
          <div class="portions"><label for="portions">Počet porcí</label><button class="secondary square" data-action="portion" data-delta="-1" aria-label="Ubrat porci">−</button>
          <input id="portions" type="number" inputmode="numeric" min="1" max="30" step="1" value="${portionCount(recipe)}">
          <button class="secondary square" data-action="portion" data-delta="1" aria-label="Přidat porci">+</button></div>
          <div id="ingredient-values">${ingredientList(recipe)}</div>
          <p class="muted">Výchozí dávka: ${recipe.portions} porce. Celé kusy a velikost nádoby přizpůsob podle potřeby.</p>
          <button type="button" class="button" data-action="shop-add" data-id="${recipe.id}">Přidat do nákupního seznamu</button>
          <p id="shopping-feedback" role="status" hidden></p>
        </section>
        <section class="panel"><h2>Postup</h2><ol class="steps">${recipe.steps.map(item =>
          `<li><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p></li>`).join('')}</ol></section>
      </div>
      <section class="section panel notes"><div><h2>Původ a tradice</h2><p>${escape(recipe.origin)}</p></div>
        <div><h2>Tip a častá chyba</h2><p>${escape(recipe.tip)}</p></div>
        <div><h2>Možné náhrady</h2><p>${escape(recipe.substitute)}</p></div>
        <div><h2>Alergeny</h2><p>${escape(recipe.allergens)} U konkrétních výrobků zkontroluj složení a upozornění na možnou křížovou kontaminaci.</p></div>
      </section>
      <section class="section panel"><h2>Zdroje a inspirace</h2>${links(recipe.sources)}
        ${recipe.imageCredit?.url ? links([{ title: recipe.imageCredit.label, url: recipe.imageCredit.url }]) : ''}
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
    let body;
    switch (page) {
      case '': case 'domu': case 'pruvodci': body = home(); break;
      case 'regiony': body = regionList(); break;
      case 'recepty': body = recipeList(); break;
      case 'region': if (regionById.has(id)) body = regionDetail(regionById.get(id)); break;
      case 'recept': if (recipeById.has(id)) body = recipeDetail(recipeById.get(id)); break;
      case 'oblibene': body = favorites(); break;
      case 'nakup': body = shopping(); break;
    }
    main.innerHTML = body || pageHeader('Kuchařka', 'Stránka nebyla nalezena') + '<p><a href="#domu">Přejít na úvod kuchařky</a></p>';
    renderResults();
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
    if (renderedHash !== location.hash.slice(1)) render();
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

  function cookingBody(focus = '') {
    const { recipe, index, showIngredients } = cooking;
    const item = recipe.steps[index];
    const done = completed.get(recipe.id);
    const previousMinutes = document.querySelector('#timer-minutes')?.value;
    const defaultMinutes = (focus === 'cook-done' || focus === 'cook-ingredients') && previousMinutes !== undefined
      ? previousMinutes : item.minutes || 5;
    cookDialog().innerHTML = `<div class="cook-top"><p class="eyebrow">Krok ${index + 1} z ${recipe.steps.length} · hotovo ${done.size}</p>
      <button type="button" class="secondary" data-action="cook-close">Zavřít</button></div>
      <h2 id="cook-title">${escape(item.title)}</h2><p class="cook-step">${escape(item.text)}</p>
      <div class="actions"><button type="button" class="secondary" data-action="cook-done" aria-pressed="${done.has(index)}">${done.has(index) ? 'Hotovo ✓' : 'Označit jako hotové'}</button>
      <button type="button" class="secondary" data-action="cook-ingredients" aria-expanded="${showIngredients}" aria-controls="cook-ingredient-values">${showIngredients ? 'Skrýt suroviny' : 'Zobrazit suroviny'}</button></div>
      <div id="cook-ingredient-values" ${showIngredients ? '' : 'hidden'}>${ingredientList(recipe)}</div>
      <div class="timer"><label for="timer-minutes">Minutka (min)</label>
        <input id="timer-minutes" type="number" required min="1" max="180" step="1" inputmode="numeric" value="${escape(defaultMinutes)}">
        <button type="button" class="secondary" data-action="timer-start">Spustit</button>
        <button type="button" class="text-button" data-action="timer-reset">Vynulovat</button>
        <span id="timer-display" role="timer"></span><span id="timer-end" class="sr-only" role="status"></span>
      </div>
      <nav class="cook-nav" aria-label="Kroky receptu"><button type="button" class="secondary" data-action="cook-prev" ${index === 0 ? 'disabled' : ''}>Předchozí krok</button>
        <button type="button" class="button" data-action="${index + 1 === recipe.steps.length ? 'cook-close' : 'cook-next'}">${index + 1 === recipe.steps.length ? 'Zpět na recept' : 'Další krok'}</button></nav>`;
    updateTimer();
    if (focus) {
      const target = focus === 'heading' ? document.querySelector('#cook-title') : cookDialog().querySelector(`[data-action="${focus}"]`);
      target.tabIndex = 0;
      target.focus();
    }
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
    if (display) display.textContent = timer.finished ? 'Minutka doběhla'
      : `${Math.floor(timer.remaining / 60)}:${String(timer.remaining % 60).padStart(2, '0')}`;
  }

  function resetTimer() {
    clearInterval(timer.interval);
    timer = { end: 0, remaining: 0, interval: 0, finished: false };
    updateTimer();
  }

  function startTimer() {
    const input = document.querySelector('#timer-minutes');
    if (!input.reportValidity()) {
      input.focus();
      return;
    }
    clearInterval(timer.interval);
    timer.end = Date.now() + input.valueAsNumber * 60000;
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

  main.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const { action, id, key, delta } = button.dataset;
    switch (action) {
      case 'favorite': toggleFavorite(id, button); break;
      case 'region-list': {
        const list = main.querySelector('.region-list');
        list.focus({ preventScroll: true });
        list.scrollIntoView({ block: 'start' });
        break;
      }
      case 'guide': {
        const element = button.closest('[data-guide]');
        saved.hiddenGuides = saved.hiddenGuides.includes(id)
          ? saved.hiddenGuides.filter(guide => guide !== id) : [...saved.hiddenGuides, id];
        save();
        element.outerHTML = guideCard(id, element.dataset.context);
        main.querySelector(`[data-guide="${id}"] button`)?.focus();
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
      case 'cook-next': cooking.index++; cookingBody('heading'); break;
      case 'cook-prev': cooking.index--; cookingBody('heading'); break;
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

  main.addEventListener('input', event => {
    if (!event.target.closest('#filters')) return;
    filters[event.target.name] = event.target.value;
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

  main.addEventListener('submit', event => { if (event.target.id === 'filters') event.preventDefault(); });
  main.addEventListener('reset', event => {
    if (event.target.id !== 'filters') return;
    event.preventDefault();
    for (const field of Object.keys(filters)) {
      filters[field] = '';
      event.target.elements[field].value = '';
    }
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
    label.textContent = active ? regionById.get(active).cs : 'Vyber region';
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
