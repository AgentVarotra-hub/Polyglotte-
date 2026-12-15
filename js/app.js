'use strict';
/* Routeur et démarrage. */
window.NCApp = (function () {
  const N = NC, V = NCV, A = NCA;
  const NAV = [['accueil', '#/', '🏠', 'Accueil'], ['eau', '#/eau', '💧', 'Boissons'], ['repas', '#/repas', '🍽️', 'Repas'], ['traitements', '#/traitements', '💊', 'Traitements'], ['plus', '#/plus', '☰', 'Plus']];
  const SUB = ['seances', 'acces', 'analyses', 'suivi', 'rdv', 'depenses', 'urgence', 'voyage', 'demarches', 'apprendre', 'rapport', 'parametres'];

  function current() {
    const h = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
    return h || 'accueil';
  }
  function route() {
    const s = N.state;
    let name = current();
    if (!s.onboarded) name = 'bienvenue';
    else if (!V[name] || name === 'bienvenue') name = 'accueil';
    const view = V[name];
    document.getElementById('tabbar').innerHTML = NAV.map(([r, h, i, l]) => `<a href="${h}" data-route="${r}"><span aria-hidden="true">${i}</span>${N.t(l)}</a>`).join('');
    document.documentElement.lang = N.isMg() ? 'mg' : 'fr';
    document.getElementById('back').setAttribute('aria-label', N.t('Retour'));
    const main = document.getElementById('view');
    const fresh = main.cloneNode(false);
    main.replaceWith(fresh);
    const rerender = () => { const y = window.scrollY; route(); window.scrollTo(0, y); };
    fresh.innerHTML = view.render();
    if (view.mount) view.mount(fresh, rerender);
    document.title = (name === 'accueil' ? '' : N.t(view.title) + ' · ') + 'NéphroCompagnon';
    document.getElementById('page-title').textContent = name === 'accueil' ? 'NéphroCompagnon' : N.t(view.title);
    document.getElementById('back').hidden = !SUB.includes(name);
    document.body.classList.toggle('onboarding', name === 'bienvenue');
    const active = SUB.includes(name) ? 'plus' : name;
    document.querySelectorAll('.tabbar a').forEach((a) => {
      const on = a.dataset.route === active;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    return name;
  }
  let lastRoute = null;
  function onHash() {
    const n = route();
    if (n !== lastRoute) { window.scrollTo(0, 0); const h = document.querySelector('#view h1, #view h2'); if (h && lastRoute) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    lastRoute = n;
  }

  function init() {
    N.load();
    A.applySettings();
    
    document.getElementById('back').addEventListener('click', () => { location.hash = '#/plus'; });
    window.addEventListener('hashchange', onHash);
    onHash();
    // Rafraîchit l'accueil au changement de jour / retour sur l'application
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { N.checkReminders(); if (current() === 'accueil' || current() === '') route(); } });
    setTimeout(N.checkReminders, 1500);
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', init);
  return { route };
})();
