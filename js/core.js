'use strict';
/* Noyau : stockage local, utilitaires, composants d'interface, graphiques, rappels. */
window.NC = (function () {
  const KEY = 'nephrocompagnon.v1';
  const DAY = 86400000;

  const defaults = () => ({
    version: 1,
    onboarded: false,
    profile: {
      name: '', birthYear: '', dialysisType: 'hd', days: [1, 3, 5], sessionTime: '08:00', sessionDuration: 240,
      dryWeight: '', residualUrine: 0, fluidLimit: 750, kLimit: 2500, pLimit: 1000, naLimit: 2300, proteinTarget: 1.2,
      weightGainAlert: 2.5, accessType: 'fav', accessArm: 'gauche', catheterSite: 'jugulaire droite', catheterTunnel: 'tunnelise', catheterDate: '', fistulaDate: '', sessionCost: '', bloodGroup: '', allergies: '', conditions: '',
      centreName: '', centrePhone: '', nephroName: '', nephroPhone: '', contactName: '', contactPhone: '', transplant: 'non'
    },
    settings: { country: 'MG', lang: 'fr', fontScale: 1, contrast: false, notif: false, countLiquidFoods: true, emergencyNumber: '', euNumber: '', ambulanceNumber: '', containers: [30, 150, 200, 330] },
    fluids: [], meals: [], customFoods: [], meds: [], medLog: {}, sessions: [], exchanges: [], vitals: [], journal: [],
    access: [], labs: [], labTargets: {}, appts: [], checklists: {}, expenses: []
  });

  // ---------- Stockage ----------
  let state;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const d = defaults();
      if (!raw) { state = d; return state; }
      const s = JSON.parse(raw);
      state = Object.assign(d, s);
      state.profile = Object.assign(defaults().profile, s.profile || {});
      state.settings = Object.assign(defaults().settings, s.settings || {});
      migrate(s);
    } catch (e) { console.error(e); state = defaults(); }
    return state;
  }
  // Anciennes versions : pas de pays enregistré. On passe à Madagascar et on retire les numéros français par défaut.
  function migrate(raw) {
    if (!raw.settings || !raw.settings.country) {
      state.settings.country = 'MG';
      if (state.settings.emergencyNumber === '15' && state.settings.euNumber === '112') { state.settings.emergencyNumber = ''; state.settings.euNumber = ''; }
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { toast('Impossible d\'enregistrer : la mémoire de l\'appareil est peut-être pleine.', 'danger'); }
  }
  function reset() { localStorage.removeItem(KEY); state = defaults(); }
  function replace(obj) {
    const d = defaults();
    state = Object.assign(d, obj);
    state.profile = Object.assign(defaults().profile, obj.profile || {});
    state.settings = Object.assign(defaults().settings, obj.settings || {});
    save();
  }

  // ---------- Utilitaires ----------
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = (n) => String(n).padStart(2, '0');
  const dkey = (d) => { d = new Date(d); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const today = () => dkey(new Date());
  const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const hm = (d) => { d = new Date(d); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const num = (v) => { if (v === '' || v == null) return null; const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
  const fmt = (n, dec = 0) => n == null || isNaN(n) ? '—' : Number(n).toLocaleString('fr-FR', { maximumFractionDigits: dec, minimumFractionDigits: 0 });
  const DAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const DAYS_S = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  const fmtDate = (d, o) => new Date(typeof d === 'string' && d.length === 10 ? fromKey(d) : d).toLocaleDateString('fr-FR', o || { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtLong = (d) => fmtDate(d, { weekday: 'long', day: 'numeric', month: 'long' });
  const onDay = (arr, key, field = 'ts') => arr.filter((x) => dkey(x[field]) === key);
  const sum = (arr, f) => arr.reduce((a, x) => a + (typeof f === 'function' ? f(x) : (x[f] || 0)), 0);
  const nowLocalInput = () => { const d = new Date(); return dkey(d) + 'T' + hm(d); };

  // ---------- Logique médicale ----------
  const P = () => state.profile;
  // Traduction : texte français en clé, repli sur le français
  const t = (s) => (state && state.settings.lang === 'mg' && window.NC_MG && window.NC_MG[s]) || s;
  const isMg = () => !!(state && state.settings.lang === 'mg');
  const region = () => (window.NC_DATA.regions[state.settings.country] || window.NC_DATA.regions.XX);
  const hasCatheter = () => ['kt', 'kt_fav'].includes(P().accessType);
  const hasFistula = () => ['fav', 'pontage', 'kt_fav'].includes(P().accessType);
  const money = (n) => n == null || isNaN(n) ? '—' : Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 0 }) + (region().currency ? ' ' + region().currency : '');
  const daysSince = (k) => k ? Math.floor((Date.now() - fromKey(k)) / DAY) : null;
  const isHD = () => P().dialysisType !== 'dp';
  function isDialysisDay(date) {
    if (!isHD()) return true;
    return (P().days || []).includes(new Date(date).getDay());
  }
  function nextSession(from) {
    if (!isHD() || !(P().days || []).length) return null;
    const now = from || new Date();
    const [h, m] = (P().sessionTime || '08:00').split(':').map(Number);
    for (let i = 0; i < 8; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, h, m);
      if (P().days.includes(d.getDay()) && d > now) return d;
    }
    return null;
  }
  const fluidLimit = () => num(P().fluidLimit) || (500 + (num(P().residualUrine) || 0));
  function fluidsOn(key) { return sum(onDay(state.fluids, key), 'ml'); }
  function nutrientsOn(key) {
    const meals = onDay(state.meals, key);
    return { k: sum(meals, 'k'), p: sum(meals, 'p'), na: sum(meals, 'na'), pr: sum(meals, 'pr') };
  }
  // Heure de fin d'une séance (pour comparer avec les pesées à domicile)
  function sessionEnd(x) {
    const [y, m, d] = x.date.split('-').map(Number);
    const [h, mi] = (x.time || '08:00').split(':').map(Number);
    return new Date(y, m - 1, d, h, mi).getTime() + (num(x.duration) || 240) * 60000;
  }
  const sortedSessions = () => state.sessions.slice().sort((a, b) => sessionEnd(a) - sessionEnd(b));
  function lastPostWeight() {
    const s = sortedSessions().filter((x) => num(x.weightPost) != null).pop();
    return s ? { w: num(s.weightPost), date: s.date, ts: sessionEnd(s) } : null;
  }
  function latestWeight() {
    const c = state.vitals.filter((x) => num(x.weight) != null).map((x) => ({ w: num(x.weight), ts: x.ts }));
    state.sessions.forEach((x) => {
      if (num(x.weightPost) != null) c.push({ w: num(x.weightPost), ts: sessionEnd(x) });
      else if (num(x.weightPre) != null) c.push({ w: num(x.weightPre), ts: sessionEnd(x) - (num(x.duration) || 240) * 60000 });
    });
    return c.sort((a, b) => b.ts - a.ts)[0] || null;
  }
  function interdialyticGain() {
    const post = lastPostWeight();
    if (!post) return null;
    const after = state.vitals.filter((x) => num(x.weight) != null && x.ts > post.ts).sort((a, b) => b.ts - a.ts)[0];
    if (!after) return null;
    return { gain: +(num(after.weight) - post.w).toFixed(1), from: post, cur: { w: num(after.weight), ts: after.ts } };
  }
  function gainThreshold() {
    const dw = num(P().dryWeight);
    const fixed = num(P().weightGainAlert) || 2.5;
    return dw ? Math.min(fixed, +(dw * 0.04).toFixed(1)) : fixed;
  }
  function medsForDay(date) {
    const dd = isDialysisDay(date);
    const out = [];
    state.meds.filter((m) => !m.paused).forEach((m) => {
      if (m.when === 'dialysis' && !dd) return;
      if (m.when === 'nondialysis' && dd) return;
      (m.times || []).forEach((t) => out.push({ med: m, time: t, slot: m.id + '@' + t }));
    });
    return out.sort((a, b) => a.time.localeCompare(b.time));
  }
  const taken = (key, slot) => (state.medLog[key] || {})[slot];
  function adherence(days = 7) {
    let due = 0, ok = 0;
    for (let i = 0; i < days; i++) {
      const d = new Date(Date.now() - i * DAY), k = dkey(d), nowHM = hm(new Date());
      medsForDay(d).forEach((x) => {
        if (i === 0 && x.time > nowHM) return;
        due++; if (taken(k, x.slot)) ok++;
      });
    }
    return due ? Math.round((ok / due) * 100) : null;
  }
  const labTarget = (lab) => Object.assign({ min: lab.min, max: lab.max }, state.labTargets[lab.key] || {});
  function labStatus(lab, v) {
    if (v == null) return '';
    const t = labTarget(lab);
    if (t.max != null && v > t.max) return 'high';
    if (t.min != null && v < t.min) return 'low';
    return 'ok';
  }
  function latestLab(key) {
    const l = state.labs.filter((x) => x.values && num(x.values[key]) != null).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    return l ? { v: num(l.values[key]), date: l.date } : null;
  }

  // ---------- Interface ----------
  function toast(msg, type) {
    const host = document.getElementById('toasts');
    while (host.children.length >= 3) host.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.setAttribute('role', 'status');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => el.classList.add('out'), 3200);
    setTimeout(() => el.remove(), 3700);
  }
  function modal(title, body, opts = {}) {
    const dlg = document.getElementById('modal');
    dlg.innerHTML = `<form method="dialog" class="modal-inner" novalidate>
      <header class="modal-head"><h2>${esc(title)}</h2><button type="button" class="icon-btn" data-close aria-label="${esc(t('Fermer'))}">✕</button></header>
      <div class="modal-body">${body}</div>
      ${opts.noFooter ? '' : `<footer class="modal-foot">
        ${opts.extra || ''}<button type="button" class="btn ghost" data-close>${esc(opts.cancelLabel || t('Annuler'))}</button>
        <button type="submit" class="btn ${opts.danger ? 'danger' : 'primary'}">${esc(opts.submitLabel || t('Enregistrer'))}</button></footer>`}
    </form>`;
    const form = dlg.querySelector('form');
    dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const data = {};
      for (const [k, v] of fd.entries()) {
        if (k in data) data[k] = [].concat(data[k], v); else data[k] = v;
      }
      if (opts.onSubmit) { const r = opts.onSubmit(data, form); if (r === false) return; }
      dlg.close();
    });
    dlg.showModal();
    if (opts.onOpen) opts.onOpen(dlg);
    const f = dlg.querySelector('.modal-body input:not([type=hidden]):not([type=checkbox]):not([type=radio]), .modal-body select, .modal-body textarea');
    if (f && !opts.noAutofocus) setTimeout(() => f.focus(), 50);
    return dlg;
  }
  function confirmDlg(msg, onYes, label) {
    modal('Confirmation', `<p>${esc(msg)}</p>`, { submitLabel: label || 'Confirmer', danger: true, onSubmit: () => { onYes(); } });
  }
  function download(name, content, type) {
    const blob = new Blob([content], { type: type || 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // ---------- Graphiques SVG ----------
  function ring(value, max, label, sub) {
    const r = 52, c = 2 * Math.PI * r;
    const ratio = max ? value / max : 0;
    const pct = Math.min(ratio, 1);
    const cls = ratio >= 1 ? 'danger' : ratio >= 0.8 ? 'warn' : 'ok';
    return `<div class="ring ${cls}" role="img" aria-label="${esc(label)} : ${fmt(value)} sur ${fmt(max)} ml">
      <svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="${r}"/>
      <circle class="ring-fg" cx="60" cy="60" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" transform="rotate(-90 60 60)"/></svg>
      <div class="ring-text"><strong>${fmt(value)}</strong><span>${esc(sub || '')}</span></div></div>`;
  }
  function bar(label, value, max, unit) {
    const ratio = max ? value / max : 0;
    const cls = ratio >= 1 ? 'danger' : ratio >= 0.8 ? 'warn' : 'ok';
    return `<div class="meter ${cls}"><div class="meter-top"><span>${esc(label)}</span><span><b>${fmt(value)}</b> / ${fmt(max)} ${esc(unit)}</span></div>
      <div class="meter-track" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.round(value)}"><div class="meter-fill" style="width:${Math.min(ratio * 100, 100)}%"></div></div></div>`;
  }
  /* Graphique de courbes. series: [{label, cls, points:[{x:Date|number, y}]}], options: band {min,max}, refLine {y,label}, unit */
  function lineChart(series, o = {}) {
    const W = 460, H = o.height || 230, L = 46, R = 16, T = 14, B = 28;
    const pts = series.flatMap((s) => s.points);
    if (pts.length < 1) return `<p class="empty">Pas encore assez de données pour tracer une courbe.</p>`;
    const xs = pts.map((p) => +p.x), ys = pts.map((p) => p.y);
    if (o.band) { if (o.band.min != null) ys.push(o.band.min); if (o.band.max != null) ys.push(o.band.max); }
    if (o.refLine) ys.push(o.refLine.y);
    let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= DAY; x1 += DAY; }
    let y0 = Math.min(...ys), y1 = Math.max(...ys); const padY = (y1 - y0) * 0.12 || Math.abs(y1 * 0.1) || 1; y0 -= padY; y1 += padY;
    const sx = (x) => L + ((x - x0) / (x1 - x0)) * (W - L - R);
    const sy = (y) => T + (1 - (y - y0) / (y1 - y0)) * (H - T - B);
    const ticks = 4; let grid = '';
    for (let i = 0; i <= ticks; i++) {
      const v = y0 + ((y1 - y0) * i) / ticks, y = sy(v);
      grid += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="axis" x="${L - 6}" y="${y + 4}" text-anchor="end">${fmt(v, Math.abs(y1 - y0) < 10 ? 1 : 0)}</text>`;
    }
    let band = '';
    if (o.band && (o.band.min != null || o.band.max != null)) {
      const top = sy(o.band.max != null ? o.band.max : y1), bot = sy(o.band.min != null ? o.band.min : y0);
      band = `<rect class="band" x="${L}" width="${W - L - R}" y="${top}" height="${Math.max(bot - top, 0)}"/>`;
    }
    let ref = '';
    if (o.refLine) ref = `<line class="ref" x1="${L}" x2="${W - R}" y1="${sy(o.refLine.y)}" y2="${sy(o.refLine.y)}"/><text class="ref-label" x="${W - R}" y="${sy(o.refLine.y) - 5}" text-anchor="end">${esc(o.refLine.label)}</text>`;
    const lines = series.map((s, i) => {
      const p = s.points.slice().sort((a, b) => a.x - b.x);
      if (!p.length) return '';
      const d = p.map((q, j) => (j ? 'L' : 'M') + sx(+q.x).toFixed(1) + ' ' + sy(q.y).toFixed(1)).join(' ');
      const last = p[p.length - 1];
      return `<path class="line s${i}" d="${d}"/>` + p.map((q) => `<circle class="dot s${i}" cx="${sx(+q.x)}" cy="${sy(q.y)}" r="4"><title>${esc(s.label)} · ${fmtDate(q.x)} : ${fmt(q.y, 1)} ${esc(o.unit || '')}</title></circle>`).join('')
        + `<text class="val s${i}" x="${Math.min(sx(+last.x) + 6, W - R - 2)}" y="${sy(last.y) - 8}" text-anchor="${sx(+last.x) > W - 70 ? 'end' : 'start'}">${fmt(last.y, 1)}</text>`;
    }).join('');
    const xl = `<text class="axis" x="${L}" y="${H - 8}">${fmtDate(x0, { day: 'numeric', month: 'short' })}</text><text class="axis" x="${W - R}" y="${H - 8}" text-anchor="end">${fmtDate(x1, { day: 'numeric', month: 'short' })}</text>`;
    const legend = series.length > 1 || o.refLine || o.band ? `<div class="legend">${series.map((s, i) => `<span><i class="sw s${i}"></i>${esc(s.label)}</span>`).join('')}${o.band ? '<span><i class="sw band"></i>Zone cible</span>' : ''}${o.refLine ? `<span><i class="sw ref"></i>${esc(o.refLine.label)}</span>` : ''}</div>` : '';
    const summary = series.map((s) => { const p = s.points.slice().sort((a, b) => a.x - b.x); return p.length ? `${s.label} : dernière valeur ${fmt(p[p.length - 1].y, 1)} ${o.unit || ''}` : ''; }).join('. ');
    return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title || 'Graphique')}. ${esc(summary)}">${band}${grid}${ref}${lines}${xl}</svg>${legend}</figure>`;
  }
  function barsChart(items, max, o = {}) {
    // items [{label, value, cls}]
    const top = Math.max(max || 0, ...items.map((i) => i.value), 1);
    return `<div class="bars" style="grid-template-columns:repeat(${items.length},1fr)" role="img" aria-label="${esc(o.title || '')}">${items.map((i) => `<div class="bar-col ${i.cls || ''}"><span class="bar-val">${i.value ? fmt(i.value) : ''}</span><div class="bar-track"><div class="bar-fill" style="height:${(i.value / top) * 100}%"></div>${max ? `<div class="bar-limit" style="bottom:${(max / top) * 100}%"></div>` : ''}</div><span class="bar-lbl">${esc(i.label)}</span></div>`).join('')}</div>`;
  }

  // ---------- Notifications et rappels ----------
  let notified;
  try { notified = new Set(JSON.parse(sessionStorage.getItem('nc-notified') || '[]')); } catch (e) { notified = new Set(); }
  function notify(id, title, body) {
    if (notified.has(id)) return;
    notified.add(id); try { sessionStorage.setItem('nc-notified', JSON.stringify([...notified])); } catch (e) { /* stockage indisponible */ }
    toast(title + (body ? ' — ' + body : ''), 'info');
    if (state.settings.notif && 'Notification' in window && Notification.permission === 'granted') {
      const opts = { body, icon: 'icons/icon.svg', badge: 'icons/icon.svg', tag: id };
      if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then((r) => r.showNotification(title, opts)).catch(() => new Notification(title, opts));
      else try { new Notification(title, opts); } catch (e) { /* ignore */ }
    }
  }
  function checkReminders() {
    if (!state || !state.onboarded) return;
    const now = new Date(), k = dkey(now), t = hm(now);
    medsForDay(now).forEach((x) => {
      if (x.time <= t && x.time >= hm(new Date(now - 30 * 60000)) && !taken(k, x.slot)) {
        notify('med-' + k + x.slot, '💊 ' + x.med.name, (x.med.dose || '') + (x.med.withMeals ? ' · à prendre pendant le repas' : ''));
      }
    });
    const ns = nextSession(now);
    if (ns && ns - now < 3600000) notify('sess-' + dkey(ns), '🏥 Séance de dialyse à ' + hm(ns), 'Pensez à vous peser et à laver le bras de votre fistule.');
    if ((hasFistula() || hasCatheter()) && t >= '20:00' && !state.access.some((a) => a.date === k)) notify('acc-' + k, hasCatheter() ? '🩹 Contrôle du cathéter' : '✋ Contrôle de la fistule', hasCatheter() ? 'Pansement sec ? Température prise ?' : 'Avez-vous vérifié le frémissement aujourd\'hui ?');
    state.appts.forEach((a) => { const d = new Date(a.ts); if (d > now && d - now < 2 * 3600000) notify('appt-' + a.id, '📅 ' + a.title, 'à ' + hm(d) + (a.place ? ' · ' + a.place : '')); });
    const f = fluidsOn(k), lim = fluidLimit();
    if (f >= lim) notify('fluid100-' + k, '💧 Limite hydrique atteinte', 'Vous avez bu ' + fmt(f) + ' ml sur ' + fmt(lim) + ' ml.');
  }
  setInterval(checkReminders, 30000);

  return {
    load, save, reset, replace, get state() { return state; }, defaults, DAY,
    esc, uid, pad, dkey, today, fromKey, hm, num, fmt, fmtDate, fmtLong, onDay, sum, DAYS, DAYS_S, nowLocalInput,
    t, isMg, region, hasCatheter, hasFistula, money, daysSince,
    isHD, isDialysisDay, nextSession, fluidLimit, fluidsOn, nutrientsOn, sessionEnd, sortedSessions, lastPostWeight, latestWeight, interdialyticGain, gainThreshold,
    medsForDay, taken, adherence, labTarget, labStatus, latestLab,
    toast, modal, confirmDlg, download, ring, bar, lineChart, barsChart, notify, checkReminders
  };
})();
