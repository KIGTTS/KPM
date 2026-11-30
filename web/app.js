import { node, icon, latest, markdown, safeURL, symbol } from './data.js';
import { showDetail } from './detail.js';
import { sourceLink } from './source-link.js';
import './scrollbar-motion.js';
import { configureTheme, DEFAULT_SEED } from './theme.js';
import { hydrateMedia } from './media-loading.js';
import { catalogMotion } from './catalog-motion.js';
import { mouseDragScroll } from './drag-scroll.js';
import { categoryName, locale, localized, setupLanguage, t } from './i18n.js';

const $ = id => document.getElementById(id);
const listMotion = catalogMotion($('packages'));
mouseDragScroll($('categories'));
let toastTimer;
let redrawLanguage = () => {};
setupLanguage(() => redrawLanguage());
function toast(message) {
  clearTimeout(toastTimer); $('toast').textContent = message; $('toast').classList.add('visible');
  toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 2400);
}
hydrateMedia();
for (const button of document.querySelectorAll('.close-dialog')) button.addEventListener('click', () => button.closest('dialog').close());
for (const dialog of document.querySelectorAll('dialog')) dialog.addEventListener('click', event => { if (event.target === dialog && (event.clientX < dialog.getBoundingClientRect().left || event.clientX > dialog.getBoundingClientRect().right || event.clientY < dialog.getBoundingClientRect().top || event.clientY > dialog.getBoundingClientRect().bottom)) dialog.close(); });
for (const id of ['guide-open', 'manual-open']) $(id).addEventListener('click', () => $('guide').showModal());
function openFallbackGuide() {
  if (location.hash !== '#add-guide' || $('guide').open) return;
  const other = document.querySelector('dialog[open]:not(#guide)');
  if (other) { other.addEventListener('close', () => $('guide').showModal(), {once:true}); other.close(); }
  else $('guide').showModal();
}
addEventListener('hashchange', openFallbackGuide);
openFallbackGuide();
try { const theme = localStorage.getItem('kpm-theme'); if (['light', 'dark'].includes(theme)) document.documentElement.dataset.theme = theme; } catch {}
$('theme').addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  const theme = dark ? 'light' : 'dark'; document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('kpm-theme', theme); } catch {}
});

try {
  const response = await fetch('site.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error('Catalog response unavailable');
  const site = await response.json(), catalog = site.catalog;
  const sites = [site, ...(site.additionalSources || [])];
  const latestUpdate = sites.map(({catalog: source}) => source.updatedAt || '').sort().at(-1);
  const otherCatalog = catalog.id === 'kigtts.official' ? ['resources/', 'resourceCatalog'] :
    catalog.id === 'kigtts.resources' && sites.length > 1 ? ['../', 'catalog'] : null;
  const catalogLink = otherCatalog ? node('a', 'text-button') : null;
  if (catalogLink) {
    [catalogLink.href, catalogLink.dataset.i18n] = otherCatalog;
    document.querySelector('.topbar nav').prepend(catalogLink);
  }
  configureTheme(site.themeColor || DEFAULT_SEED);
  function renderSource() {
    if (catalog.kind === 'RESOURCES') {
      $('catalog-label').textContent = t('resourceCatalog');
      document.querySelector('.add-heading > span:last-child').textContent = t('resourceHeading');
      document.querySelector('.add-card').setAttribute('aria-label', t('resourceAdd'));
      document.querySelector('.scan-row img').alt = t('resourceScan');
      document.querySelector('.guide-steps li:last-child h3').textContent = t('resourceGuide');
      document.querySelector('.guide-steps li:last-child p').textContent = t('resourceGuideBody');
      $('search').placeholder = t('resourceSearch'); $('search').setAttribute('aria-label', t('resourceSearch'));
      $('categories').setAttribute('aria-label', t('resourceCategories'));
    }
    const source = localized(catalog);
    document.title = `${source.name} · KPM`;
    $('source-name').textContent = source.name;
    $('source-icon').replaceChildren(icon(source.icon || { symbol: 'inventory_2' }, site));
    $('source-description').replaceChildren(markdown(source.description, site));
    $('source-readme').replaceChildren(...(source.readme ? [markdown(source.readme, site)] : []));
    const updated = new Date(latestUpdate);
    if (catalogLink) catalogLink.textContent = t(catalogLink.dataset.i18n);
    $('publisher').textContent = site.publisher || source.name;
    if (!Number.isNaN(updated.getTime())) $('publisher').textContent += ' · ' + t('updated', {date:updated.toLocaleDateString(locale)});
  }
  const sourceURL = safeURL(site.sourceUrl);
  if (!sourceURL.startsWith('https://')) throw new Error('Source address must use HTTPS');
  const addURL = sourceLink(sourceURL);
  $('source-url').textContent = sourceURL; $('manual-url').textContent = sourceURL;
  $('source-url').removeAttribute('data-i18n');
  $('add-source').href = addURL;
  $('add-source').removeAttribute('aria-disabled');
  $('source-code').href = safeURL(site.repository) || 'https://github.com/KIGTTS/KPM';
  $('download-app').href = safeURL(site.downloadURL) || 'https://github.com/KIGTTS/KIGTTSNEXT';
  $('copy-source').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(sourceURL); toast(t('copied')); }
    catch { $('guide').showModal(); const selection = getSelection(); const range = document.createRange(); range.selectNodeContents($('manual-url')); selection.removeAllRanges(); selection.addRange(range); toast(t('copyManual')); }
  });
  const resourceLabels = { QUICK_TEXT: '快捷文本', PHOTOS: '照片集', FILTER: '滤镜', VOICE: '语音包', FRAME: '照片边框', CARD_FRAME: '名片边框', FONT: '字体', STICKERS: '贴纸包', EXPRESSION: '面部贴纸' };
  const speechGroups = [
    {id: 'plugin.speech-synthesis', name: '语音合成'},
    {id: 'plugin.speech-recognition', name: '语音识别'},
  ];
  const hidden = new Set(site.builtInPackages);
  const entries = sites.flatMap(source => {
    const declared = new Map((source.catalog.categories || []).map(group => [group.id, group]));
    return source.catalog.packages.filter(item => !hidden.has(item.id)).map(item => {
      const name = resourceLabels[item.resourceType] || item.category || '扩展';
      let group = declared.get(item.categoryId) || {id: 'legacy:' + name, name};
      if (source.catalog.id === 'kigtts.official' && (item.categoryId === 'plugin.audio' || !item.categoryId && name === '音频')) {
        const matches = speechGroups.filter(({id}) =>
          item.releases.some(({dependencies}) => Object.hasOwn(dependencies || {}, 'service.' + id.split('.')[1])));
        if (matches.length === 1) group = declared.get(matches[0].id) || matches[0];
      }
      return {item, group, source};
    });
  });
  const groups = [...new Map(entries.map(({group}) => [group.id, group])).values()];
  let category = '', query = '', visibleLimit = 24;
  let loadObserver, activeDetail;
  function render(append = false) {
    const matching = entries.filter(({group}) => !category || group.id === category)
      .map(entry => ({...entry, shown: localized(entry.item)}))
      .filter(({item, shown}) => [item.name, shown.name, item.summary, shown.summary, ...(item.tags || []), ...(shown.tags || [])]
        .join(' ').toLowerCase().includes(query))
      .sort((a, b) => categoryName(a.group).localeCompare(categoryName(b.group), locale) ||
        a.shown.name.localeCompare(b.shown.name, locale) || a.item.id.localeCompare(b.item.id));
    const cards = matching.slice(append ? visibleLimit - 24 : 0, visibleLimit).map(({item, group, shown, source}) => {
      const card = node('button', 'package-card'); card.type = 'button'; card.setAttribute('aria-label', t('view', {name:shown.name}));
      const top = node('div', 'package-top'), avatar = node('span', 'package-icon'); avatar.append(icon(item.icon, source));
      top.append(avatar, node('span', 'version', `v${latest(item)?.version || '—'}`));
      const bottom = node('div', 'package-bottom'); bottom.append(node('span', '', categoryName(group)), symbol('arrow_forward'));
      card.append(top, node('h3', '', shown.name), node('p', 'package-summary', shown.summary || ''), bottom);
      card.addEventListener('click', () => { activeDetail = {item, group, source}; showDetail(shown, source, source.sourceUrl, categoryName(group)); });
      return card;
    });
    if (loadObserver) loadObserver.disconnect();
    const sentinel = node('div', 'catalog-load-sentinel');
    sentinel.setAttribute('aria-hidden', 'true');
    $('packages').querySelector('.catalog-load-sentinel')?.remove();
    if (cards.length) {
      if (append) listMotion.append(cards); else listMotion.replace(cards);
      if (visibleLimit < matching.length) $('packages').append(sentinel);
      loadObserver = new IntersectionObserver(changes => {
        if (changes.some(change => change.isIntersecting) && visibleLimit < matching.length) {
          visibleLimit += 24;
          render(true);
        }
      }, { rootMargin: '360px' });
      if (visibleLimit < matching.length) loadObserver.observe(sentinel);
    } else {
      listMotion.clear();
      $('packages').replaceChildren(node('p', 'empty', t(entries.length ? 'noMatches' : 'noContent')));
    }
    $('packages').setAttribute('aria-busy', 'false');
    $('count').textContent = query || category ? `${matching.length} / ${entries.length}` : entries.length;
  }
  function renderCategories() {
    const values = [...groups]
      .sort((a,b) => categoryName(a).localeCompare(categoryName(b), locale));
    $('categories').replaceChildren(...[null, ...values].map(group => {
      const id = group?.id || '';
      const button = node('button', 'category', group ? categoryName(group) : t('all'));
      button.setAttribute('aria-pressed', id === category);
      button.addEventListener('click', () => { category = id; visibleLimit = 24; $('categories').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === button)); render(); });
      return button;
    }));
  }
  $('search').addEventListener('input', event => { query = event.target.value.trim().toLowerCase(); visibleLimit = 24; render(); });
  redrawLanguage = () => {
    renderSource(); renderCategories(); render();
    if ($('detail').open && activeDetail) {
      const {item, source, group} = activeDetail;
      showDetail(localized(item), source, source.sourceUrl, categoryName(group));
    }
  };
  redrawLanguage();
} catch (error) {
  listMotion.clear(); $('packages').setAttribute('aria-busy', 'false');
  redrawLanguage = () => {
    $('source-name').textContent = t('error');
    $('packages').replaceChildren(node('p', 'empty', t('retry')));
    $('source-description').textContent = t('errorBody');
  };
  redrawLanguage();
  $('add-source').removeAttribute('href'); $('add-source').setAttribute('aria-disabled', 'true');
  console.error('KPM catalog load failed', error);
}
