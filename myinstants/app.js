(() => {
  'use strict';
  const root = document.currentScript?.__myinstantsRoot || document.currentScript?.getRootNode?.() || document;
  const byId = id => root.getElementById ? root.getElementById(id) : root.querySelector('#' + id);
  const API = 'https://myinstants-api.page.gd';
  const FALLBACK_API = 'https://myinstants.thakur.dev/api';
  const MY = 'https://www.myinstants.com';
  const grid = byId('sound-grid');
  const searchForm = byId('local-search-form');
  const searchInput = searchForm.querySelector('input[name="name"]');
  const statusEl = byId('load-status');
  const countEl = byId('sound-count');
  const pageLabel = byId('page-label');
  const prevBtn = byId('prev-page');
  const nextBtn = byId('next-page');
  const noResults = byId('no-results');
  const toast = byId('toast');
  const currentPlayer = byId('current-player');
  const favoritesKey = 'myinstants_live_favorites_v1';
  let favorites = new Map();
  try { favorites = new Map(JSON.parse(localStorage.getItem(favoritesKey) || '[]')); } catch {}
  let state = {mode:'trending', query:'', page:1, totalPages:50, hasNext:true, items:[], provider:'primary', filteredCount:0};
  let audio = null, playingButton = null, requestToken = 0, toastTimer = null;

  function say(message, error=false) {
    statusEl.textContent = message;
    statusEl.classList.toggle('error', !!error);
  }
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  const profanityFilterKey = 'myinstants_profanity_filter_v1';
  const PROFANITY_TERMS = [
    'fuck','fucks','fucked','fucker','fuckers','fucking','fuckin','motherfucker','motherfuckers',
    'shit','shits','shitty','shitting','bullshit','bullshitting','horseshit',
    'bitch','bitches','bitchy','bitching','sonofabitch',
    'ass','asshole','assholes','dumbass','dumbasses','jackass','jackasses','badass',
    'bastard','bastards','cunt','cunts','dick','dicks','dickhead','dickheads',
    'cock','cocks','cocksucker','pussy','pussies','whore','whores','slut','sluts',
    'nigger','niggers','nigga','niggas','faggot','faggots','fag','fags',
    'twat','wanker','wankers','prick','pricks','piss','pissed','pissing',
    'damn','goddamn','hell','crap'
  ];
  let profanityFilterEnabled = true;
  try {
    const savedFilter = localStorage.getItem(profanityFilterKey);
    if (savedFilter !== null) profanityFilterEnabled = savedFilter === 'true';
  } catch {}
  function containsProfanity(value) {
    const text = String(value ?? '')
      .normalize('NFKD')
      .replace(/[\\u0300-\\u036f]/g, '')
      .toLowerCase()
      .replace(/[013457@$]/g, c => ({'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','  function safeSoundURL(raw) {
    try {
      const u = new URL(String(raw || ''), MY);
      if (u.protocol !== 'https:' || !/(^|\.)myinstants\.com$/i.test(u.hostname) || !/\.mp3$/i.test(u.pathname)) return '';
      return u.href;
    } catch { return ''; }
  }
  function detailURL(item) {
    const raw = String(item.url || item.page_url || item.pageUrl || '');
    if (raw.startsWith(MY + '/en/instant/')) return raw;
    const slug = String(item.slug || item.id || '').replace(/^\/+|\/+$/g,'');
    return slug ? `${MY}/en/instant/${encodeURIComponent(slug)}/` : MY;
  }
  function normalize(item, index) {
    const mp3 = safeSoundURL(item.mp3 || item.sound || item.audio || (String(item.url || '').match(/\\.mp3(?:\\?|$)/i) ? item.url : ''));
    const name = String(item.title || item.name || item.label || 'Untitled sound');
    const id = String(item.id || item.slug || item.sound_id || mp3 || `${name}-${index}`);
    const moderationText = [item.title,item.name,item.label,item.slug,item.id,item.category,item.description,item.tags,item.url,item.page_url,item.pageUrl]
      .map(value => Array.isArray(value) ? value.join(' ') : (value && typeof value === 'object' ? Object.values(value).join(' ') : String(value ?? '')))
      .join(' ');
    return {id, name, mp3, pageUrl:detailURL(item), moderationText, color:'#dc3545'};
  }
  function filterItems(items) {
    const valid = items.filter(item => item.mp3);
    if (!profanityFilterEnabled) {
      state.filteredCount = 0;
      return valid;
    }
    const allowed = valid.filter(item => !containsProfanity(item.moderationText || item.name));
    state.filteredCount = valid.length - allowed.length;
    return allowed;
  }
  async function requestJSON(url) {
    const response = await fetch(url, {method:'GET', mode:'cors', cache:'no-store', headers:{'Accept':'application/json'}});
    if (!response.ok) throw new Error(`Catalogue returned HTTP ${response.status}`);
    const data = await response.json();
    if (!data || !Array.isArray(data.data)) throw new Error('The catalogue returned an unexpected response.');
    return data;
  }
  function primaryURL(mode, query, page) {
    const p = new URLSearchParams({page:String(page)});
    if (mode === 'search') { p.set('q', query); return `${API}/search?${p}`; }
    if (mode === 'recent') return `${API}/recent?${p}`;
    if (mode === 'best') { p.set('q','us'); return `${API}/best?${p}`; }
    p.set('q','us'); return `${API}/trending?${p}`;
  }
  function fallbackURL(mode, query, page) {
    const p = new URLSearchParams({page:String(page)});
    if (mode === 'search') { p.set('q',query); return `${FALLBACK_API}/search?${p}`; }
    return `${FALLBACK_API}/feed?${p}`;
  }
  function setModeButtons() {
    root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
  }
  function setPagination() {
    pageLabel.textContent = state.mode === 'favorites' ? 'Saved sounds' : `Page ${state.page}${state.totalPages ? ` of ${state.totalPages}` : ''}`;
    prevBtn.disabled = state.mode === 'favorites' || state.page <= 1;
    nextBtn.disabled = state.mode === 'favorites' || !(state.hasNext || state.page < state.totalPages);
    byId('pagination').hidden = state.mode === 'favorites';
  }
  function setMeta() {
    const names = {trending:'Trending in United States',recent:'Just added',best:'Best of all time',search:`Search results for “${state.query}”`,favorites:'Your favorites'};
    byId('crumb-current').textContent = names[state.mode] || 'Sounds';
    countEl.textContent = `${state.items.length} sounds on this page${state.filteredCount ? ` · ${state.filteredCount} hidden by filter` : ''}`;
    setModeButtons(); setPagination();
  }
  function cardMarkup(item, i) {
    if (!item.mp3) return '';
    const id = escapeHTML(item.id), name = escapeHTML(item.name), mp3 = escapeHTML(item.mp3), pageURL = escapeHTML(item.pageUrl);
    const faved = favorites.has(item.id);
    return `<div class="instant" data-id="${id}">
      <div class="circle small-button-background" style="background-color:${item.color || '#dc3545'}"></div>
      <button class="small-button" type="button" data-play="1" data-audio="${mp3}" title="Play ${name}" aria-label="Play ${name}"></button>
      <div class="loader" id="sound-loader-${i}"></div><div class="small-button-shadow"></div>
      <a class="instant-link link-secondary" href="${pageURL}" target="_blank" rel="noopener">${name}</a>
      <div class="result-page-instant-sharebox" style="margin-top:8px">
        <button class="instant-action-button" type="button" data-action="favorite" title="${faved ? 'Remove from' : 'Add to'} favorites" aria-label="${faved ? 'Remove from' : 'Add to'} favorites"><span class="action-symbol" style="font-size:23px;line-height:25px;color:${faved ? '#dc3545' : '#888'}">♥</span></button>
        <button class="instant-action-button" type="button" data-action="copy" title="Copy sound link" aria-label="Copy sound link"><span class="action-symbol" style="font-size:21px;line-height:25px;color:#888">↗</span></button>
      </div>
    </div>`;
  }
  function render() {
    grid.innerHTML = state.items.map(cardMarkup).join('');
    noResults.textContent = state.filteredCount
      ? `No clean sound listings on this page. The profanity filter hid ${state.filteredCount} listing(s).`
      : 'No sounds found. Try another search.';
    noResults.hidden = state.items.length !== 0;
    setMeta();
  }
  function saveFavorites() {
    try { localStorage.setItem(favoritesKey, JSON.stringify([...favorites.entries()])); } catch {}
  }
  function showFavorites() {
    stopAudio();
    state.mode = 'favorites'; state.query=''; state.page=1;
    state.items = filterItems([...favorites.values()].map((x,i) => normalize(x,i)));
    say(`${state.items.length} saved sound${state.items.length===1?'':'s'} stored on this device.${profanityFilterEnabled ? ` · ${state.filteredCount} listing(s) hidden by the profanity filter` : ' · profanity filter off'}`);
    render();
  }
  async function load(mode=state.mode, query=state.query, page=1) {
    const token = ++requestToken;
    stopAudio();
    state.mode=mode; state.query=query; state.page=page;
    setModeButtons();
    grid.innerHTML = '';
    noResults.hidden = true;
    countEl.textContent='Loading…';
    pageLabel.textContent=`Page ${page}`;
    prevBtn.disabled = page <= 1; nextBtn.disabled = true;
    byId('pagination').hidden = false;
    say('Loading sounds from the MyInstants catalogue…');
    let response, provider='primary', error;
    try {
      response = await requestJSON(primaryURL(mode,query,page));
    } catch (e) {
      error = e;
      try { response = await requestJSON(fallbackURL(mode,query,page)); provider='fallback'; }
      catch (e2) { error = e2; }
    }
    if (token !== requestToken) return;
    if (!response) {
      state.items=[]; state.filteredCount=0; render();
      say(`Could not load the sound catalogue. ${error?.message || 'Check your internet connection and try again.'}`, true);
      noResults.textContent='The live catalogue is unavailable right now. Your saved favorites are still available.';
      noResults.hidden=false;
      return;
    }
    const rawItems = response.data || [];
    state.items = filterItems(rawItems.map(normalize));
    state.provider = provider;
    state.totalPages = Number(response.total_pages || response.pages || (provider==='fallback' ? 0 : 50)) || 0;
    state.hasNext = typeof response.has_next === 'boolean' ? response.has_next : (state.totalPages ? page < state.totalPages : rawItems.length > 0);
    if (provider==='fallback' && !response.total_pages) state.totalPages=0;
    say(`${provider==='primary' ? 'Live catalogue connected' : 'Backup catalogue connected'} · audio streams from MyInstants${profanityFilterEnabled ? ` · ${state.filteredCount} listing(s) hidden by the profanity filter` : ' · profanity filter off'}`);
    render();
  }
  function stopAudio() {
    if (audio) { audio.pause(); audio.currentTime=0; audio=null; }
    if (playingButton) playingButton.classList.remove('playing');
    playingButton=null; currentPlayer.textContent='';
  }
  async function playSound(button) {
    const url = safeSoundURL(button.dataset.audio);
    if (!url) { notify('This sound has no valid streaming URL.'); return; }
    if (playingButton===button && audio && !audio.paused) { audio.pause(); button.classList.remove('playing'); notify('Paused'); return; }
    stopAudio();
    const card=button.closest('.instant');
    const name=card?.querySelector('.instant-link')?.textContent?.trim() || 'Sound';
    const nextAudio=new Audio(url); audio=nextAudio; playingButton=button;
    button.classList.add('playing'); currentPlayer.textContent=`Now playing: ${name}`;
    nextAudio.addEventListener('ended',()=>{if(audio===nextAudio)stopAudio();});
    nextAudio.addEventListener('error',()=>{if(audio===nextAudio)stopAudio();notify('Could not stream this sound. It may have been removed from MyInstants.');});
    try { await nextAudio.play(); }
    catch { if(audio===nextAudio)stopAudio(); notify('Playback was blocked or the sound could not be loaded.'); }
  }
  grid.addEventListener('click', async e => {
    const playButton=e.target.closest('[data-play]');
    if (playButton) { await playSound(playButton); return; }
    const action=e.target.closest('[data-action]');
    if (!action) return;
    const card=action.closest('.instant');
    const item=state.items.find(x=>x.id===card?.dataset.id);
    if (!item) return;
    if (action.dataset.action==='favorite') {
      if (favorites.has(item.id)) { favorites.delete(item.id); notify('Removed from favorites'); }
      else { favorites.set(item.id,item); notify('Saved to favorites'); }
      saveFavorites();
      if (state.mode==='favorites') showFavorites(); else render();
    } else if (action.dataset.action==='copy') {
      try { await navigator.clipboard.writeText(item.pageUrl); notify('Sound link copied'); }
      catch { notify('Clipboard is unavailable in this browser'); }
    }
  });
  searchForm.addEventListener('submit',e=>{
    e.preventDefault(); const q=searchInput.value.trim();
    if (q.length<2) { notify('Enter at least 2 characters to search.'); return; }
    load('search',q,1);
    byId('navbarSupportedContent').classList.remove('open');
  });
  root.querySelectorAll('.nav-mode,[data-mode].page-chip').forEach(btn=>btn.addEventListener('click',()=>{
    const mode=btn.dataset.mode;
    if (mode==='favorites') showFavorites(); else load(mode,'',1);
    byId('nav-category-menu').classList.remove('open');
  }));
  byId('favorites-view').addEventListener('click',showFavorites);
  byId('brand').addEventListener('click',e=>{e.preventDefault();searchInput.value='';load('trending','',1);});
  byId('crumb-home').addEventListener('click',e=>{e.preventDefault();searchInput.value='';load('trending','',1);});
  byId('category-toggle').addEventListener('click',()=>byId('nav-category-menu').classList.toggle('open'));
  root.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{
    const q=btn.dataset.category; searchInput.value=q; load('search',q,1); byId('nav-category-menu').classList.remove('open');
  }));
  prevBtn.addEventListener('click',()=>{if(state.page>1)load(state.mode,state.query,state.page-1);});
  nextBtn.addEventListener('click',()=>{if(state.mode!=='favorites' && (state.hasNext || state.page<state.totalPages))load(state.mode,state.query,state.page+1);});
  const profanityToggle = byId('profanity-filter');
  if (profanityToggle) {
    profanityToggle.checked = profanityFilterEnabled;
    profanityToggle.addEventListener('change', () => {
      profanityFilterEnabled = profanityToggle.checked;
      try { localStorage.setItem(profanityFilterKey, String(profanityFilterEnabled)); } catch {}
      if (state.mode === 'favorites') showFavorites();
      else load(state.mode, state.query, state.page);
    });
  }
  byId('local-menu-toggle').addEventListener('click',()=>byId('navbarSupportedContent').classList.toggle('open'));
  byId('mobile-search').addEventListener('click',()=>{
    searchForm.classList.toggle('d-none'); searchForm.classList.toggle('d-flex'); searchInput.focus();
  });
  root.addEventListener('click',e=>{
    if (!e.target.closest('.nav-category-wrap')) byId('nav-category-menu').classList.remove('open');
  });
  load('trending','',1);
})();:'s'}[c] || c))
      .replace(/(.)\\1{2,}/g, '$1');
    return PROFANITY_TERMS.some(term => {
      const separatedLetters = term.split('').join('[^a-z0-9]*');
      return new RegExp('(^|[^a-z0-9])' + separatedLetters + '(?:$|[^a-z0-9])', 'i').test(text);
    });
  }
  function safeSoundURL(raw) {
    try {
      const u = new URL(String(raw || ''), MY);
      if (u.protocol !== 'https:' || !/(^|\.)myinstants\.com$/i.test(u.hostname) || !/\.mp3$/i.test(u.pathname)) return '';
      return u.href;
    } catch { return ''; }
  }
  function detailURL(item) {
    const raw = String(item.url || item.page_url || '');
    if (raw.startsWith(MY + '/en/instant/')) return raw;
    const slug = String(item.slug || item.id || '').replace(/^\/+|\/+$/g,'');
    return slug ? `${MY}/en/instant/${encodeURIComponent(slug)}/` : MY;
  }
  function normalize(item, index) {
    const mp3 = safeSoundURL(item.mp3 || item.sound || item.audio || (String(item.url || '').match(/\.mp3(?:\?|$)/i) ? item.url : ''));
    const name = String(item.title || item.name || item.label || 'Untitled sound');
    const id = String(item.id || item.slug || item.sound_id || mp3 || `${name}-${index}`);
    return {id, name, mp3, pageUrl:detailURL(item), color:'#dc3545'};
  }
  async function requestJSON(url) {
    const response = await fetch(url, {method:'GET', mode:'cors', cache:'no-store', headers:{'Accept':'application/json'}});
    if (!response.ok) throw new Error(`Catalogue returned HTTP ${response.status}`);
    const data = await response.json();
    if (!data || !Array.isArray(data.data)) throw new Error('The catalogue returned an unexpected response.');
    return data;
  }
  function primaryURL(mode, query, page) {
    const p = new URLSearchParams({page:String(page)});
    if (mode === 'search') { p.set('q', query); return `${API}/search?${p}`; }
    if (mode === 'recent') return `${API}/recent?${p}`;
    if (mode === 'best') { p.set('q','us'); return `${API}/best?${p}`; }
    p.set('q','us'); return `${API}/trending?${p}`;
  }
  function fallbackURL(mode, query, page) {
    const p = new URLSearchParams({page:String(page)});
    if (mode === 'search') { p.set('q',query); return `${FALLBACK_API}/search?${p}`; }
    return `${FALLBACK_API}/feed?${p}`;
  }
  function setModeButtons() {
    root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
  }
  function setPagination() {
    pageLabel.textContent = state.mode === 'favorites' ? 'Saved sounds' : `Page ${state.page}${state.totalPages ? ` of ${state.totalPages}` : ''}`;
    prevBtn.disabled = state.mode === 'favorites' || state.page <= 1;
    nextBtn.disabled = state.mode === 'favorites' || !(state.hasNext || state.page < state.totalPages);
    byId('pagination').hidden = state.mode === 'favorites';
  }
  function setMeta() {
    const names = {trending:'Trending in United States',recent:'Just added',best:'Best of all time',search:`Search results for “${state.query}”`,favorites:'Your favorites'};
    byId('crumb-current').textContent = names[state.mode] || 'Sounds';
    countEl.textContent = `${state.items.length} sounds on this page`;
    setModeButtons(); setPagination();
  }
  function cardMarkup(item, i) {
    if (!item.mp3) return '';
    const id = escapeHTML(item.id), name = escapeHTML(item.name), mp3 = escapeHTML(item.mp3), pageURL = escapeHTML(item.pageUrl);
    const faved = favorites.has(item.id);
    return `<div class="instant" data-id="${id}">
      <div class="circle small-button-background" style="background-color:${item.color || '#dc3545'}"></div>
      <button class="small-button" type="button" data-play="1" data-audio="${mp3}" title="Play ${name}" aria-label="Play ${name}"></button>
      <div class="loader" id="sound-loader-${i}"></div><div class="small-button-shadow"></div>
      <a class="instant-link link-secondary" href="${pageURL}" target="_blank" rel="noopener">${name}</a>
      <div class="result-page-instant-sharebox" style="margin-top:8px">
        <button class="instant-action-button" type="button" data-action="favorite" title="${faved ? 'Remove from' : 'Add to'} favorites" aria-label="${faved ? 'Remove from' : 'Add to'} favorites"><span class="action-symbol" style="font-size:23px;line-height:25px;color:${faved ? '#dc3545' : '#888'}">♥</span></button>
        <button class="instant-action-button" type="button" data-action="copy" title="Copy sound link" aria-label="Copy sound link"><span class="action-symbol" style="font-size:21px;line-height:25px;color:#888">↗</span></button>
      </div>
    </div>`;
  }
  function render() {
    grid.innerHTML = state.items.map(cardMarkup).join('');
    noResults.hidden = state.items.length !== 0;
    setMeta();
  }
  function saveFavorites() {
    try { localStorage.setItem(favoritesKey, JSON.stringify([...favorites.entries()])); } catch {}
  }
  function showFavorites() {
    stopAudio();
    state.mode = 'favorites'; state.query=''; state.page=1;
    state.items = [...favorites.values()].map((x,i) => normalize(x,i)).filter(x=>x.mp3);
    say(`${state.items.length} saved sound${state.items.length===1?'':'s'} stored on this device.`);
    render();
  }
  async function load(mode=state.mode, query=state.query, page=1) {
    const token = ++requestToken;
    stopAudio();
    state.mode=mode; state.query=query; state.page=page;
    setModeButtons();
    grid.innerHTML = '';
    noResults.hidden = true;
    countEl.textContent='Loading…';
    pageLabel.textContent=`Page ${page}`;
    prevBtn.disabled = page <= 1; nextBtn.disabled = true;
    byId('pagination').hidden = false;
    say('Loading sounds from the MyInstants catalogue…');
    let response, provider='primary', error;
    try {
      response = await requestJSON(primaryURL(mode,query,page));
    } catch (e) {
      error = e;
      try { response = await requestJSON(fallbackURL(mode,query,page)); provider='fallback'; }
      catch (e2) { error = e2; }
    }
    if (token !== requestToken) return;
    if (!response) {
      state.items=[]; render();
      say(`Could not load the sound catalogue. ${error?.message || 'Check your internet connection and try again.'}`, true);
      noResults.textContent='The live catalogue is unavailable right now. Your saved favorites are still available.';
      noResults.hidden=false;
      return;
    }
    const rawItems = response.data || [];
    state.items = rawItems.map(normalize).filter(x=>x.mp3);
    state.provider = provider;
    state.totalPages = Number(response.total_pages || response.pages || (provider==='fallback' ? 0 : 50)) || 0;
    state.hasNext = typeof response.has_next === 'boolean' ? response.has_next : (state.totalPages ? page < state.totalPages : rawItems.length > 0);
    if (provider==='fallback' && !response.total_pages) state.totalPages=0;
    say(`${provider==='primary' ? 'Live catalogue connected' : 'Backup catalogue connected'} · audio streams from MyInstants`);
    render();
  }
  function stopAudio() {
    if (audio) { audio.pause(); audio.currentTime=0; audio=null; }
    if (playingButton) playingButton.classList.remove('playing');
    playingButton=null; currentPlayer.textContent='';
  }
  async function playSound(button) {
    const url = safeSoundURL(button.dataset.audio);
    if (!url) { notify('This sound has no valid streaming URL.'); return; }
    if (playingButton===button && audio && !audio.paused) { audio.pause(); button.classList.remove('playing'); notify('Paused'); return; }
    stopAudio();
    const card=button.closest('.instant');
    const name=card?.querySelector('.instant-link')?.textContent?.trim() || 'Sound';
    const nextAudio=new Audio(url); audio=nextAudio; playingButton=button;
    button.classList.add('playing'); currentPlayer.textContent=`Now playing: ${name}`;
    nextAudio.addEventListener('ended',()=>{if(audio===nextAudio)stopAudio();});
    nextAudio.addEventListener('error',()=>{if(audio===nextAudio)stopAudio();notify('Could not stream this sound. It may have been removed from MyInstants.');});
    try { await nextAudio.play(); }
    catch { if(audio===nextAudio)stopAudio(); notify('Playback was blocked or the sound could not be loaded.'); }
  }
  grid.addEventListener('click', async e => {
    const playButton=e.target.closest('[data-play]');
    if (playButton) { await playSound(playButton); return; }
    const action=e.target.closest('[data-action]');
    if (!action) return;
    const card=action.closest('.instant');
    const item=state.items.find(x=>x.id===card?.dataset.id);
    if (!item) return;
    if (action.dataset.action==='favorite') {
      if (favorites.has(item.id)) { favorites.delete(item.id); notify('Removed from favorites'); }
      else { favorites.set(item.id,item); notify('Saved to favorites'); }
      saveFavorites();
      if (state.mode==='favorites') showFavorites(); else render();
    } else if (action.dataset.action==='copy') {
      try { await navigator.clipboard.writeText(item.pageUrl); notify('Sound link copied'); }
      catch { notify('Clipboard is unavailable in this browser'); }
    }
  });
  searchForm.addEventListener('submit',e=>{
    e.preventDefault(); const q=searchInput.value.trim();
    if (q.length<2) { notify('Enter at least 2 characters to search.'); return; }
    load('search',q,1);
    byId('navbarSupportedContent').classList.remove('open');
  });
  root.querySelectorAll('.nav-mode,[data-mode].page-chip').forEach(btn=>btn.addEventListener('click',()=>{
    const mode=btn.dataset.mode;
    if (mode==='favorites') showFavorites(); else load(mode,'',1);
    byId('nav-category-menu').classList.remove('open');
  }));
  byId('favorites-view').addEventListener('click',showFavorites);
  byId('brand').addEventListener('click',e=>{e.preventDefault();searchInput.value='';load('trending','',1);});
  byId('crumb-home').addEventListener('click',e=>{e.preventDefault();searchInput.value='';load('trending','',1);});
  byId('category-toggle').addEventListener('click',()=>byId('nav-category-menu').classList.toggle('open'));
  root.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{
    const q=btn.dataset.category; searchInput.value=q; load('search',q,1); byId('nav-category-menu').classList.remove('open');
  }));
  prevBtn.addEventListener('click',()=>{if(state.page>1)load(state.mode,state.query,state.page-1);});
  nextBtn.addEventListener('click',()=>{if(state.mode!=='favorites' && (state.hasNext || state.page<state.totalPages))load(state.mode,state.query,state.page+1);});
  byId('local-menu-toggle').addEventListener('click',()=>byId('navbarSupportedContent').classList.toggle('open'));
  byId('mobile-search').addEventListener('click',()=>{
    searchForm.classList.toggle('d-none'); searchForm.classList.toggle('d-flex'); searchInput.focus();
  });
  root.addEventListener('click',e=>{
    if (!e.target.closest('.nav-category-wrap')) byId('nav-category-menu').classList.remove('open');
  });
  load('trending','',1);
})();