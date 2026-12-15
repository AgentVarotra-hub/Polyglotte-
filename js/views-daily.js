'use strict';
/* Vues du quotidien : accueil, eau, repas, traitements + actions partagées. */
window.NCV = window.NCV || {};
window.NCA = window.NCA || {};
(function () {
  const N = NC, V = NCV, A = NCA, D = NC_DATA;
  const S = () => N.state;
  const e = N.esc;

  // ================= Actions partagées =================
  A.addFluid = function (ml, label, extra) {
    ml = Math.round(N.num(ml) || 0);
    if (ml <= 0) return;
    const before = N.fluidsOn(N.today());
    S().fluids.push(Object.assign({ id: N.uid(), ts: Date.now(), ml, label: label || 'Boisson' }, extra || {}));
    N.save();
    const after = before + ml, lim = N.fluidLimit();
    if (after >= lim && before < lim) N.toast(`Limite atteinte : ${N.fmt(after)} ml sur ${N.fmt(lim)} ml. Préférez les glaçons si vous avez soif.`, 'danger');
    else if (after >= lim * 0.8 && before < lim * 0.8) N.toast(`Attention : 80 % de votre limite atteint (${N.fmt(after)} ml).`, 'warn');
    else N.toast(N.isMg() ? `+${ml} ml voatahiry` : `+${ml} ml enregistrés`, 'ok');
  };

  A.toggleMed = function (key, slot) {
    const s = S();
    const [medId] = slot.split('@');
    const med = s.meds.find((m) => m.id === medId);
    s.medLog[key] = s.medLog[key] || {};
    const per = N.num(med && med.perDose) || 1;
    if (s.medLog[key][slot]) {
      delete s.medLog[key][slot];
      if (med && N.num(med.stock) != null) med.stock = N.num(med.stock) + per;
    } else {
      s.medLog[key][slot] = Date.now();
      if (med && N.num(med.stock) != null) {
        med.stock = Math.max(0, N.num(med.stock) - per);
        if (med.stock <= stockThreshold(med)) N.toast(`Stock bas pour ${med.name} : ${N.fmt(med.stock)} restant(s). Pensez à la pharmacie.`, 'warn');
      }
    }
    N.save();
  };
  function stockThreshold(m) {
    return (N.num(m.perDose) || 1) * (m.times || []).length * 7;
  }
  A.stockThreshold = stockThreshold;

  A.openVitals = function (after) {
    const lw = N.latestWeight();
    N.modal(N.t('Nouvelle mesure'), `
      <div class="grid2">
        <label>${N.t('Date et heure')}<input type="datetime-local" name="ts" value="${N.nowLocalInput()}" required></label>
        <label>${N.t('Poids (kg)')}<input name="weight" inputmode="decimal" placeholder="${lw ? N.fmt(lw.w, 1) : 'ex. 68,5'}"></label>
        <label>${N.t('Tension systolique')}<input name="sys" inputmode="numeric" placeholder="ex. 135"></label>
        <label>${N.t('Tension diastolique')}<input name="dia" inputmode="numeric" placeholder="ex. 80"></label>
        <label>${N.t('Pouls (/min)')}<input name="pulse" inputmode="numeric"></label>
        <label>${N.t('Glycémie (g/L)')}<input name="gly" inputmode="decimal" placeholder="${N.t('si diabète')}"></label>
        <label>${N.t('Température (°C)')}<input name="temp" inputmode="decimal"></label>
      </div>
      <p class="hint">${N.isMg() ? N.t('VITALS_HINT') : 'Prenez la tension sur le bras <b>sans</b> fistule, après 5 minutes de repos. Pesez-vous le matin, avec les mêmes vêtements.'}</p>`, {
      onSubmit(d) {
        const v = { id: N.uid(), ts: new Date(d.ts).getTime() || Date.now() };
        ['weight', 'sys', 'dia', 'pulse', 'gly', 'temp'].forEach((k) => { const n = N.num(d[k]); if (n != null) v[k] = n; });
        if (Object.keys(v).length <= 2) { N.toast(N.t('Saisissez au moins une valeur.'), 'warn'); return false; }
        S().vitals.push(v); N.save();
        const msgs = [];
        if (v.sys >= 180 || v.dia >= 110) msgs.push('Tension très élevée : reposez-vous 15 min et reprenez-la. Si elle reste élevée avec maux de tête ou troubles visuels, appelez le 15.');
        if (v.sys != null && v.sys < 90) msgs.push('Tension basse : allongez-vous, jambes surélevées.');
        if (v.temp >= 38 && N.hasCatheter()) { A.urgentCatheter('⚠️ Fièvre avec un cathéter', '<b>Fièvre avec un cathéter = risque d\'infection grave du sang.</b> Appelez votre centre de dialyse maintenant ou allez aux urgences de l\'hôpital.'); }
        else if (v.temp >= 38) msgs.push('Fièvre : contactez votre centre de dialyse.');
        if (v.gly != null && v.gly < 0.7) msgs.push('Hypoglycémie : prenez 15 g de sucre (3 morceaux) et recontrôlez dans 15 min.');
        const g = N.interdialyticGain();
        if (v.weight != null && g && g.gain > N.gainThreshold()) msgs.push(`Prise de poids de ${N.fmt(g.gain, 1)} kg depuis la dernière séance : réduisez les boissons et le sel.`);
        N.toast(msgs.length ? msgs.join(' ') : N.t('Mesure enregistrée'), msgs.length ? 'warn' : 'ok');
        after && after();
      }
    });
  };

  A.urgentCatheter = function (title, msg) {
    const p = S().profile, st = S().settings;
    setTimeout(() => N.modal(title, `<p class="alert danger"><span>⛔</span><span>${msg}</span></p>
      ${p.centrePhone ? `<a class="btn danger block big" href="tel:${e(p.centrePhone)}">📞 ${e(N.t('Appeler'))} ${e(p.centreName || N.t('Mon centre de dialyse'))} · ${e(p.centrePhone)}</a>` : '<p class="hint">Ajoutez le numéro de votre centre dans Paramètres pour l\'appeler en un toucher.</p>'}
      ${st.emergencyNumber ? `<a class="btn ghost block" href="tel:${e(st.emergencyNumber)}">📞 ${e(N.region().emergencyLabel)} · ${e(st.emergencyNumber)}</a>` : ''}`, { noFooter: true }), 60);
  };

  A.openAccessCheck = function (after) {
    const p = S().profile;
    const fav = N.hasFistula(), kt = N.hasCatheter(), dp = p.accessType === 'dp';
    const favSigns = ['Rougeur', 'Chaleur', 'Douleur', 'Gonflement', 'Écoulement / pus', 'Saignement', 'Main froide ou engourdie'];
    const ktSigns = ['Rougeur autour du cathéter', 'Douleur', 'Écoulement / pus', 'Frissons', 'Cathéter qui a bougé', 'Saignement', 'Gonflement du cou, du bras ou de la jambe'];
    const dpSigns = ['Orifice rouge', 'Douleur', 'Écoulement', 'Croûte', 'Liquide de dialyse trouble'];
    const chips = (name, list) => `<div class="chips-check">${list.map((x) => `<label class="chip-check"><input type="checkbox" name="${name}" value="${e(x)}"><span>${e(N.t(x))}</span></label>`).join('')}</div>`;
    N.modal(N.t(kt && fav ? 'Contrôle : cathéter et fistule' : kt ? 'Contrôle du cathéter' : dp ? 'Contrôle de l\'orifice' : 'Contrôle de la fistule'), `
      ${kt ? `<h3 class="sec-h">🩹 ${N.t('Cathéter')}${p.catheterSite ? ' · ' + e(p.catheterSite) : ''}</h3>
        <label>${N.t('Température (°C)')}<input name="temp" inputmode="decimal" placeholder="36,8"></label>
        <fieldset class="big-choice"><legend>${N.t('État du pansement')}</legend>
          <label class="choice ok"><input type="radio" name="dressing" value="ok" required> ${N.t('Propre, sec et bien collé')}</label>
          <label class="choice warn"><input type="radio" name="dressing" value="mouillé"> ${N.t('Mouillé')}</label>
          <label class="choice warn"><input type="radio" name="dressing" value="décollé"> ${N.t('Décollé')}</label>
          <label class="choice warn"><input type="radio" name="dressing" value="taché"> ${N.t('Taché (sang ou écoulement)')}</label></fieldset>
        <fieldset><legend>${N.t('Signes autour du cathéter')}</legend>${chips('ktSigns', ktSigns)}</fieldset>` : ''}
      ${fav ? `<h3 class="sec-h">✋ ${N.t('Fistule')}${p.accessType === 'kt_fav' ? ' (en maturation)' : ''} · bras ${e(p.accessArm)}</h3>
        <fieldset class="big-choice"><legend>${N.t('Sentez-vous le frémissement (« thrill ») en posant les doigts sur la fistule ?')}</legend>
        <label class="choice ok"><input type="radio" name="thrill" value="yes" required> ${N.t('Oui, je le sens')}</label>
        <label class="choice danger"><input type="radio" name="thrill" value="no"> ${N.t('Non / je ne suis pas sûr(e)')}</label></fieldset>
        <fieldset><legend>${N.t('Signes sur la fistule')}</legend>${chips('favSigns', favSigns)}</fieldset>` : ''}
      ${dp ? `<fieldset><legend>Signes observés</legend>${chips('dpSigns', dpSigns)}</fieldset>` : ''}
      <label>${N.t('Note')}<input name="note" placeholder="${N.t('facultatif')}"></label>`, {
      onSubmit(d) {
        if (fav && !d.thrill) { N.toast(N.t('Indiquez si vous sentez le frémissement.'), 'warn'); return false; }
        if (kt && !d.dressing) { N.toast(N.t('Indiquez l\'état du pansement.'), 'warn'); return false; }
        const temp = N.num(d.temp);
        const signs = [].concat(d.favSigns || [], d.ktSigns || [], d.dpSigns || []);
        if (kt && d.dressing !== 'ok') signs.push('Pansement ' + d.dressing);
        const rec = { id: N.uid(), date: N.today(), ts: Date.now(), thrill: fav ? d.thrill === 'yes' : null, signs, note: d.note || '' };
        if (kt) { rec.temp = temp; rec.dressing = d.dressing; }
        S().access = S().access.filter((x) => x.date !== rec.date);
        S().access.push(rec);
        if (temp != null) S().vitals.push({ id: N.uid(), ts: rec.ts, temp });
        N.save();
        const ktSet = [].concat(d.ktSigns || []);
        if (kt && ((temp != null && temp >= 38) || ktSet.includes('Frissons'))) A.urgentCatheter(N.t('⚠️ Fièvre avec un cathéter'), N.isMg() ? N.t('FIEVRE_KT') : '<b>Fièvre ou frissons avec un cathéter = risque d\'infection grave du sang.</b> Appelez votre centre de dialyse <b>maintenant</b> ou allez aux urgences de l\'hôpital, même la nuit. Ne prenez pas d\'antibiotique de vous-même.');
        else if (kt && (ktSet.includes('Saignement') || ktSet.includes('Cathéter qui a bougé'))) A.urgentCatheter(N.t('⚠️ Cathéter'), N.isMg() ? N.t('SAIGNE_KT') : 'Si le cathéter saigne ou est sorti : allongez-vous, <b>appuyez fermement</b> avec une compresse propre, et faites-vous conduire à l\'hôpital. S\'il a seulement bougé, ne le repoussez pas : appelez le centre aujourd\'hui.');
        else if (fav && !rec.thrill) A.urgentCatheter(N.t('⚠️ Urgence fistule'), N.isMg() ? N.t('THRILL_KO') : '<b>Une fistule sans frémissement peut être bouchée.</b> Appelez votre centre de dialyse <b>immédiatement</b>, même la nuit ou le week-end. Plus la prise en charge est rapide, plus elle a de chances d\'être sauvée.');
        else if (signs.length) N.toast(N.t(kt && d.dressing !== 'ok' ? 'Pansement à refaire au centre aujourd\'hui : couvrez-le d\'une compresse propre en attendant.' : 'Signes notés : parlez-en à l\'équipe, ou appelez le centre si ça s\'aggrave.'), 'warn');
        else N.toast(N.t('Contrôle enregistré : tout va bien 👍'), 'ok');
        after && after();
      }
    });
  };

  A.openJournal = function (after) {
    const scale = (name, label, lo, hi) => `<fieldset class="scale"><legend>${label}</legend><div class="scale-row">
      ${[1, 2, 3, 4, 5].map((i) => `<label><input type="radio" name="${name}" value="${i}"><span>${i}</span></label>`).join('')}</div>
      <div class="scale-legend"><span>${lo}</span><span>${hi}</span></div></fieldset>`;
    const tt = N.t;
    N.modal(tt('Comment allez-vous ?'), `
      ${scale('energy', tt('Énergie'), tt('Épuisé(e)'), tt('En forme'))}
      ${scale('mood', tt('Moral'), tt('Très bas'), tt('Très bon'))}
      ${scale('sleep', tt('Sommeil'), tt('Très mauvais'), tt('Très bon'))}
      ${scale('itch', tt('Démangeaisons'), tt('Aucune'), tt('Insupportables'))}
      <fieldset><legend>${N.t('Symptômes')}</legend><div class="chips-check">
        ${D.symptoms.map((s) => `<label class="chip-check"><input type="checkbox" name="symptoms" value="${e(s)}"><span>${e(N.t(s))}</span></label>`).join('')}
      </div></fieldset>
      <label>${N.t('Note libre')}<textarea name="note" rows="2" placeholder="${N.t('Ce que vous voulez dire à l\'équipe…')}"></textarea></label>`, {
      noAutofocus: true,
      onSubmit(d) {
        const j = { id: N.uid(), ts: Date.now(), symptoms: [].concat(d.symptoms || []), note: d.note || '' };
        ['energy', 'mood', 'sleep', 'itch'].forEach((k) => { if (d[k]) j[k] = +d[k]; });
        S().journal.push(j); N.save();
        if (j.symptoms.includes('Essoufflement') || j.symptoms.includes('Palpitations') || j.symptoms.includes('Faiblesse musculaire')) {
          N.toast(N.t('Essoufflement, palpitations ou faiblesse musculaire peuvent être des signes d\'urgence : consultez la page Urgence.'), 'danger');
        } else N.toast(N.t('Journal enregistré'), 'ok');
        after && after();
      }
    });
  };

  // ================= Alertes =================
  A.alerts = function () {
    const s = S(), p = s.profile, k = N.today(), now = new Date(), out = [];
    if (!N.num(p.dryWeight)) out.push({ lvl: 'info', t: 'Renseignez votre poids sec (poids cible) dans les paramètres.', go: '#/parametres' });
    const acc = s.access.find((a) => a.date === k);
    if (N.hasFistula() && acc && acc.thrill === false) out.push({ lvl: 'danger', t: 'Pas de frémissement signalé sur la fistule : appelez votre centre immédiatement.', go: '#/urgence' });
    if (N.hasCatheter() && acc && acc.temp != null && acc.temp >= 38) out.push({ lvl: 'danger', t: N.isMg() ? `Tazo (${N.fmt(acc.temp, 1)} °C) misy katetera : antsoy ankehitriny ny ivon-toerana.` : `Fièvre (${N.fmt(acc.temp, 1)} °C) avec un cathéter : appelez votre centre maintenant.`, go: '#/urgence' });
    if (N.hasCatheter() && acc && acc.dressing && acc.dressing !== 'ok') out.push({ lvl: 'warn', t: `Pansement du cathéter ${acc.dressing} : à faire refaire au centre aujourd'hui.`, go: '#/acces' });
    if ((N.hasFistula() || N.hasCatheter()) && !acc) out.push({ lvl: 'warn', t: N.hasCatheter() ? (N.hasFistula() ? 'Contrôle du jour à faire : cathéter (pansement, température) et fistule.' : 'Contrôle du cathéter à faire : pansement et température.') : 'Contrôle quotidien de la fistule à faire.', act: 'access' });
    if (!s.settings.emergencyNumber && !p.centrePhone) out.push({ lvl: 'info', t: 'Ajoutez le numéro de votre centre de dialyse et celui des urgences.', go: '#/parametres' });
    const g = N.interdialyticGain();
    if (g && g.gain > N.gainThreshold()) out.push({ lvl: g.gain > N.gainThreshold() * 1.3 ? 'danger' : 'warn', t: N.isMg() ? `Nitombo ${N.fmt(g.gain, 1)} kg ny lanja hatramin'ny dialyse farany (fetra ${N.fmt(N.gainThreshold(), 1)} kg).` : `Prise de poids de ${N.fmt(g.gain, 1)} kg depuis la dernière séance (seuil ${N.fmt(N.gainThreshold(), 1)} kg).`, go: '#/eau' });
    const f = N.fluidsOn(k), lim = N.fluidLimit();
    if (f >= lim) out.push({ lvl: 'danger', t: N.isMg() ? `Nihoatra ny fetran'ny rano : ${N.fmt(f)} / ${N.fmt(lim)} ml.` : `Limite hydrique dépassée : ${N.fmt(f)} / ${N.fmt(lim)} ml.`, go: '#/eau' });
    else if (f >= lim * 0.8) out.push({ lvl: 'warn', t: N.isMg() ? `Efa akaiky ny fetran'ny rano (${N.fmt(f)} / ${N.fmt(lim)} ml).` : `Vous approchez de votre limite hydrique (${N.fmt(f)} / ${N.fmt(lim)} ml).`, go: '#/eau' });
    const nu = N.nutrientsOn(k);
    if (nu.k > N.num(p.kLimit)) out.push({ lvl: 'warn', t: `Potassium du jour au-dessus de votre limite (${N.fmt(nu.k)} mg).`, go: '#/repas' });
    const lk = N.latestLab('k');
    if (lk && (Date.now() - N.fromKey(lk.date)) < 45 * N.DAY && N.labStatus(D.labs[0], lk.v) === 'high') out.push({ lvl: 'danger', t: N.isMg() ? `Ambony ny potassium tamin'ny fitiliana farany (${N.fmt(lk.v, 1)} mmol/L) : mitandrema tsara amin'ny sakafo.` : `Dernier potassium sanguin élevé (${N.fmt(lk.v, 1)} mmol/L) : soyez très vigilant(e) avec l'alimentation.`, go: '#/analyses' });
    const nowHM = N.hm(new Date(now - 30 * 60000));
    const late = N.medsForDay(now).filter((x) => x.time < nowHM && !N.taken(k, x.slot));
    if (late.length) out.push({ lvl: 'warn', t: N.isMg() ? `Fanafody ${late.length} mbola tsy voamarika androany.` : `${late.length} prise(s) de médicament non cochée(s) aujourd'hui.`, go: '#/traitements' });
    s.meds.filter((m) => !m.paused && N.num(m.stock) != null && N.num(m.stock) <= stockThreshold(m)).forEach((m) => out.push({ lvl: 'warn', t: N.isMg() ? `Efa ho lany : ${m.name} (${N.fmt(m.stock)} sisa).` : `Stock bas : ${m.name} (${N.fmt(m.stock)} restant(s)).`, go: '#/traitements' }));
    s.meds.filter((m) => m.renewal && (N.fromKey(m.renewal) - now) < 10 * N.DAY).forEach((m) => out.push({ lvl: 'info', t: N.isMg() ? `Ordonnance tokony havaozina : ${m.name} (${N.fmtDate(m.renewal)}).` : `Ordonnance à renouveler pour ${m.name} (${N.fmtDate(m.renewal)}).`, go: '#/traitements' }));
    if (!N.isHD() && s.exchanges.some((x) => N.dkey(x.ts) === k && x.aspect === 'trouble')) out.push({ lvl: 'danger', t: 'Liquide de dialyse trouble aujourd\'hui : appelez votre centre (risque de péritonite).', go: '#/urgence' });
    const lastJ = s.journal.slice().sort((a, b) => b.ts - a.ts).slice(0, 3);
    if (lastJ.length === 3 && lastJ.every((j) => j.mood && j.mood <= 2)) out.push({ lvl: 'info', t: 'Votre moral semble bas ces derniers jours. Vous n\'êtes pas seul(e) : parlez-en à l\'équipe ou à un proche.', go: '#/demarches' });
    const soon = s.appts.filter((a) => a.ts > Date.now() && a.ts - Date.now() < 2 * N.DAY).sort((a, b) => a.ts - b.ts)[0];
    if (soon) out.push({ lvl: 'info', t: `Rendez-vous : ${soon.title}, ${N.fmtLong(soon.ts)} à ${N.hm(soon.ts)}.`, go: '#/rdv' });
    return out;
  };
  A.alertsHtml = (list) => (list = list.map((a) => Object.assign({}, a, { t: N.t(a.t) })), list.length) ? `<div class="alerts">${list.map((a) => `<${a.go ? `a href="${a.go}"` : `button type="button" data-act="${a.act}"`} class="alert ${a.lvl}"><span class="alert-ico" aria-hidden="true">${a.lvl === 'danger' ? '⛔' : a.lvl === 'warn' ? '⚠️' : 'ℹ️'}</span><span>${e(a.t)}</span><span class="chev" aria-hidden="true">›</span></${a.go ? 'a' : 'button'}>`).join('')}</div>` : '';

  A.medListHtml = function (key, items, compact) {
    if (!items.length) return `<p class="empty">${key === N.today() ? N.t('Aucun médicament prévu aujourd\'hui.') : 'Aucun médicament prévu ce jour.'} <a href="#/traitements">${N.t('Ajouter mes traitements')}</a></p>`;
    return `<ul class="med-list">${items.map((x) => {
      const t = N.taken(key, x.slot);
      return `<li class="med-item ${t ? 'done' : ''}"><button type="button" class="check" data-take="${e(x.slot)}" data-key="${key}" aria-pressed="${!!t}" aria-label="${t ? 'Annuler la prise de' : 'Marquer comme pris :'} ${e(x.med.name)} à ${x.time}">${t ? '✓' : ''}</button>
        <div class="med-main"><span class="med-time">${x.time}</span><b>${e(x.med.name)}</b> <span class="muted">${e(x.med.dose || '')}</span>
        ${compact ? '' : `<div class="tags">${x.med.withMeals ? `<span class="tag">🍽️ ${N.t('pendant le repas')}</span>` : ''}${x.med.note ? `<span class="tag">${e(x.med.note)}</span>` : ''}${t ? `<span class="tag ok">${N.t('pris à')} ${N.hm(t)}</span>` : ''}</div>`}</div></li>`;
    }).join('')}</ul>`;
  };

  function bindCommon(root, rerender) {
    root.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-fluid],[data-take],[data-act]');
      if (!b) return;
      if (b.dataset.fluid) { A.addFluid(b.dataset.fluid, b.dataset.label); rerender(); }
      else if (b.dataset.take) { A.toggleMed(b.dataset.key, b.dataset.take); rerender(); }
      else if (b.dataset.act === 'access') A.openAccessCheck(rerender);
      else if (b.dataset.act === 'vitals') A.openVitals(rerender);
      else if (b.dataset.act === 'journal') A.openJournal(rerender);
      else if (b.dataset.act === 'session') NCA.openSession && NCA.openSession(null, rerender);
      else if (b.dataset.act === 'fluid-custom') A.customFluid(rerender);
    });
  }
  A.bindCommon = bindCommon;

  A.customFluid = function (after) {
    N.modal(N.t('Ajouter une boisson'), `<div class="grid2"><label>${N.t('Volume (ml)')}<input name="ml" inputmode="numeric" required placeholder="120"></label>
      <label>${N.t('Description')}<input name="label" placeholder="ex. thé, médicaments…"></label></div>
      <p class="hint">Repères : une gorgée ≈ 30 ml · un verre ≈ 150 ml · une tasse ≈ 200 ml · un bol ≈ 300 ml · un glaçon ≈ 15 ml.</p>`, {
      onSubmit(d) { if (!(N.num(d.ml) > 0)) { N.toast('Indiquez un volume.', 'warn'); return false; } A.addFluid(d.ml, d.label || 'Boisson'); after && after(); }
    });
  };

  const DAYS_MG = ['Alahady', 'Alatsinainy', 'Talata', 'Alarobia', 'Alakamisy', 'Zoma', 'Asabotsy'];
  // ================= ACCUEIL =================
  V.accueil = {
    title: 'Accueil',
    render() {
      const s = S(), p = s.profile, now = new Date(), k = N.today();
      const ns = N.nextSession(now);
      let sess = '';
      if (!N.isHD()) sess = `<span class="pill">${N.t('Dialyse péritonéale')}</span>`;
      else if (N.isDialysisDay(now) && ns && N.dkey(ns) === k) sess = `<span class="pill strong">🏥 ${N.t('Séance aujourd\'hui à')} ${N.hm(ns)}</span>`;
      else if (N.isDialysisDay(now)) sess = `<span class="pill strong">🏥 ${N.t('Jour de dialyse')}</span>`;
      else sess = `<span class="pill">${N.t('Jour sans dialyse')}</span>`;
      let countdown = '';
      if (ns) {
        const h = Math.floor((ns - now) / 3600000), m = Math.floor(((ns - now) % 3600000) / 60000);
        countdown = `<p class="hero-sub">${N.t('Prochaine séance :')} <b>${(N.isMg() ? DAYS_MG : N.DAYS)[ns.getDay()].toLowerCase()} ${N.hm(ns)}</b> · ${N.t('dans')} ${h >= 24 ? Math.floor(h / 24) + ' j ' + (h % 24) + ' h' : h + ' h ' + N.pad(m)}</p>`;
      }
      const f = N.fluidsOn(k), lim = N.fluidLimit(), nu = N.nutrientsOn(k);
      const dw = N.num(p.dryWeight), lw = N.latestWeight(), g = N.interdialyticGain();
      const meds = N.medsForDay(now);
      const left = meds.filter((x) => !N.taken(k, x.slot));
      const protTarget = dw ? Math.round(dw * (N.num(p.proteinTarget) || 1.2)) : null;
      const hour = now.getHours();
      const hello = S().settings.country === 'MG' ? 'Manao ahoana' : hour < 5 ? 'Bonne nuit' : hour < 18 ? 'Bonjour' : 'Bonsoir';
      return `
      <section class="hero">
        <p class="hero-date">${e(N.fmtLong(now))}</p>
        <h1>${hello}${p.name ? ' ' + e(p.name) : ''} 👋</h1>
        <div class="hero-pills">${sess}</div>${countdown}
      </section>
      ${A.alertsHtml(A.alerts())}
      <div class="cards">
        <section class="card">
          <header class="card-head"><h2>💧 ${N.t('Boissons du jour')}</h2><a href="#/eau" class="link">${N.t('Détail')} ›</a></header>
          <div class="fluid-row">${N.ring(f, lim, 'Boissons du jour', 'sur ' + N.fmt(lim) + ' ml')}
            <div class="fluid-info"><p class="big-num ${f > lim ? 'txt-danger' : ''}">${f > lim ? '+' + N.fmt(f - lim) + ' ml' : N.fmt(lim - f) + ' ml'}</p><p class="muted">${f > lim ? N.t('au-delà de votre limite') : N.t('encore possibles aujourd\'hui')}</p></div></div>
          <div class="quick">${s.settings.containers.map((ml) => `<button class="btn soft" data-fluid="${ml}" data-label="${ml <= 30 ? 'Gorgée' : ml <= 160 ? 'Verre' : ml <= 220 ? 'Tasse' : 'Bouteille'}">+${ml} ml</button>`).join('')}<button class="btn soft" data-act="fluid-custom">${N.t('Autre')}</button></div>
        </section>
        <section class="card">
          <header class="card-head"><h2>💊 ${N.t('Médicaments')}</h2><a href="#/traitements" class="link">${N.t('Tout voir')} ›</a></header>
          ${meds.length ? `<p class="muted">${meds.length - left.length} / ${meds.length} ${N.t('prise(s) faite(s)')}</p>` : ''}
          ${A.medListHtml(k, left.slice(0, 4).length ? left.slice(0, 4) : meds.slice(-2), true)}
          ${meds.length && !left.length ? `<p class="ok-msg">✓ ${N.t('Toutes les prises du jour sont faites. Bravo !')}</p>` : ''}
        </section>
        <section class="card">
          <header class="card-head"><h2>🍽️ ${N.t('Alimentation')}</h2><a href="#/repas" class="link">${N.t('Ajouter')} ›</a></header>
          ${N.bar('Potassium', nu.k, N.num(p.kLimit), 'mg')}
          ${N.bar('Phosphore', nu.p, N.num(p.pLimit), 'mg')}
          ${N.bar(N.t('Sodium (sel)'), nu.na, N.num(p.naLimit), 'mg')}
          ${protTarget ? `<div class="meter info"><div class="meter-top"><span>${N.t('Protéines (objectif à atteindre)')}</span><span><b>${N.fmt(nu.pr)}</b> / ${protTarget} g</span></div><div class="meter-track"><div class="meter-fill" style="width:${Math.min(nu.pr / protTarget * 100, 100)}%"></div></div></div>` : ''}
        </section>
        <section class="card">
          <header class="card-head"><h2>⚖️ ${N.t('Poids')}</h2><a href="#/suivi" class="link">${N.t('Courbes')} ›</a></header>
          <div class="stats">
            <div class="stat"><span>${N.t('Dernier poids')}</span><b>${lw ? N.fmt(lw.w, 1) + ' kg' : '—'}</b><small>${lw ? N.fmtDate(lw.ts, { day: 'numeric', month: 'short' }) : ''}</small></div>
            <div class="stat"><span>${N.t('Poids sec')}</span><b>${dw ? N.fmt(dw, 1) + ' kg' : '—'}</b></div>
            <div class="stat ${g && g.gain > N.gainThreshold() ? 'bad' : ''}"><span>${N.t('Depuis la séance')}</span><b>${g ? (g.gain > 0 ? '+' : '') + N.fmt(g.gain, 1) + ' kg' : '—'}</b><small>${N.t('seuil')} ${N.fmt(N.gainThreshold(), 1)} kg</small></div>
          </div>
          <button class="btn primary block" data-act="vitals">${N.t('Me peser / prendre ma tension')}</button>
        </section>
      </div>
      <section class="card">
        <h2 class="sr-only">${N.t('Actions rapides')}</h2>
        <div class="tiles">
          <button class="tile" data-act="session"><span>🏥</span>${N.t(N.isHD() ? 'Noter ma séance' : 'Noter un échange')}</button>
          <button class="tile" data-act="access"><span>${N.hasCatheter() ? '🩹' : '✋'}</span>${N.t(N.hasCatheter() ? 'Contrôler mon cathéter' : 'Contrôler ma fistule')}</button>
          <button class="tile" data-act="journal"><span>📝</span>${N.t('Mon ressenti')}</button>
          <a class="tile" href="#/analyses"><span>🧪</span>${N.t('Mes analyses')}</a>
          <a class="tile" href="#/depenses"><span>💰</span>${N.t('Dépenses')}</a>
          <a class="tile danger" href="#/urgence"><span>🚑</span>${N.t('Urgence')}</a>
        </div>
      </section>`;
    },
    mount(root, rerender) { bindCommon(root, rerender); }
  };

  // ================= EAU =================
  const TIPS = ['Sucez un glaçon (≈ 15 ml) plutôt que de boire un verre.', 'Utilisez de petits verres et buvez à petites gorgées.', 'Le sel donne soif : réduire le sel est le meilleur moyen d\'avoir moins soif.',
    'Bonbons acidulés ou chewing-gum sans sucre : ils font saliver.', 'Rincez-vous la bouche sans avaler, utilisez un brumisateur.', 'Gardez de l\'eau pour vos médicaments : prenez-les pendant le repas avec la boisson du repas.',
    'Congelez des quartiers de citron ou des grains de raisin pour vous rafraîchir.', 'Diabète : une glycémie élevée augmente la soif.'];
  V.eau = {
    title: 'Boissons',
    render() {
      const s = S(), k = N.today(), f = N.fluidsOn(k), lim = N.fluidLimit();
      const list = N.onDay(s.fluids, k).sort((a, b) => b.ts - a.ts);
      const days = [];
      for (let i = 6; i >= 0; i--) { const d = new Date(Date.now() - i * N.DAY); const v = N.fluidsOn(N.dkey(d)); days.push({ label: N.DAYS_S[d.getDay()], value: v, cls: v > lim ? 'over' : '' }); }
      const g = N.interdialyticGain();
      const tip = TIPS[new Date().getDate() % TIPS.length];
      return `
      <div class="cards">
        <section class="card center">
          <h2>${N.t('Aujourd\'hui')}</h2>
          ${N.ring(f, lim, 'Boissons du jour', 'sur ' + N.fmt(lim) + ' ml')}
          <p class="big-num ${f > lim ? 'txt-danger' : ''}">${f > lim ? N.t('Dépassement de') + ' ' + N.fmt(f - lim) + ' ml' : N.t('Reste') + ' ' + N.fmt(lim - f) + ' ml'}</p>
          <div class="quick big">
            <button class="btn soft" data-fluid="15" data-label="Glaçon">🧊 ${N.t('Glaçon')}<small>15 ml</small></button>
            ${s.settings.containers.map((ml) => `<button class="btn soft" data-fluid="${ml}" data-label="${ml <= 30 ? 'Gorgée' : ml <= 160 ? 'Verre' : ml <= 220 ? 'Tasse' : 'Bouteille'}">${ml <= 30 ? '👄 ' + N.t('Gorgée') : ml <= 160 ? '🥛 ' + N.t('Verre') : ml <= 220 ? '☕ ' + N.t('Tasse') : '🧴 ' + N.t('Bouteille')}<small>${ml} ml</small></button>`).join('')}
            <button class="btn soft" data-act="fluid-custom">✏️ ${N.t('Autre')}<small>${N.t('volume libre')}</small></button>
          </div>
        </section>
        <section class="card">
          <h2>${N.t('Détail du jour')}</h2>
          ${list.length ? `<ul class="rows">${list.map((x) => `<li><span class="muted">${N.hm(x.ts)}</span><span class="grow">${e(x.label)}</span><b>${N.fmt(x.ml)} ml</b><button class="icon-btn" data-del="${x.id}" aria-label="Supprimer ${e(x.label)} ${x.ml} ml">🗑️</button></li>`).join('')}</ul>` : `<p class="empty">${N.t('Rien d\'enregistré pour l\'instant.')}</p>`}
          <p class="hint">Limite : <b>${N.fmt(lim)} ml/jour</b>. ${S().settings.countLiquidFoods ? 'Les aliments liquides (soupe, lait, yaourt, glace) ajoutés dans Repas sont comptés automatiquement.' : ''}</p>
        </section>
        <section class="card">
          <h2>${N.t('7 derniers jours')}</h2>
          ${N.barsChart(days, lim, { title: 'Boissons des 7 derniers jours en ml, limite ' + lim + ' ml' })}
          <p class="hint">${N.t('La ligne pointillée représente votre limite.')}</p>
          ${N.isHD() && S().profile.days.length && S().profile.days.length < 3 ? '<p class="alert warn"><span>⚠️</span><span>Avec <b>2 séances par semaine</b>, l\'eau s\'accumule plus longtemps : respectez votre limite encore plus strictement, surtout avant la plus longue période sans dialyse.</span></p>' : ''}
          ${g ? `<p>${N.t('Prise de poids depuis la dernière séance :')} <b class="${g.gain > N.gainThreshold() ? 'txt-danger' : ''}">${g.gain > 0 ? '+' : ''}${N.fmt(g.gain, 1)} kg</b> (seuil ${N.fmt(N.gainThreshold(), 1)} kg).</p>` : ''}
        </section>
        <section class="card tip-card">
          <h2>💡 ${N.t('Astuce contre la soif')}</h2>
          <p class="lead">${e(N.t(tip))}</p>
          <details><summary>${N.t('Toutes les astuces')}</summary><ul>${TIPS.map((t) => `<li>${e(N.t(t))}</li>`).join('')}</ul></details>
        </section>
      </div>`;
    },
    mount(root, rerender) {
      bindCommon(root, rerender);
      root.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-del]'); if (!b) return;
        S().fluids = S().fluids.filter((x) => x.id !== b.dataset.del); N.save(); rerender();
      });
    }
  };

  // ================= REPAS =================
  const LEVELS = { k: [150, 300], p: [100, 200], na: [200, 500] };
  const lvl = (n, v) => (v < LEVELS[n][0] ? 'low' : v <= LEVELS[n][1] ? 'mid' : 'high');
  const LVL_TXT = { low: 'bas', mid: 'modéré', high: 'élevé' };
  const per = (f, g) => ({ k: f.k * g / 100, p: f.p * g / 100, na: f.na * g / 100, pr: f.pr * g / 100, w: (f.w || 0) * g / 100 });
  const allFoods = () => D.foods.concat(S().customFoods.map((c) => Object.assign({ c: 'Mes aliments', custom: true }, c)));
  const badges = (v) => `<span class="badges">${['k', 'p', 'na'].map((n) => { const l = lvl(n, v[n]); return `<span class="nb ${l}" title="${{ k: 'Potassium', p: 'Phosphore', na: 'Sodium' }[n]} ${LVL_TXT[l]}">${{ k: 'K', p: 'P', na: 'Na' }[n]}<i class="sr-only"> ${LVL_TXT[l]}</i></span>`; }).join('')}</span>`;
  const MEALS = ['Petit-déjeuner', 'Déjeuner', 'Collation', 'Dîner'];
  const mealOfHour = (h) => (h < 10.5 ? 0 : h < 15 ? 1 : h < 18 ? 2 : 3);
  let mealDay = null, foodQuery = '', foodCat = 'Tous';

  function openFood(food, rerender) {
    const liquidDefault = food.liquid && S().settings.countLiquidFoods;
    const dayKey = mealDay || N.today();
    N.modal(food.n, `
      ${food.danger ? `<p class="alert danger"><span>⛔</span><span>${e(food.tip)}</span></p>` : food.tip ? `<p class="alert info"><span>💡</span><span>${e(food.tip)}</span></p>` : ''}
      <div class="grid2">
        <label>Quantité (${food.liquid ? 'ml' : 'g'})<input name="grams" inputmode="numeric" value="${food.por}" required></label>
        <label>Repas<select name="meal">${MEALS.map((m, i) => `<option value="${m}" ${i === mealOfHour(new Date().getHours() + new Date().getMinutes() / 60) ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
      </div>
      <div class="food-calc" id="food-calc"></div>
      ${food.liquid ? `<label class="check-line"><input type="checkbox" name="asFluid" ${liquidDefault ? 'checked' : ''}> Compter aussi dans mes boissons</label>` : ''}
      <p class="hint">Valeurs indicatives (tables de composition usuelles). Elles varient selon les produits et la cuisson.</p>`, {
      submitLabel: 'Ajouter',
      onOpen(dlg) {
        const inp = dlg.querySelector('[name=grams]'), out = dlg.querySelector('#food-calc');
        const upd = () => { const v = per(food, N.num(inp.value) || 0); out.innerHTML = `<div class="calc"><span>Potassium<b>${N.fmt(v.k)} mg</b></span><span>Phosphore<b>${N.fmt(v.p)} mg</b></span><span>Sodium<b>${N.fmt(v.na)} mg</b></span><span>Protéines<b>${N.fmt(v.pr, 1)} g</b></span></div>${badges(v)}`; };
        inp.addEventListener('input', upd); upd();
      },
      onSubmit(d) {
        const g = N.num(d.grams); if (!(g > 0)) { N.toast('Indiquez une quantité.', 'warn'); return false; }
        const v = per(food, g);
        const base = N.fromKey(dayKey), now = new Date();
        base.setHours(now.getHours(), now.getMinutes());
        const m = { id: N.uid(), ts: base.getTime(), foodId: food.id, name: food.n, grams: g, meal: d.meal, k: Math.round(v.k), p: Math.round(v.p), na: Math.round(v.na), pr: +v.pr.toFixed(1) };
        S().meals.push(m);
        if (d.asFluid) S().fluids.push({ id: N.uid(), ts: m.ts, ml: Math.round(g * (food.w || 100) / 100), label: food.n, mealId: m.id });
        N.save();
        const lim = S().profile;
        const tot = N.nutrientsOn(dayKey);
        if (food.danger) N.toast('Attention : aliment dangereux pour vous.', 'danger');
        else if (tot.k > N.num(lim.kLimit)) N.toast('Limite de potassium dépassée pour la journée.', 'warn');
        else N.toast(food.n + ' ajouté', 'ok');
        const binder = S().meds.find((x) => x.category === 'Chélateur du phosphore' && !x.paused);
        if (binder && d.meal !== 'Collation' && dayKey === N.today()) setTimeout(() => N.toast(`🍽️ N'oubliez pas ${binder.name} pendant ce repas.`, 'info'), 900);
        rerender();
      }
    });
  }

  V.repas = {
    title: 'Repas',
    render() {
      const s = S(), p = s.profile, k = mealDay || N.today();
      const nu = N.nutrientsOn(k), dw = N.num(p.dryWeight), prot = dw ? Math.round(dw * (N.num(p.proteinTarget) || 1.2)) : null;
      const entries = N.onDay(s.meals, k);
      const binder = s.meds.find((x) => x.category === 'Chélateur du phosphore' && !x.paused);
      const cats = ['Tous'].concat([...new Set(allFoods().map((f) => f.c))]);
      return `
      <div class="day-nav"><button class="icon-btn" data-day="-1" aria-label="Jour précédent">‹</button><b>${k === N.today() ? 'Aujourd\'hui' : e(N.fmtLong(N.fromKey(k)))}</b><button class="icon-btn" data-day="1" aria-label="Jour suivant" ${k === N.today() ? 'disabled' : ''}>›</button></div>
      <div class="cards">
        <section class="card">
          <h2>Bilan de la journée</h2>
          ${N.bar('Potassium', nu.k, N.num(p.kLimit), 'mg')}${N.bar('Phosphore', nu.p, N.num(p.pLimit), 'mg')}${N.bar('Sodium', nu.na, N.num(p.naLimit), 'mg')}
          ${prot ? `<div class="meter info"><div class="meter-top"><span>Protéines (objectif)</span><span><b>${N.fmt(nu.pr)}</b> / ${prot} g</span></div><div class="meter-track"><div class="meter-fill" style="width:${Math.min(nu.pr / prot * 100, 100)}%"></div></div></div>` : '<p class="hint">Renseignez votre poids sec pour calculer votre objectif de protéines.</p>'}
          ${binder ? `<p class="alert info"><span>💊</span><span>Prenez <b>${e(binder.name)}</b> <b>pendant</b> chaque repas : pris en dehors du repas, il ne retient pas le phosphore.</span></p>` : ''}
        </section>
        <section class="card">
          <h2>Ajouter un aliment</h2>
          <label class="search"><span class="sr-only">Rechercher un aliment</span><input type="search" id="food-q" placeholder="🔍 Rechercher (ex. riz, banane, fromage…)" value="${e(foodQuery)}" autocomplete="off"></label>
          <div class="chips" role="group" aria-label="Catégories">${cats.map((c) => `<button class="chip ${c === foodCat ? 'on' : ''}" data-cat="${e(c)}" aria-pressed="${c === foodCat}">${e(c)}</button>`).join('')}</div>
          <p class="legend-nb">Teneur par portion (K potassium, P phosphore, Na sel) : <span class="nb low">K</span> basse · <span class="nb mid">K</span> modérée · <span class="nb high">K</span> élevée</p>
          <ul class="food-list" id="food-list"></ul>
          <button class="btn ghost block" id="custom-food">＋ Créer un aliment personnalisé</button>
        </section>
        <section class="card">
          <h2>Repas enregistrés</h2>
          ${entries.length ? MEALS.map((m) => { const it = entries.filter((x) => x.meal === m); return it.length ? `<h3>${m}</h3><ul class="rows">${it.map((x) => `<li><span class="grow">${e(x.name)} <span class="muted">${N.fmt(x.grams)} g</span></span>${badges(x)}<button class="icon-btn" data-delmeal="${x.id}" aria-label="Supprimer ${e(x.name)}">🗑️</button></li>`).join('')}</ul>` : ''; }).join('') : '<p class="empty">Aucun aliment enregistré.</p>'}
        </section>
      </div>`;
    },
    mount(root, rerender) {
      const list = root.querySelector('#food-list'), q = root.querySelector('#food-q');
      const draw = () => {
        const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        const qq = norm(foodQuery.trim());
        const res = allFoods().filter((f) => (foodCat === 'Tous' || f.c === foodCat) && (!qq || norm(f.n).includes(qq)));
        list.innerHTML = res.slice(0, 40).map((f) => { const v = per(f, f.por); return `<li><button class="food ${f.danger ? 'is-danger' : ''}" data-food="${e(f.id)}"><span class="grow"><b>${e(f.n)}</b><small>${f.danger ? '⛔ à ne pas consommer' : `portion ${f.por} ${f.liquid ? 'ml' : 'g'}${f.liquid ? ' · 💧 liquide' : ''}`}</small></span>${badges(v)}<span class="plus" aria-hidden="true">＋</span></button></li>`; }).join('') || '<li class="empty">Aucun résultat. Créez un aliment personnalisé.</li>';
      };
      draw();
      q.addEventListener('input', () => { foodQuery = q.value; draw(); });
      root.addEventListener('click', (ev) => {
        const t = ev.target;
        const c = t.closest('[data-cat]'); if (c) { foodCat = c.dataset.cat; root.querySelectorAll('[data-cat]').forEach((x) => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); }); draw(); return; }
        const f = t.closest('[data-food]'); if (f) { openFood(allFoods().find((x) => x.id === f.dataset.food), rerender); return; }
        const dm = t.closest('[data-delmeal]'); if (dm) { S().meals = S().meals.filter((x) => x.id !== dm.dataset.delmeal); S().fluids = S().fluids.filter((x) => x.mealId !== dm.dataset.delmeal); N.save(); rerender(); return; }
        const dn = t.closest('[data-day]'); if (dn) { const cur = N.fromKey(mealDay || N.today()); cur.setDate(cur.getDate() + (+dn.dataset.day)); const nk = N.dkey(cur); mealDay = nk >= N.today() ? null : nk; rerender(); return; }
        if (t.closest('#custom-food')) {
          N.modal('Aliment personnalisé', `<label>Nom<input name="n" required></label>
            <p class="hint">Valeurs pour 100 g (voir l'étiquette ou demandez à la diététicienne).</p>
            <div class="grid2"><label>Potassium (mg)<input name="k" inputmode="decimal" value="0"></label><label>Phosphore (mg)<input name="p" inputmode="decimal" value="0"></label>
            <label>Sodium (mg)<input name="na" inputmode="decimal" value="0"></label><label>Protéines (g)<input name="pr" inputmode="decimal" value="0"></label>
            <label>Portion habituelle (g)<input name="por" inputmode="numeric" value="100"></label><label class="check-line"><input type="checkbox" name="liquid"> Liquide (compte comme boisson)</label></div>`, {
            onSubmit(d) {
              if (!d.n) { N.toast('Donnez un nom.', 'warn'); return false; }
              S().customFoods.push({ id: 'c_' + N.uid(), n: d.n, k: N.num(d.k) || 0, p: N.num(d.p) || 0, na: N.num(d.na) || 0, pr: N.num(d.pr) || 0, por: N.num(d.por) || 100, liquid: !!d.liquid, w: d.liquid ? 95 : 50 });
              N.save(); foodCat = 'Mes aliments'; rerender();
            }
          });
        }
      });
    }
  };

  // ================= TRAITEMENTS =================
  function medForm(med, rerender) {
    const m = med || { times: ['08:00'], when: 'all', perDose: 1 };
    const t = (m.times || []).concat(['', '', '', '']).slice(0, 4);
    N.modal(med ? 'Modifier le médicament' : 'Nouveau médicament', `
      <label>Nom du médicament<input name="name" value="${e(m.name || '')}" required placeholder="ex. Carbonate de calcium"></label>
      <div class="grid2">
        <label>Dose<input name="dose" value="${e(m.dose || '')}" placeholder="ex. 1 comprimé 500 mg"></label>
        <label>Catégorie<select name="category">${D.medCategories.map((c) => `<option ${c === m.category ? 'selected' : ''}>${e(c)}</option>`).join('')}</select></label>
      </div>
      <fieldset><legend>Heures de prise</legend><div class="grid4">${t.map((x, i) => `<input type="time" name="t${i}" value="${e(x)}" aria-label="Heure de prise ${i + 1}">`).join('')}</div></fieldset>
      <label>Quels jours ?<select name="when">
        <option value="all" ${m.when === 'all' ? 'selected' : ''}>Tous les jours</option>
        <option value="dialysis" ${m.when === 'dialysis' ? 'selected' : ''}>Jours de dialyse uniquement</option>
        <option value="nondialysis" ${m.when === 'nondialysis' ? 'selected' : ''}>Jours sans dialyse uniquement</option></select></label>
      <label class="check-line"><input type="checkbox" name="withMeals" ${m.withMeals ? 'checked' : ''}> À prendre pendant le repas (chélateurs…)</label>
      <div class="grid2">
        <label>Stock actuel (unités)<input name="stock" inputmode="numeric" value="${e(m.stock != null ? m.stock : '')}" placeholder="facultatif"></label>
        <label>Unités par prise<input name="perDose" inputmode="decimal" value="${e(m.perDose || 1)}"></label>
        <label>Renouvellement d'ordonnance<input type="date" name="renewal" value="${e(m.renewal || '')}"></label>
        <label>Consigne<input name="note" value="${e(m.note || '')}" placeholder="ex. après la séance"></label>
      </div>`, {
      extra: med ? '<button type="button" class="btn ghost danger-txt" id="del-med">Supprimer</button>' : '',
      onOpen(dlg) {
        const del = dlg.querySelector('#del-med');
        if (del) del.addEventListener('click', () => { dlg.close(); N.confirmDlg(`Supprimer ${m.name} ?`, () => { S().meds = S().meds.filter((x) => x.id !== m.id); N.save(); rerender(); }, 'Supprimer'); });
      },
      onSubmit(d) {
        if (!d.name) { N.toast('Indiquez le nom.', 'warn'); return false; }
        const times = [d.t0, d.t1, d.t2, d.t3].filter(Boolean).sort();
        if (!times.length) { N.toast('Indiquez au moins une heure de prise.', 'warn'); return false; }
        const obj = { id: m.id || N.uid(), name: d.name, dose: d.dose, category: d.category, times: [...new Set(times)], when: d.when, withMeals: !!d.withMeals, stock: N.num(d.stock), perDose: N.num(d.perDose) || 1, renewal: d.renewal, note: d.note, paused: m.paused || false };
        if (med) Object.assign(med, obj); else S().meds.push(obj);
        N.save(); rerender(); N.toast('Traitement enregistré', 'ok');
      }
    });
  }
  A.medForm = medForm;

  V.traitements = {
    title: 'Traitements',
    render() {
      const s = S(), k = N.today(), items = N.medsForDay(new Date());
      const adh = N.adherence(7);
      const groups = {};
      items.forEach((x) => { (groups[x.time] = groups[x.time] || []).push(x); });
      return `
      <div class="cards">
        <section class="card">
          <header class="card-head"><h2>${N.t('Aujourd\'hui')} · ${N.t(N.isDialysisDay(new Date()) && N.isHD() ? 'jour de dialyse' : 'jour sans dialyse')}</h2>${adh != null ? `<span class="pill ${adh >= 90 ? 'ok' : adh >= 70 ? 'warn' : 'danger'}">Observance 7 j : ${adh} %</span>` : ''}</header>
          ${Object.keys(groups).length ? Object.keys(groups).map((t) => `<h3 class="time-h">${t}</h3>${A.medListHtml(k, groups[t])}`).join('') : A.medListHtml(k, [])}
        </section>
        <section class="card">
          <header class="card-head"><h2>${N.t('Mes médicaments')}</h2><button class="btn primary" id="add-med">＋ Ajouter</button></header>
          ${s.meds.length ? `<ul class="med-cards">${s.meds.map((m) => {
            const low = N.num(m.stock) != null && N.num(m.stock) <= stockThreshold(m);
            return `<li class="med-card ${m.paused ? 'paused' : ''}"><div class="grow"><b>${e(m.name)}</b> <span class="muted">${e(m.dose || '')}</span>
              <div class="tags"><span class="tag">${e(m.category || '')}</span><span class="tag">⏰ ${(m.times || []).join(' · ')}</span>${m.when !== 'all' ? `<span class="tag">${m.when === 'dialysis' ? 'jours de dialyse' : 'jours sans dialyse'}</span>` : ''}${m.withMeals ? '<span class="tag">🍽️ repas</span>' : ''}
              ${N.num(m.stock) != null ? `<span class="tag ${low ? 'warn' : ''}">📦 ${N.fmt(m.stock)} restant(s)</span>` : ''}${m.renewal ? `<span class="tag">📄 ${N.fmtDate(m.renewal)}</span>` : ''}${m.paused ? '<span class="tag">⏸ en pause</span>' : ''}</div></div>
              <div class="col-actions"><button class="btn small ghost" data-edit="${m.id}">Modifier</button><button class="btn small ghost" data-pause="${m.id}">${m.paused ? 'Reprendre' : 'Pause'}</button></div></li>`;
          }).join('')}</ul>` : '<p class="empty">Ajoutez vos médicaments pour recevoir des rappels et suivre vos prises.</p>'}
          ${s.meds.some((m) => N.num(m.stock) != null) ? '<button class="btn ghost block" id="refill">📦 J\'ai renouvelé mon stock</button>' : ''}
        </section>
        <section class="card warn-card">
          <h2>⚠️ À savoir</h2>
          <ul><li><b>Jamais d'anti-inflammatoires</b> (ibuprofène, aspirine à forte dose…) sans avis du néphrologue.</li>
          <li>Pas de sel de régime au potassium, pas de plantes ni de compléments sans en parler.</li>
          <li>Certains médicaments contre la tension se prennent <b>après</b> la séance : suivez la consigne de l'équipe.</li>
          <li>Les chélateurs du phosphore se prennent <b>au milieu du repas</b>.</li>
          <li>Apportez la liste à jour à chaque consultation (rubrique Rapport).</li></ul>
        </section>
      </div>`;
    },
    mount(root, rerender) {
      bindCommon(root, rerender);
      root.addEventListener('click', (ev) => {
        const t = ev.target;
        if (t.closest('#add-med')) return medForm(null, rerender);
        const ed = t.closest('[data-edit]'); if (ed) return medForm(S().meds.find((m) => m.id === ed.dataset.edit), rerender);
        const pa = t.closest('[data-pause]'); if (pa) { const m = S().meds.find((x) => x.id === pa.dataset.pause); m.paused = !m.paused; N.save(); rerender(); return; }
        if (t.closest('#refill')) {
          const ms = S().meds.filter((m) => N.num(m.stock) != null);
          N.modal('Mise à jour du stock', ms.map((m) => `<label>${e(m.name)} : unités ajoutées<input name="${m.id}" inputmode="numeric" placeholder="0"></label>`).join(''), {
            onSubmit(d) { ms.forEach((m) => { const n = N.num(d[m.id]); if (n) m.stock = N.num(m.stock) + n; }); N.save(); rerender(); N.toast('Stock mis à jour', 'ok'); }
          });
        }
      });
    }
  };
})();
