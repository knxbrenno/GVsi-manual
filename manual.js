'use strict';
// Manual do GVsi: abas, busca por capítulo, índice que acompanha a leitura e versão em PDF.
// Sem JavaScript, os dois painéis aparecem um embaixo do outro e o índice continua funcionando.

document.documentElement.classList.add('js');

const sidebar = document.querySelector('#sidebar');
const menu = document.querySelector('#menu-toggle');
const search = document.querySelector('#busca-manual');
const chapters = [...document.querySelectorAll('.chapter')];
const links = [...document.querySelectorAll('#chapters a')];
const panels = [...document.querySelectorAll('[data-manual-panel]')];
const tabs = [...document.querySelectorAll('[data-panel]')];
const searchStatus = document.querySelector('#busca-status');
const printButton = document.querySelector('#print-manual');
const normalize = text => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLocaleLowerCase('pt-BR');
let activePanel;

function closeMenu() {
  sidebar.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

const inActivePanel = chapter => chapter.closest('[data-manual-panel]').id === activePanel;

function markChapter(id) {
  for (const link of links) {
    if (link.hash === `#${id}` && !link.hidden) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function filterChapters() {
  const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  let found = 0;
  for (const chapter of chapters) {
    const text = normalize(`${chapter.textContent} ${chapter.dataset.keywords || ''}`);
    const match = terms.every(term => text.includes(term));
    chapter.hidden = !match;
    const link = links.find(item => item.hash === `#${chapter.id}`);
    if (link) link.hidden = !match || (terms.length > 0 && !inActivePanel(chapter));
    if (match && inActivePanel(chapter)) found += 1;
  }
  document.querySelector('#sem-resultados').hidden = found !== 0;
  searchStatus.textContent = terms.length
    ? `${found} ${found === 1 ? 'capítulo encontrado' : 'capítulos encontrados'} nesta aba.`
    : 'Todos os capítulos desta aba estão visíveis.';
  const current = chapters.find(chapter => !chapter.hidden && inActivePanel(chapter));
  markChapter(current ? current.id : '');
}

function activatePanel(id) {
  activePanel = id;
  panels.forEach(panel => { panel.hidden = panel.id !== id; });
  tabs.forEach(tab => {
    const selected = tab.dataset.panel === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  filterChapters();
}

function revealTarget(target) {
  const panel = target.closest('[data-manual-panel]');
  if (!panel) return;
  if (panel.id !== activePanel) {
    search.value = '';
    activatePanel(panel.id);
  }
  const chapter = target.closest('.chapter');
  if (chapter?.hidden) {
    search.value = '';
    filterChapters();
  }
  const disclosure = target.closest('details');
  if (disclosure) disclosure.open = true;
  if (chapter) markChapter(chapter.id);
}

document.querySelector('#manual-tabs').setAttribute('role', 'tablist');
tabs.forEach(tab => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', tab.dataset.panel);
  const panel = document.getElementById(tab.dataset.panel);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    revealTarget(document.getElementById(tab.hash.slice(1)));
    if (location.hash !== tab.hash) history.pushState(null, '', tab.hash);
    window.scrollTo({ top: 0 });
    closeMenu();
  });
  tab.addEventListener('keydown', event => {
    if (event.key === ' ') { event.preventDefault(); tab.click(); return; }
    const index = tabs.indexOf(tab);
    const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
});

const initialTarget = document.getElementById(location.hash.slice(1));
activatePanel(initialTarget?.closest('[data-manual-panel]')?.id || panels[0].id);
if (initialTarget) {
  revealTarget(initialTarget);
  // O navegador já rolou até o endereço antes de as outras abas sumirem; volta ao alvo
  // agora e de novo quando as fontes chegam, que mudam a altura do texto.
  const irAoAlvo = () => initialTarget.scrollIntoView({ block: 'start', behavior: 'instant' });
  requestAnimationFrame(irAoAlvo);
  if (document.fonts) document.fonts.ready.then(irAoAlvo);
}

menu.hidden = false;
document.querySelector('#search-control').hidden = false;
printButton.hidden = false;
menu.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  if (open) search.focus();
});

search.addEventListener('input', filterChapters);
search.addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  const first = chapters.find(chapter => !chapter.hidden && inActivePanel(chapter));
  closeMenu();
  if (first) {
    first.scrollIntoView({ block: 'start' });
    const heading = first.querySelector('h1, h2');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }
});
document.querySelector('#limpar-busca').addEventListener('click', () => {
  search.value = '';
  filterChapters();
  search.focus();
});

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  revealTarget(target);
  closeMenu();
}));
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target) revealTarget(target);
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(() => {
    const visible = chapters.filter(chapter => !chapter.hidden && inActivePanel(chapter));
    const current = visible.find(chapter => chapter.getBoundingClientRect().bottom > 140);
    if (current) markChapter(current.id);
  }, { rootMargin: '-70px 0px -55% 0px', threshold: 0 });
  chapters.forEach(chapter => observer.observe(chapter));
}

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menuWasOpen = sidebar.classList.contains('open');
  closeMenu();
  if (menuWasOpen) menu.focus();
});

// No PDF entram os dois painéis e as respostas recolhidas.
let detailsBeforePrint = [];
window.addEventListener('beforeprint', () => {
  detailsBeforePrint = [...document.querySelectorAll('details')].map(details => [details, details.open]);
  detailsBeforePrint.forEach(([details]) => { details.open = true; });
});
window.addEventListener('afterprint', () => {
  detailsBeforePrint.forEach(([details, open]) => { details.open = open; });
  detailsBeforePrint = [];
});
printButton.addEventListener('click', () => window.print());

// Quem pede menos movimento no sistema recebe parados os vídeos que tocam sozinhos, com o botão de play.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(video => { video.removeAttribute('autoplay'); video.pause(); });
}
