'use strict';
/* Vues du suivi médical : séances, abord, analyses, suivi, rendez-vous, urgence, voyage, démarches, apprendre, rapport, paramètres. */
(function () {
  const N = NC, V = NCV, A = NCA, D = NC_DATA;
  const S = () => N.state;
  const e = N.esc;

  // ================= SÉANCES =================
  A.openSession = function (existing, after) {
    if (!N.isHD()) return A.openExchange(after);
    const p = S().profile, x = existing || {};
    const inc = x.incidents || [];
    N.modal(existing ? 'Modifier la séance' : N.t('Ma séance de dialyse'), `
      <div class="grid2">
        <label>${N.t('Date')}<input type="date" name="date" value="${e(x.date || N.today())}" required></label>
        <label>${N.t('Heure de début')}<input type="time" name="time" value="${e(x.time || p.sessionTime || '08:00')}"></label>
        <label>${N.t('Poids avant (kg)')}<input name="weightPre" inputmode="decimal" value="${e(x.weightPre ?? '')}"></label>
        <label>${N.t('Poids après (kg)')}<input name="weightPost" inputmode="decimal" value="${e(x.weightPost ?? '')}"></label>
        <label>${N.t('Tension avant')}<span class="pair"><input name="bpPreS" inputmode="numeric" placeholder="sys" value="${e(x.bpPreS ?? '')}" aria-label="Systolique avant"><input name="bpPreD" inputmode="numeric" placeholder="dia" value="${e(x.bpPreD ?? '')}" aria-label="Diastolique avant"></span></label>
        <label>${N.t('Tension après')}<span class="pair"><input name="bpPostS" inputmode="numeric" placeholder="sys" value="${e(x.bpPostS ?? '')}" aria-label="Systolique après"><input name="bpPostD" inputmode="numeric" placeholder="dia" value="${e(x.bpPostD ?? '')}" aria-label="Diastolique après"></span></label>
        <label>${N.t('Durée (min)')}<input name="duration" inputmode="numeric" value="${e(x.duration ?? p.sessionDuration ?? 240)}"></label>
        <label>${N.t('Kt/V (si connu)')}<input name="ktv" inputmode="decimal" value="${e(x.ktv ?? '')}"></label>
      </div>
      <fieldset><legend>${N.t('Incidents pendant ou après la séance')}</legend><div class="chips-check">
        ${D.sessionIncidents.map((s) => `<label class="chip-check"><input type="checkbox" name="incidents" value="${e(s)}" ${inc.includes(s) ? 'checked' : ''}><span>${e(N.t(s))}</span></label>`).join('')}</div></fieldset>
      <label>${N.t('Note')}<textarea name="note" rows="2">${e(x.note || '')}</textarea></label>
      ${!existing ? `<div class="grid2"><label>${N.t('Coût de la séance')}<input name="cost" inputmode="numeric" value="${e(p.sessionCost || '')}" placeholder="facultatif"></label>
      <label class="check-line"><input type="checkbox" name="addCost" ${p.sessionCost ? 'checked' : ''}> ${N.t('Ajouter aux dépenses')}</label></div>` : ''}`, {
      noAutofocus: true,
      extra: existing ? '<button type="button" class="btn ghost danger-txt" id="del-sess">Supprimer</button>' : '',
      onOpen(dlg) { const b = dlg.querySelector('#del-sess'); if (b) b.addEventListener('click', () => { dlg.close(); S().sessions = S().sessions.filter((s) => s.id !== x.id); N.save(); after && after(); }); },
      onSubmit(d) {
        const rec = { id: x.id || N.uid(), date: d.date, time: d.time, incidents: [].concat(d.incidents || []), note: d.note };
        ['weightPre', 'weightPost', 'bpPreS', 'bpPreD', 'bpPostS', 'bpPostD', 'duration', 'ktv'].forEach((k) => { rec[k] = N.num(d[k]); });
        if (existing) Object.assign(existing, rec); else S().sessions.push(rec);
        if (!existing && d.addCost && N.num(d.cost) > 0) S().expenses.push({ id: N.uid(), date: rec.date, cat: 'Séance de dialyse', amount: N.num(d.cost), note: '', sessionId: rec.id });
        N.save();
        const dw = N.num(p.dryWeight);
        if (rec.weightPost != null && dw && rec.weightPost - dw > 1) N.toast(`Poids de fin de séance supérieur de ${N.fmt(rec.weightPost - dw, 1)} kg à votre poids sec : parlez-en à l'équipe.`, 'warn');
        else N.toast(N.t('Séance enregistrée'), 'ok');
        after && after();
      }
    });
  };
  A.openExchange = function (after) {
    N.modal('Échange de dialyse péritonéale', `
      <div class="grid2">
        <label>Date et heure<input type="datetime-local" name="ts" value="${N.nowLocalInput()}"></label>
        <label>Type<select name="type"><option>DPCA (manuelle)</option><option>DPA (machine, nuit)</option></select></label>
        <label>Poche / concentration<select name="bag"><option>Glucose 1,36 %</option><option>Glucose 2,27 %</option><option>Glucose 3,86 %</option><option>Icodextrine</option><option>Autre</option></select></label>
        <label>Volume infusé (ml)<input name="vin" inputmode="numeric" value="2000"></label>
        <label>Volume drainé (ml)<input name="vout" inputmode="numeric" required></label>
      </div>
      <fieldset class="big-choice"><legend>Aspect du liquide drainé</legend>
        <label class="choice ok"><input type="radio" name="aspect" value="clair" checked> Clair</label>
        <label class="choice danger"><input type="radio" name="aspect" value="trouble"> Trouble</label>
        <label class="choice warn"><input type="radio" name="aspect" value="rose"> Rosé / sang</label>
        <label class="choice warn"><input type="radio" name="aspect" value="fibrine"> Filaments (fibrine)</label></fieldset>`, {
      onSubmit(d) {
        const vin = N.num(d.vin), vout = N.num(d.vout);
        if (vout == null) { N.toast('Indiquez le volume drainé.', 'warn'); return false; }
        const rec = { id: N.uid(), ts: new Date(d.ts).getTime() || Date.now(), type: d.type, bag: d.bag, vin, vout, uf: vout - (vin || 0), aspect: d.aspect };
        S().exchanges.push(rec); N.save();
        if (rec.aspect === 'trouble') setTimeout(() => N.modal('⚠️ Liquide trouble', `<p class="alert danger"><span>⛔</span><span>Un liquide trouble peut signaler une <b>péritonite</b>. Gardez la poche, ne la jetez pas, et appelez votre centre <b>immédiatement</b>.</span></p>${S().profile.centrePhone ? `<a class="btn danger block big" href="tel:${e(S().profile.centrePhone)}">📞 Appeler mon centre</a>` : ''}`, { noFooter: true }), 50);
        else N.toast(`Échange enregistré · UF ${rec.uf > 0 ? '+' : ''}${N.fmt(rec.uf)} ml`, rec.aspect === 'clair' ? 'ok' : 'warn');
        after && after();
      }
    });
  };

  V.seances = {
    title: 'Dialyse',
    render() {
      const s = S(), p = s.profile;
      if (!N.isHD()) {
        const k = N.today(), todayEx = s.exchanges.filter((x) => N.dkey(x.ts) === k).sort((a, b) => a.ts - b.ts);
        const daily = [];
        for (let i = 13; i >= 0; i--) { const d = N.dkey(Date.now() - i * N.DAY); const ex = s.exchanges.filter((x) => N.dkey(x.ts) === d); if (ex.length) daily.push({ x: N.fromKey(d), y: N.sum(ex, 'uf') }); }
        return `<div class="cards">
          <section class="card"><header class="card-head"><h2>Échanges d'aujourd'hui</h2><button class="btn primary" data-act="session">＋ Échange</button></header>
          ${todayEx.length ? `<ul class="rows">${todayEx.map((x) => `<li><span class="muted">${N.hm(x.ts)}</span><span class="grow">${e(x.bag)} · ${N.fmt(x.vin)} → ${N.fmt(x.vout)} ml</span><span class="tag ${x.aspect === 'clair' ? 'ok' : 'danger'}">${e(x.aspect)}</span><b>${x.uf > 0 ? '+' : ''}${N.fmt(x.uf)}</b><button class="icon-btn" data-delx="${x.id}" aria-label="Supprimer">🗑️</button></li>`).join('')}</ul>
          <p>Ultrafiltration du jour : <b>${N.fmt(N.sum(todayEx, 'uf'))} ml</b></p>` : '<p class="empty">Aucun échange enregistré aujourd\'hui.</p>'}</section>
          <section class="card"><h2>Ultrafiltration sur 14 jours (ml)</h2>${N.lineChart([{ label: 'UF quotidienne', points: daily }], { unit: 'ml', title: 'Ultrafiltration quotidienne' })}</section>
          <section class="card tip-card"><h2>Rappels d'hygiène</h2><ul><li>Lavage des mains et masque à chaque échange.</li><li>Vérifiez la poche (date, concentration, fuite) et réchauffez-la avec l'appareil prévu.</li><li><b>Liquide trouble = urgence</b> : gardez la poche et appelez le centre.</li><li>Pesez-vous chaque jour et notez votre tension.</li></ul></section></div>`;
      }
      const ss = N.sortedSessions();
      const idwg = [];
      ss.forEach((x, i) => { if (i && N.num(x.weightPre) != null && N.num(ss[i - 1].weightPost) != null) idwg.push({ x: N.fromKey(x.date), y: +(x.weightPre - ss[i - 1].weightPost).toFixed(1) }); });
      const last10 = idwg.slice(-10);
      const avg = last10.length ? N.sum(last10, 'y') / last10.length : null;
      const ufs = ss.slice(-10).filter((x) => N.num(x.weightPre) != null && N.num(x.weightPost) != null).map((x) => x.weightPre - x.weightPost);
      const pre = ss.filter((x) => N.num(x.weightPre) != null).slice(-30).map((x) => ({ x: N.fromKey(x.date), y: x.weightPre }));
      const post = ss.filter((x) => N.num(x.weightPost) != null).slice(-30).map((x) => ({ x: N.fromKey(x.date), y: x.weightPost }));
      const dw = N.num(p.dryWeight);
      const ns = N.nextSession();
      return `<div class="cards">
        <section class="card">
          <header class="card-head"><h2>Mon planning</h2><a class="link" href="#/parametres">Modifier ›</a></header>
          <div class="week">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<span class="wd ${p.days.includes(d) ? 'on' : ''}">${N.DAYS_S[d]}</span>`).join('')}</div>
          <p>Séances à <b>${e(p.sessionTime)}</b> · ${N.fmt(p.sessionDuration)} min${p.centreName ? ' · ' + e(p.centreName) : ''}</p>
          ${ns ? `<p class="muted">Prochaine : ${e(N.fmtLong(ns))} à ${N.hm(ns)}</p>` : ''}
          <details><summary>Checklist avant de partir en séance</summary><ul class="checklist-simple">
            <li>Me peser (mêmes vêtements)</li><li>Laver le bras de la fistule à l'eau et au savon</li><li>Prendre ou non mes médicaments selon la consigne (antihypertenseurs)</li><li>Emporter : liste des traitements, collation autorisée, gilet, lecture</li><li>Noter mes questions pour l'équipe</li></ul></details>
          ${p.days.length && p.days.length < 3 ? '<p class="alert warn"><span>⚠️</span><span><b>2 séances par semaine</b> au lieu de 3 : l\'eau, le sel et le potassium s\'accumulent davantage. Les restrictions doivent être plus strictes, et parlez-en à votre néphrologue (aides possibles, adaptation du traitement).</span></p>' : ''}
          <button class="btn primary block" data-act="session">＋ Noter une séance</button>
        </section>
        <section class="card">
          <h2>Indicateurs (10 dernières séances)</h2>
          <div class="stats">
            <div class="stat ${avg != null && avg > N.gainThreshold() ? 'bad' : ''}"><span>Prise de poids moyenne entre séances</span><b>${avg != null ? N.fmt(avg, 1) + ' kg' : '—'}</b></div>
            <div class="stat"><span>Eau retirée en moyenne</span><b>${ufs.length ? N.fmt(N.sum(ufs, (v) => v) / ufs.length, 1) + ' L' : '—'}</b></div>
            <div class="stat"><span>Séances notées</span><b>${ss.length}</b></div>
          </div>
        </section>
        <section class="card wide">
          <h2>Poids avant et après séance</h2>
          ${N.lineChart([{ label: 'Avant séance', points: pre }, { label: 'Après séance', points: post }], { unit: 'kg', refLine: dw ? { y: dw, label: 'Poids sec ' + N.fmt(dw, 1) } : null, title: 'Poids avant et après séance' })}
        </section>
        <section class="card wide">
          <h2>Historique</h2>
          ${ss.length ? `<div class="table-wrap"><table class="stack"><thead><tr><th>Date</th><th>Poids avant → après</th><th>Retiré</th><th>Tension avant / après</th><th>Incidents</th><th></th></tr></thead><tbody>
          ${ss.slice(-20).reverse().map((x) => `<tr><td data-l="Date"><b>${N.fmtDate(x.date, { weekday: 'short', day: 'numeric', month: 'short' })}</b></td><td data-l="Poids">${N.fmt(x.weightPre, 1)} → ${N.fmt(x.weightPost, 1)} kg</td><td data-l="Retiré">${x.weightPre != null && x.weightPost != null ? N.fmt(x.weightPre - x.weightPost, 1) + ' kg' : '—'}</td>
            <td data-l="Tension">${x.bpPreS ? x.bpPreS + '/' + (x.bpPreD || '—') : '—'} → ${x.bpPostS ? x.bpPostS + '/' + (x.bpPostD || '—') : '—'}</td><td data-l="Incidents">${(x.incidents || []).length ? (x.incidents || []).map((i) => `<span class="tag warn">${e(i)}</span>`).join(' ') : '<span class="muted">aucun</span>'}</td>
            <td><button class="btn small ghost" data-editsess="${x.id}">Modifier</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Aucune séance notée. Après chaque séance, notez vos poids et votre tension : vous verrez vos progrès.</p>'}
        </section></div>`;
    },
    mount(root, rerender) {
      A.bindCommon(root, rerender);
      root.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-editsess]'); if (b) A.openSession(S().sessions.find((s) => s.id === b.dataset.editsess), rerender);
        const x = ev.target.closest('[data-delx]'); if (x) { S().exchanges = S().exchanges.filter((y) => y.id !== x.dataset.delx); N.save(); rerender(); }
      });
    }
  };

  // ================= ABORD VASCULAIRE =================
  V.acces = {
    title: 'Mon abord',
    render() {
      const s = S(), p = s.profile, arm = p.accessArm || 'gauche', k = N.today();
      const fav = N.hasFistula(), kt = N.hasCatheter();
      const todayC = s.access.find((a) => a.date === k);
      const days = [];
      for (let i = 13; i >= 0; i--) { const d = N.dkey(Date.now() - i * N.DAY); days.push({ d, c: s.access.find((a) => a.date === d) }); }
      const bad = (c) => c.thrill === false || (c.temp != null && c.temp >= 38);
      const typeLbl = { fav: 'Fistule artério-veineuse', pontage: 'Pontage (prothèse)', kt: 'Cathéter de dialyse', kt_fav: 'Cathéter + fistule en maturation', dp: 'Cathéter de dialyse péritonéale' }[p.accessType] || 'Abord';
      const temps = s.access.filter((a) => a.temp != null && Date.now() - a.ts < 30 * N.DAY).map((a) => ({ x: a.ts, y: a.temp }));
      const ktAge = N.daysSince(p.catheterDate), favAge = N.daysSince(p.fistulaDate);
      const site = (p.catheterSite || '').toLowerCase();
      const favRules = [
        `Sur le bras <b>${e(arm)}</b> : jamais de prise de tension, de prise de sang ni de perfusion.`,
        'Vérifiez le frémissement matin et soir, en posant la main dessus.',
        'Pas de montre, bracelet, manche serrée ni sac porté au pli du coude de ce bras.',
        'Ne dormez pas sur ce bras ; ne portez pas de charges lourdes de ce côté.',
        'Lavez le bras à l\'eau et au savon avant chaque séance.',
        'Après la séance, retirez les pansements compressifs selon la consigne. En cas de saignement : compression ferme 10 minutes.'
      ];
      const ktRules = [
        '<b>Pansement toujours sec, propre et collé</b> : pas de bain, rivière, mer ni piscine ; toilette au gant en protégeant le pansement.',
        'Ne touchez jamais les bouchons et ne laissez personne d\'autre que l\'équipe de dialyse utiliser le cathéter (ni perfusion, ni prise de sang).',
        '<b>Température chaque jour</b> et à chaque frisson : 38 °C ou plus = appel immédiat du centre.',
        'Lavez-vous les mains avant de toucher la zone ; pas d\'objet pointu ni de ciseaux à proximité.',
        site.includes('fémoral') ? 'Cathéter à l\'aine : évitez de plier fortement la hanche, de rester longtemps assis par terre ou accroupi ; toilette intime soigneuse, d\'avant en arrière.' : 'Cathéter au cou ou au thorax : pas de collier ni de bandoulière de ce côté ; enfilez les vêtements doucement.',
        'Gardez toujours une compresse propre sur vous : si le cathéter saigne ou sort, appuyez fort et allez à l\'hôpital.',
        'Un cathéter est en principe provisoire : demandez quand la fistule pourra être créée ou utilisée.'
      ];
      const dpRules = ['Soin quotidien de l\'orifice de sortie selon le protocole, mains lavées.', 'Fixez bien le cathéter pour éviter les tractions.', 'Rougeur, douleur, écoulement ou croûte : prévenez le centre.', '<b>Liquide trouble ou douleur du ventre = urgence</b>.'];
      const status = todayC ? (bad(todayC) ? '⛔ Problème signalé aujourd\'hui' : todayC.signs.length ? '⚠️ Contrôle fait, signe à surveiller' : '✓ Contrôle fait aujourd\'hui') : '';
      return `<div class="cards">
        <section class="card ${todayC ? (bad(todayC) ? 'bad-card' : 'ok-card') : ''}">
          <h2>${e(typeLbl)}</h2>
          ${todayC ? `<p class="big-num">${status}</p>
            <div class="tags">${todayC.temp != null ? `<span class="tag ${todayC.temp >= 38 ? 'danger' : 'ok'}">🌡️ ${N.fmt(todayC.temp, 1)} °C</span>` : ''}${todayC.thrill != null ? `<span class="tag ${todayC.thrill ? 'ok' : 'danger'}">Frémissement : ${todayC.thrill ? 'oui' : 'non'}</span>` : ''}${todayC.signs.map((x) => `<span class="tag warn">${e(x)}</span>`).join('')}</div>` : `<p class="lead">Le contrôle d'aujourd'hui n'est pas encore fait.</p>`}
          <button class="btn primary block big" data-act="access">${kt ? '🩹' : '✋'} ${todayC ? 'Refaire' : 'Faire'} le contrôle</button>
        </section>
        ${kt ? `<section class="card"><h2>🩹 Mon cathéter</h2>
          <div class="stats">
            <div class="stat"><span>Emplacement</span><b class="small-b">${e(p.catheterSite || '—')}</b><small>${p.catheterTunnel === 'tunnelise' ? 'tunnélisé (longue durée)' : p.catheterTunnel === 'non' ? 'non tunnélisé (courte durée)' : ''}</small></div>
            <div class="stat ${p.catheterTunnel === 'non' && ktAge > 21 ? 'bad' : ''}"><span>Posé depuis</span><b>${ktAge != null ? ktAge + ' j' : '—'}</b><small>${p.catheterDate ? N.fmtDate(p.catheterDate) : 'date à renseigner'}</small></div>
          </div>
          ${p.catheterTunnel === 'non' && ktAge > 21 ? '<p class="alert warn"><span>⚠️</span><span>Un cathéter non tunnélisé est prévu pour une courte durée. Demandez à votre néphrologue la suite prévue (fistule, cathéter tunnélisé).</span></p>' : ''}
          <h3>Température (30 jours)</h3>${N.lineChart([{ label: 'Température', points: temps }], { unit: '°C', refLine: { y: 38, label: 'Fièvre 38 °C' }, title: 'Température' })}
        </section>` : ''}
        ${p.accessType === 'kt_fav' ? `<section class="card"><h2>🌱 Fistule en maturation · bras ${e(arm)}</h2>
          <div class="stats"><div class="stat"><span>Créée depuis</span><b>${favAge != null ? Math.floor(favAge / 7) + ' sem.' : '—'}</b><small>${p.fistulaDate ? N.fmtDate(p.fistulaDate) : 'date à renseigner'}</small></div></div>
          <ul class="rules"><li>Une fistule est souvent utilisable après 6 à 8 semaines : c'est l'équipe qui décide.</li><li>Faites les exercices conseillés (serrer une balle souple ou une serviette roulée plusieurs fois par jour).</li><li>Protégez déjà ce bras : ni tension, ni prise de sang, ni montre serrée.</li><li>Pas de frémissement = appel immédiat du centre.</li></ul></section>` : ''}
        <section class="card"><h2>14 derniers jours</h2>
          <div class="cal">${days.map((x) => `<div class="cal-d ${x.c ? (bad(x.c) ? 'bad' : x.c.signs.length ? 'warn' : 'ok') : 'none'}" title="${N.fmtDate(x.d)}"><small>${N.DAYS_S[N.fromKey(x.d).getDay()]}</small><b>${N.fromKey(x.d).getDate()}</b><span>${x.c ? (bad(x.c) ? '⛔' : x.c.signs.length ? '⚠️' : '✓') : '·'}</span></div>`).join('')}</div>
          <p class="hint">✓ normal · ⚠️ signe observé · ⛔ fièvre ou pas de frémissement · · non contrôlé</p>
        </section>
        <section class="card wide"><h2>Règles de protection</h2>
          ${kt ? `<h3>Cathéter</h3><ul class="rules">${ktRules.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}
          ${fav ? `<h3>Fistule</h3><ul class="rules">${favRules.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}
          ${p.accessType === 'dp' ? `<ul class="rules">${dpRules.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}
          ${fav ? '<p class="hint"><b>Comment sentir le frémissement ?</b> Posez à plat 2 ou 3 doigts sur la fistule : vous devez sentir une vibration continue, comme un ronronnement.</p>' : ''}
          <a class="btn danger block" href="#/urgence">En cas de problème : page Urgence</a></section>
      </div>`;
    },
    mount(root, rerender) { A.bindCommon(root, rerender); }
  };

  // ================= ANALYSES =================
  let labSel = 'k';
  function labForm(rerender, existing) {
    const x = existing || { date: N.today(), values: {} };
    N.modal(existing ? 'Modifier le bilan' : 'Nouveau bilan sanguin', `
      <label>Date du prélèvement<input type="date" name="date" value="${e(x.date)}" required></label>
      <p class="hint">Remplissez seulement les valeurs dont vous disposez. Vérifiez que l'unité correspond à celle de votre laboratoire.</p>
      <div class="grid2">${D.labs.map((l) => `<label>${e(l.name)} <small class="muted">${e(l.unit)}</small><input name="${l.key}" inputmode="decimal" value="${e(x.values[l.key] ?? '')}"></label>`).join('')}</div>`, {
      noAutofocus: true,
      extra: existing ? '<button type="button" class="btn ghost danger-txt" id="del-lab">Supprimer</button>' : '',
      onOpen(dlg) { const b = dlg.querySelector('#del-lab'); if (b) b.addEventListener('click', () => { dlg.close(); S().labs = S().labs.filter((l) => l.id !== x.id); N.save(); rerender(); }); },
      onSubmit(d) {
        const values = {};
        D.labs.forEach((l) => { const n = N.num(d[l.key]); if (n != null) values[l.key] = n; });
        if (!Object.keys(values).length) { N.toast('Saisissez au moins une valeur.', 'warn'); return false; }
        if (existing) Object.assign(existing, { date: d.date, values }); else S().labs.push({ id: N.uid(), date: d.date, values });
        N.save();
        const out = D.labs.filter((l) => values[l.key] != null && N.labStatus(l, values[l.key]) !== 'ok' && N.labStatus(l, values[l.key]) !== '');
        N.toast(out.length ? `${out.length} valeur(s) hors cible : ${out.map((l) => l.name.split(' (')[0]).join(', ')}. Parlez-en à votre néphrologue.` : 'Bilan enregistré', out.length ? 'warn' : 'ok');
        rerender();
      }
    });
  }
  V.analyses = {
    title: 'Analyses',
    render() {
      const s = S(), lab = D.labs.find((l) => l.key === labSel) || D.labs[0], t = N.labTarget(lab);
      const pts = s.labs.filter((x) => N.num(x.values[lab.key]) != null).map((x) => ({ x: N.fromKey(x.date), y: N.num(x.values[lab.key]) }));
      const sorted = s.labs.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
      const ST = { ok: 'dans la cible', high: 'trop élevé', low: 'trop bas' };
      return `<div class="cards">
        <section class="card wide"><header class="card-head"><h2>Derniers résultats</h2><button class="btn primary" id="add-lab">＋ Nouveau bilan</button></header>
          ${s.labs.length ? `<div class="lab-grid">${D.labs.map((l) => { const v = N.latestLab(l.key); if (!v) return ''; const st = N.labStatus(l, v.v); return `<button class="lab ${st} ${l.key === labSel ? 'sel' : ''}" data-lab="${l.key}"><span class="lab-n">${e(l.name)}</span><b>${N.fmt(v.v, 2)} <small>${e(l.unit)}</small></b><span class="lab-s">${ST[st] || ''} · ${N.fmtDate(v.date, { day: 'numeric', month: 'short' })}</span></button>`; }).join('')}</div>` : '<p class="empty">Ajoutez vos résultats de bilan mensuel pour suivre leur évolution.</p>'}
        </section>
        <section class="card wide"><header class="card-head"><h2>Évolution</h2>
          <select id="lab-sel" aria-label="Paramètre affiché">${D.labs.map((l) => `<option value="${l.key}" ${l.key === labSel ? 'selected' : ''}>${e(l.name)}</option>`).join('')}</select></header>
          ${N.lineChart([{ label: lab.name, points: pts }], { unit: lab.unit, band: (t.min != null || t.max != null) ? t : null, title: 'Évolution ' + lab.name })}
          <p class="hint"><b>Cible :</b> ${t.min != null ? '≥ ' + N.fmt(t.min, 2) : ''}${t.min != null && t.max != null ? ' et ' : ''}${t.max != null ? '≤ ' + N.fmt(t.max, 2) : ''}${t.min == null && t.max == null ? 'à interpréter par votre équipe' : ''} ${e(lab.unit)} · <button class="linkbtn" id="edit-target">modifier la cible</button></p>
          <p>${e(lab.info)}</p>
        </section>
        <section class="card wide"><h2>Tous les bilans</h2>
          ${sorted.length ? `<ul class="rows">${sorted.map((x) => `<li><span class="grow"><b>${N.fmtDate(x.date)}</b> <span class="muted">${Object.keys(x.values).length} valeur(s)</span> ${D.labs.filter((l) => x.values[l.key] != null && ['high', 'low'].includes(N.labStatus(l, x.values[l.key]))).map((l) => `<span class="tag warn">${e(l.name.split(' (')[0])}</span>`).join(' ')}</span><button class="btn small ghost" data-editlab="${x.id}">Voir / modifier</button></li>`).join('')}</ul>` : '<p class="empty">Aucun bilan.</p>'}
          <p class="hint">Les cibles affichées sont des repères habituels pour les patients en dialyse. Votre néphrologue peut en fixer d'autres : vous pouvez les modifier.</p>
        </section></div>`;
    },
    mount(root, rerender) {
      root.querySelector('#lab-sel').addEventListener('change', (ev) => { labSel = ev.target.value; rerender(); });
      root.addEventListener('click', (ev) => {
        const t = ev.target;
        if (t.closest('#add-lab')) return labForm(rerender);
        const l = t.closest('[data-lab]'); if (l) { labSel = l.dataset.lab; rerender(); return; }
        const el = t.closest('[data-editlab]'); if (el) return labForm(rerender, S().labs.find((x) => x.id === el.dataset.editlab));
        if (t.closest('#edit-target')) {
          const lab = D.labs.find((x) => x.key === labSel), tg = N.labTarget(lab);
          N.modal('Cible : ' + lab.name, `<div class="grid2"><label>Minimum<input name="min" inputmode="decimal" value="${e(tg.min ?? '')}"></label><label>Maximum<input name="max" inputmode="decimal" value="${e(tg.max ?? '')}"></label></div><p class="hint">Laissez vide s'il n'y a pas de limite. Valeurs par défaut : ${lab.min ?? '—'} à ${lab.max ?? '—'}.</p>`, {
            extra: '<button type="button" class="btn ghost" id="reset-t">Par défaut</button>',
            onOpen(dlg) { dlg.querySelector('#reset-t').addEventListener('click', () => { delete S().labTargets[lab.key]; N.save(); dlg.close(); rerender(); }); },
            onSubmit(d) { S().labTargets[lab.key] = { min: N.num(d.min), max: N.num(d.max) }; N.save(); rerender(); }
          });
        }
      });
    }
  };

  // ================= SUIVI (poids, tension, journal) =================
  V.suivi = {
    title: 'Mon suivi',
    render() {
      const s = S(), p = s.profile, since = Date.now() - 60 * N.DAY;
      const vit = s.vitals.filter((v) => v.ts > since).sort((a, b) => a.ts - b.ts);
      const w = vit.filter((v) => v.weight != null).map((v) => ({ x: v.ts, y: v.weight }));
      const sys = vit.filter((v) => v.sys != null).map((v) => ({ x: v.ts, y: v.sys }));
      const dia = vit.filter((v) => v.dia != null).map((v) => ({ x: v.ts, y: v.dia }));
      const gly = vit.filter((v) => v.gly != null).map((v) => ({ x: v.ts, y: v.gly }));
      const dw = N.num(p.dryWeight);
      const j = s.journal.slice().sort((a, b) => b.ts - a.ts);
      const jr = j.filter((x) => x.ts > since).slice().reverse();
      const scale = (v) => v ? '●'.repeat(v) + '○'.repeat(5 - v) : '—';
      return `<div class="cards">
        <section class="card wide"><div class="btn-row"><button class="btn primary" data-act="vitals">⚖️ Nouvelle mesure</button><button class="btn soft" data-act="journal">📝 Mon ressenti</button></div></section>
        <section class="card"><h2>Poids (60 jours)</h2>${N.lineChart([{ label: 'Poids', points: w }], { unit: 'kg', refLine: dw ? { y: dw, label: 'Poids sec' } : null, title: 'Évolution du poids' })}</section>
        <section class="card"><h2>Tension artérielle</h2>${N.lineChart([{ label: 'Systolique', points: sys }, { label: 'Diastolique', points: dia }], { unit: 'mmHg', title: 'Tension artérielle' })}</section>
        ${gly.length ? `<section class="card"><h2>Glycémie</h2>${N.lineChart([{ label: 'Glycémie', points: gly }], { unit: 'g/L', band: { min: 0.8, max: 1.8 }, title: 'Glycémie' })}</section>` : ''}
        <section class="card"><h2>Énergie et moral</h2>${N.lineChart([{ label: 'Énergie', points: jr.filter((x) => x.energy).map((x) => ({ x: x.ts, y: x.energy })) }, { label: 'Moral', points: jr.filter((x) => x.mood).map((x) => ({ x: x.ts, y: x.mood })) }], { unit: '/5', title: 'Énergie et moral' })}</section>
        <section class="card wide"><h2>Journal</h2>
          ${j.length ? `<ul class="journal">${j.slice(0, 15).map((x) => `<li><div class="j-head"><b>${N.fmtDate(x.ts, { weekday: 'short', day: 'numeric', month: 'short' })}</b><span class="muted">${N.hm(x.ts)}</span><button class="icon-btn" data-delj="${x.id}" aria-label="Supprimer">🗑️</button></div>
            <div class="j-scales"><span>Énergie ${scale(x.energy)}</span><span>Moral ${scale(x.mood)}</span><span>Sommeil ${scale(x.sleep)}</span><span>Démangeaisons ${scale(x.itch)}</span></div>
            ${x.symptoms.length ? `<div class="tags">${x.symptoms.map((y) => `<span class="tag">${e(y)}</span>`).join('')}</div>` : ''}${x.note ? `<p>${e(x.note)}</p>` : ''}</li>`).join('')}</ul>` : '<p class="empty">Notez régulièrement comment vous vous sentez : c\'est précieux pour l\'équipe.</p>'}
        </section>
        <section class="card wide"><h2>Dernières mesures</h2>
          ${vit.length ? `<div class="table-wrap"><table><thead><tr><th>Date</th><th>Poids</th><th>Tension</th><th>Pouls</th><th>Glycémie</th><th>Temp.</th><th></th></tr></thead><tbody>${vit.slice(-15).reverse().map((v) => `<tr><td>${N.fmtDate(v.ts, { day: 'numeric', month: 'short' })} ${N.hm(v.ts)}</td><td>${N.fmt(v.weight, 1)}</td><td>${v.sys ? v.sys + '/' + (v.dia || '—') : '—'}</td><td>${N.fmt(v.pulse)}</td><td>${N.fmt(v.gly, 2)}</td><td>${N.fmt(v.temp, 1)}</td><td><button class="icon-btn" data-delv="${v.id}" aria-label="Supprimer">🗑️</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Aucune mesure.</p>'}
        </section></div>`;
    },
    mount(root, rerender) {
      A.bindCommon(root, rerender);
      root.addEventListener('click', (ev) => {
        const a = ev.target.closest('[data-delj]'); if (a) { S().journal = S().journal.filter((x) => x.id !== a.dataset.delj); N.save(); rerender(); }
        const b = ev.target.closest('[data-delv]'); if (b) { S().vitals = S().vitals.filter((x) => x.id !== b.dataset.delv); N.save(); rerender(); }
      });
    }
  };

  // ================= RENDEZ-VOUS =================
  const APPT_TYPES = ['Consultation néphrologue', 'Bilan pré-greffe', 'Cardiologue', 'Diététicienne', 'Chirurgien vasculaire (fistule)', 'Dentiste', 'Ophtalmologue', 'Psychologue', 'Assistante sociale', 'Prise de sang', 'Autre'];
  function icsDate(d) { d = new Date(d); return d.getFullYear() + N.pad(d.getMonth() + 1) + N.pad(d.getDate()) + 'T' + N.pad(d.getHours()) + N.pad(d.getMinutes()) + '00'; }
  const icsEsc = (t) => String(t || '').replace(/[\\;,]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  function exportIcs() {
    const s = S(), p = s.profile, L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NephroCompagnon//FR', 'CALSCALE:GREGORIAN'];
    const stamp = icsDate(new Date()).replace('T', 'T');
    s.appts.filter((a) => a.ts > Date.now()).forEach((a) => {
      L.push('BEGIN:VEVENT', 'UID:' + a.id + '@nephrocompagnon', 'DTSTAMP:' + stamp, 'DTSTART:' + icsDate(a.ts), 'DTEND:' + icsDate(a.ts + 3600000), 'SUMMARY:' + icsEsc(a.title), 'LOCATION:' + icsEsc(a.place), 'DESCRIPTION:' + icsEsc(a.notes),
        'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(a.title), 'END:VALARM', 'END:VEVENT');
    });
    if (N.isHD() && p.days.length) {
      const ns = N.nextSession() || new Date();
      const by = p.days.map((d) => ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][d]).join(',');
      L.push('BEGIN:VEVENT', 'UID:dialyse-' + Date.now() + '@nephrocompagnon', 'DTSTAMP:' + stamp, 'DTSTART:' + icsDate(ns), 'DTEND:' + icsDate(+ns + (N.num(p.sessionDuration) || 240) * 60000),
        'RRULE:FREQ=WEEKLY;BYDAY=' + by, 'SUMMARY:Séance de dialyse', 'LOCATION:' + icsEsc(p.centreName), 'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:Séance de dialyse', 'END:VALARM', 'END:VEVENT');
    }
    L.push('END:VCALENDAR');
    N.download('mes-rendez-vous.ics', L.join('\r\n'), 'text/calendar');
    N.toast('Fichier agenda créé : ouvrez-le pour l\'ajouter à votre calendrier.', 'ok');
  }
  V.rdv = {
    title: 'Rendez-vous',
    render() {
      const s = S(), up = s.appts.filter((a) => a.ts >= Date.now() - 3600000).sort((a, b) => a.ts - b.ts), past = s.appts.filter((a) => a.ts < Date.now() - 3600000).sort((a, b) => b.ts - a.ts).slice(0, 8);
      const row = (a) => `<li class="appt"><div class="appt-date"><b>${new Date(a.ts).getDate()}</b><small>${N.fmtDate(a.ts, { month: 'short' })}</small></div><div class="grow"><b>${e(a.title)}</b><div class="muted">${N.DAYS[new Date(a.ts).getDay()]} à ${N.hm(a.ts)}${a.place ? ' · ' + e(a.place) : ''}</div>${a.notes ? `<p class="appt-notes">${e(a.notes)}</p>` : ''}</div><button class="icon-btn" data-dela="${a.id}" aria-label="Supprimer ${e(a.title)}">🗑️</button></li>`;
      return `<div class="cards">
        <section class="card wide"><header class="card-head"><h2>À venir</h2><button class="btn primary" id="add-appt">＋ Rendez-vous</button></header>
          ${up.length ? `<ul class="appts">${up.map(row).join('')}</ul>` : '<p class="empty">Aucun rendez-vous à venir.</p>'}
          <button class="btn ghost block" id="ics">📆 Ajouter à l'agenda du téléphone (rendez-vous + séances)</button></section>
        ${past.length ? `<section class="card wide"><h2>Passés</h2><ul class="appts past">${past.map(row).join('')}</ul></section>` : ''}
        <section class="card tip-card"><h2>💡 Préparer une consultation</h2><ul><li>Notez vos questions dans le champ « Notes » du rendez-vous.</li><li>Imprimez le <a href="#/rapport">rapport de suivi</a> pour le médecin.</li><li>Apportez vos derniers bilans et la liste de vos médicaments.</li><li>Venez accompagné(e) si possible.</li></ul></section>
      </div>`;
    },
    mount(root, rerender) {
      root.addEventListener('click', (ev) => {
        const t = ev.target;
        if (t.closest('#ics')) return exportIcs();
        const d = t.closest('[data-dela]'); if (d) { S().appts = S().appts.filter((a) => a.id !== d.dataset.dela); N.save(); rerender(); return; }
        if (t.closest('#add-appt')) {
          const tomorrow = N.dkey(Date.now() + N.DAY) + 'T09:00';
          N.modal('Nouveau rendez-vous', `<label>Type<select name="type">${APPT_TYPES.map((x) => `<option>${e(x)}</option>`).join('')}</select></label>
            <label>Intitulé (si « Autre »)<input name="title" placeholder="facultatif"></label>
            <label>Date et heure<input type="datetime-local" name="ts" value="${tomorrow}" required></label>
            <label>Lieu<input name="place"></label><label>Notes / questions à poser<textarea name="notes" rows="3"></textarea></label>`, {
            onSubmit(dd) {
              const ts = new Date(dd.ts).getTime(); if (!ts) { N.toast('Date invalide.', 'warn'); return false; }
              S().appts.push({ id: N.uid(), ts, title: dd.title || dd.type, place: dd.place, notes: dd.notes }); N.save(); rerender(); N.toast('Rendez-vous ajouté', 'ok');
            }
          });
        }
      });
    }
  };

  // ================= URGENCE =================
  function medicalCard() {
    const s = S(), p = s.profile;
    const type = { hd: 'Hémodialyse', hdd: 'Hémodialyse à domicile', dp: 'Dialyse péritonéale' }[p.dialysisType];
    const acc = { fav: 'Fistule artério-veineuse', pontage: 'Pontage artério-veineux', kt: 'Cathéter de dialyse', kt_fav: 'Cathéter de dialyse + fistule en maturation', dp: 'Cathéter de DP' }[p.accessType];
    const kt = N.hasCatheter(), fav = N.hasFistula();
    return `<div class="idcard">
      <div class="idcard-head">🩺 CARTE MÉDICALE · PATIENT DIALYSÉ</div>
      <p class="idcard-name">${e(p.name || 'Nom non renseigné')}${p.birthYear ? ` <small>né(e) en ${e(p.birthYear)}</small>` : ''}</p>
      <dl>
        <dt>Traitement</dt><dd>${e(type)}${N.isHD() && p.days.length ? ' · ' + p.days.map((d) => N.DAYS_S[d]).join(', ') : ''}</dd>
        <dt>Abord</dt><dd>${e(acc)}${kt && p.catheterSite ? ` · cathéter ${e(p.catheterSite)}` : ''}${fav ? ` · fistule bras ${e(p.accessArm)}` : ''}</dd>
        ${kt ? `<dt class="warn-dt">⚠️</dt><dd class="warn-dd">Cathéter réservé à la dialyse : ne pas l'utiliser pour perfusion ou prise de sang, ne pas retirer le pansement. Fièvre = risque d'infection du cathéter.</dd>` : ''}
        ${fav ? `<dt class="warn-dt">⚠️</dt><dd class="warn-dd">Ni tension, ni prise de sang, ni perfusion sur le bras ${e(p.accessArm)}</dd>` : ''}
        ${p.dryWeight ? `<dt>Poids sec</dt><dd>${e(p.dryWeight)} kg</dd>` : ''}
        ${p.bloodGroup ? `<dt>Groupe sanguin</dt><dd>${e(p.bloodGroup)}</dd>` : ''}
        <dt>Allergies</dt><dd>${e(p.allergies || 'aucune connue')}</dd>
        ${p.conditions ? `<dt>Antécédents</dt><dd>${e(p.conditions)}</dd>` : ''}
        ${p.transplant !== 'non' ? `<dt>Greffe</dt><dd>${p.transplant === 'inscrit' ? 'Inscrit(e) sur liste d\'attente' : 'Bilan pré-greffe en cours'}</dd>` : ''}
        <dt>Traitements</dt><dd>${s.meds.filter((m) => !m.paused).map((m) => e(m.name + (m.dose ? ' (' + m.dose + ')' : ''))).join(', ') || '—'}</dd>
        ${p.centreName || p.centrePhone ? `<dt>Centre</dt><dd>${e(p.centreName)} ${p.centrePhone ? '· ' + e(p.centrePhone) : ''}</dd>` : ''}
        ${p.nephroName || p.nephroPhone ? `<dt>Néphrologue</dt><dd>${e(p.nephroName)} ${p.nephroPhone ? '· ' + e(p.nephroPhone) : ''}</dd>` : ''}
        ${p.contactName || p.contactPhone ? `<dt>À prévenir</dt><dd>${e(p.contactName)} ${p.contactPhone ? '· ' + e(p.contactPhone) : ''}</dd>` : ''}
      </dl></div>`;
  }
  V.urgence = {
    title: 'Urgence',
    render() {
      const s = S(), p = s.profile, st = s.settings;
      return `<div class="cards">
        <section class="card wide emergency">
          <h2>${N.t('Appeler')}</h2>
          <div class="call-grid">
            ${st.emergencyNumber ? `<a class="btn danger big" href="tel:${e(st.emergencyNumber)}">📞 ${e(N.isMg() ? 'Vonjy maika' : N.region().emergencyLabel)} · ${e(st.emergencyNumber)}</a>` : ''}
            ${st.ambulanceNumber ? `<a class="btn danger big" href="tel:${e(st.ambulanceNumber)}">🚑 ${N.t('Ambulance')} · ${e(st.ambulanceNumber)}</a>` : ''}
            ${st.euNumber ? `<a class="btn danger big" href="tel:${e(st.euNumber)}">📞 ${e(N.isMg() ? 'Polisy / vonjy' : N.region().euLabel)} · ${e(st.euNumber)}</a>` : ''}
            ${!st.emergencyNumber && !st.euNumber && !st.ambulanceNumber ? `<a class="btn ghost big" href="#/parametres">➕ ${N.t('Ajouter les numéros d\'urgence')}</a>` : ''}
            ${p.centrePhone ? `<a class="btn primary big" href="tel:${e(p.centrePhone)}">🏥 ${e(p.centreName || N.t('Mon centre de dialyse'))} · ${e(p.centrePhone)}</a>` : `<a class="btn ghost big" href="#/parametres">🏥 ${N.t('Ajouter le n° de mon centre')}</a>`}
            ${p.contactPhone ? `<a class="btn soft big" href="tel:${e(p.contactPhone)}">👤 ${e(p.contactName || N.t('Mon proche'))} · ${e(p.contactPhone)}</a>` : ''}
          </div>
          ${N.region().numbersHint ? `<p class="hint">${e(N.isMg() ? 'Samy hafa isaky ny tanàna ny laharana maika eto Madagasikara. Soraty ny an\'ny vonjy maika eny amin\'ny hopitaly akaiky indrindra, ny fiara mpitondra marary ary ny ivon-toerana dialyse, ary hamarino amin\'ny mpitsabo.' : N.region().numbersHint)}</p>` : ''}
        </section>
        <section class="card wide"><h2>${N.t('Signes qui doivent vous faire réagir')}</h2>
          <ul class="signs">${D.emergencySigns.filter((x) => (N.hasCatheter() || !x.t.startsWith('Cathéter')) && (N.hasFistula() || !/fistule/i.test(x.t)) && (!N.isHD() || !x.t.startsWith('Dialyse péritonéale'))).map((x) => { const m = N.isMg() && window.NC_MG_SIGNS[x.t]; return `<li class="${x.lvl}"><b>${e(m ? m[0] : x.t)}</b><span>${e(m ? m[1] : x.a)}</span></li>`; }).join('')}</ul></section>
        <section class="card wide"><header class="card-head"><h2>${N.t('Ma carte médicale')}</h2><button class="btn soft" id="full-card">${N.t('⤢ Plein écran')}</button></header>${medicalCard()}
          ${N.isMg() ? `<p class="hint">${e(N.t('CARTE_NOTE'))}</p>` : ''}
          <p class="hint">Montrez cette carte aux secours ou à tout soignant. Complétez-la dans <a href="#/parametres">Paramètres</a>.</p></section>
      </div>`;
    },
    mount(root) {
      root.querySelector('#full-card').addEventListener('click', () => N.modal('Carte médicale', `<div class="idcard-full">${medicalCard()}</div>`, { noFooter: true }));
    }
  };
  A.medicalCard = medicalCard;

  // ================= CHECKLISTS (voyage, démarches) =================
  function checklist(id, items) {
    const st = S().checklists[id] || {};
    const done = items.filter((_, i) => st[i]).length;
    return `<p class="muted">${done} / ${items.length} étapes</p><div class="progress"><div style="width:${(done / items.length) * 100}%"></div></div>
      <ul class="checklist">${items.map((t, i) => `<li><label><input type="checkbox" data-cl="${id}" data-i="${i}" ${st[i] ? 'checked' : ''}><span>${e(t)}</span></label></li>`).join('')}</ul>`;
  }
  function bindChecklist(root, rerender) {
    root.addEventListener('change', (ev) => {
      const c = ev.target.closest('[data-cl]'); if (!c) return;
      const cl = S().checklists[c.dataset.cl] = S().checklists[c.dataset.cl] || {};
      cl[c.dataset.i] = c.checked; N.save(); rerender();
    });
  }
  V.voyage = {
    title: 'Voyager',
    render() {
      return `<div class="cards"><section class="card wide"><h2>✈️ Préparer un séjour</h2><p>Partir en vacances est possible en dialyse : il faut simplement s'organiser tôt.</p>${checklist('voyage-' + S().settings.country, N.region().travelChecklist)}
        <button class="btn ghost" id="reset-cl">Recommencer la liste</button></section>
        <section class="card tip-card"><h2>💡 Pendant le séjour</h2><ul><li>La chaleur donne soif : restez à l'ombre, utilisez un brumisateur et des glaçons.</li><li>Attention aux spécialités locales riches en sel ou en potassium (poisson séché, kitoza, fruits tropicaux, eau de coco).</li><li>Cathéter : protégez le pansement de la poussière, de la sueur et de l'eau.</li><li>Gardez vos médicaments en bagage à main, avec l'ordonnance.</li><li>Gardez la carte médicale de l'application accessible.</li></ul></section></div>`;
    },
    mount(root, rerender) { bindChecklist(root, rerender); root.querySelector('#reset-cl').addEventListener('click', () => { S().checklists['voyage-' + S().settings.country] = {}; N.save(); rerender(); }); }
  };
  V.demarches = {
    title: 'Démarches & soutien',
    render() {
      return `<div class="cards"><section class="card wide"><h2>📋 Démarches utiles</h2><p class="hint">Repères pour : <b>${e(N.region().name)}</b> (modifiable dans Paramètres). Demandez à l'assistante sociale de l'hôpital ce qui s'applique à votre situation.</p>${checklist('admin-' + S().settings.country, N.region().adminChecklist)}</section>
        <section class="card"><h2>🤝 Soutien</h2><ul class="rows">${N.region().associations.map((a) => `<li><span class="grow"><b>${e(a.n)}</b><br><span class="muted">${e(a.d)}</span></span></li>`).join('')}</ul></section>
        <section class="card tip-card"><h2>💬 Vous n'êtes pas seul(e)</h2><p>Fatigue, tristesse, colère ou découragement sont des réactions normales face à une maladie chronique. En parler aide : à un proche, à l'équipe soignante, au psychologue du centre ou à d'autres patients.</p><p>Si vous avez des idées noires, parlez-en sans attendre à un proche, à votre médecin, ou appelez les urgences${S().settings.emergencyNumber ? ' (' + e(S().settings.emergencyNumber) + ')' : ''}.</p></section></div>`;
    },
    mount(root, rerender) { bindChecklist(root, rerender); }
  };
  V.apprendre = {
    title: 'Comprendre',
    render() {
      return `<div class="cards"><section class="card wide"><h2>${N.t('📚 Comprendre pour mieux vivre')}</h2><p class="muted">${N.isMg() ? e(N.t('LEARN_SUB')) : 'Des fiches simples pour mieux comprendre la maladie et le traitement. Elles ne remplacent pas les conseils de votre équipe.'}</p>
        <div class="accordion">${D.learn.map((x, i) => { const m = N.isMg() && window.NC_MG_LEARN[x.t]; return `<details ${i === 0 ? 'open' : ''}><summary><span aria-hidden="true">${x.icon}</span> ${e(m ? m[0] : x.t)}${N.isMg() && !m ? ' <small class="muted">(frantsay)</small>' : ''}</summary><div class="acc-body">${m ? m[1] : x.b}</div></details>`; }).join('')}</div></section></div>`;
    }
  };

  // ================= RAPPORT =================
  let reportDays = 30;
  V.rapport = {
    title: 'Rapport',
    render() {
      const s = S(), p = s.profile, from = Date.now() - reportDays * N.DAY, fromK = N.dkey(from);
      const vit = s.vitals.filter((v) => v.ts >= from);
      const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
      const ss = N.sortedSessions(), sessIn = ss.filter((x) => x.date >= fromK);
      const idwg = []; ss.forEach((x, i) => { if (i && x.date >= fromK && x.weightPre != null && ss[i - 1].weightPost != null) idwg.push(x.weightPre - ss[i - 1].weightPost); });
      const sysAll = vit.filter((v) => v.sys).map((v) => v.sys).concat(sessIn.filter((x) => x.bpPreS).map((x) => x.bpPreS));
      const diaAll = vit.filter((v) => v.dia).map((v) => v.dia).concat(sessIn.filter((x) => x.bpPreD).map((x) => x.bpPreD));
      const fl = []; let over = 0;
      for (let i = 0; i < reportDays; i++) { const k = N.dkey(Date.now() - i * N.DAY); const v = N.fluidsOn(k); if (v) { fl.push(v); if (v > N.fluidLimit()) over++; } }
      const inc = {}; sessIn.forEach((x) => (x.incidents || []).forEach((i) => { inc[i] = (inc[i] || 0) + 1; }));
      const sym = {}; s.journal.filter((j) => j.ts >= from).forEach((j) => j.symptoms.forEach((x) => { sym[x] = (sym[x] || 0) + 1; }));
      const jj = s.journal.filter((j) => j.ts >= from);
      const accIssues = s.access.filter((a) => a.date >= fromK && (a.thrill === false || a.signs.length || (a.temp != null && a.temp >= 38)));
      const fevers = s.access.filter((a) => a.date >= fromK && a.temp != null && a.temp >= 38).length;
      const spent = N.sum(s.expenses.filter((x) => x.date >= fromK), 'amount');
      const adh = N.adherence(Math.min(reportDays, 90));
      const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${e(k)} (${v})`).join(', ') || 'aucun';
      return `<div class="no-print card wide"><div class="btn-row"><label>Période <select id="rp-days"><option value="30" ${reportDays === 30 ? 'selected' : ''}>30 jours</option><option value="90" ${reportDays === 90 ? 'selected' : ''}>90 jours</option></select></label>
        <button class="btn primary" id="print">🖨️ Imprimer / PDF</button></div><p class="hint">Apportez ce rapport à votre consultation de néphrologie.</p></div>
      <article class="report card wide">
        <header><h2>Rapport de suivi · ${e(p.name || 'Patient')}</h2><p class="muted">Du ${N.fmtDate(from)} au ${N.fmtDate(Date.now())} · ${{ hd: 'Hémodialyse en centre', hdd: 'Hémodialyse à domicile', dp: 'Dialyse péritonéale' }[p.dialysisType]}${p.dryWeight ? ' · poids sec ' + e(p.dryWeight) + ' kg' : ''}</p></header>
        <h3>Poids et hydratation</h3><table><tbody>
          <tr><th>Prise de poids entre séances (moyenne / max)</th><td>${idwg.length ? N.fmt(avg(idwg), 1) + ' kg / ' + N.fmt(Math.max(...idwg), 1) + ' kg' : '—'}</td></tr>
          <tr><th>Boissons notées (moyenne par jour)</th><td>${fl.length ? N.fmt(avg(fl)) + ' ml (limite ' + N.fmt(N.fluidLimit()) + ' ml) · ' + over + ' jour(s) au-dessus' : '—'}</td></tr>
          <tr><th>Tension moyenne (domicile + avant séance)</th><td>${sysAll.length ? N.fmt(avg(sysAll)) + ' / ' + N.fmt(avg(diaAll)) + ' mmHg (' + sysAll.length + ' mesures)' : '—'}</td></tr>
          <tr><th>Séances notées</th><td>${sessIn.length}${N.isHD() ? '' : ' · ' + s.exchanges.filter((x) => x.ts >= from).length + ' échanges DP'}</td></tr>
          <tr><th>Incidents de séance</th><td>${top(inc)}</td></tr></tbody></table>
        <h3>Traitement</h3><p>Observance déclarée : <b>${adh != null ? adh + ' %' : '—'}</b></p>
        <ul>${s.meds.filter((m) => !m.paused).map((m) => `<li>${e(m.name)} ${e(m.dose || '')} · ${(m.times || []).join(', ')}${m.when !== 'all' ? (m.when === 'dialysis' ? ' (jours de dialyse)' : ' (jours sans dialyse)') : ''}${m.withMeals ? ' · pendant le repas' : ''}</li>`).join('') || '<li>—</li>'}</ul>
        <h3>Dernières analyses</h3><table><thead><tr><th>Paramètre</th><th>Valeur</th><th>Date</th><th>Cible</th></tr></thead><tbody>
          ${D.labs.map((l) => { const v = N.latestLab(l.key); if (!v) return ''; const t = N.labTarget(l); const st = N.labStatus(l, v.v); return `<tr class="${st === 'ok' ? '' : 'out'}"><td>${e(l.name)}</td><td>${N.fmt(v.v, 2)} ${e(l.unit)}${st === 'high' ? ' ↑' : st === 'low' ? ' ↓' : ''}</td><td>${N.fmtDate(v.date)}</td><td>${t.min ?? ''}${t.min != null && t.max != null ? ' – ' : ''}${t.max ?? ''}</td></tr>`; }).join('') || '<tr><td colspan="4">—</td></tr>'}</tbody></table>
        <h3>Ressenti et symptômes</h3>
        <p>Énergie moyenne : <b>${jj.filter((j) => j.energy).length ? N.fmt(avg(jj.filter((j) => j.energy).map((j) => j.energy)), 1) + '/5' : '—'}</b> · Moral moyen : <b>${jj.filter((j) => j.mood).length ? N.fmt(avg(jj.filter((j) => j.mood).map((j) => j.mood)), 1) + '/5' : '—'}</b> · Démangeaisons : <b>${jj.filter((j) => j.itch).length ? N.fmt(avg(jj.filter((j) => j.itch).map((j) => j.itch)), 1) + '/5' : '—'}</b></p>
        <p>Symptômes signalés : ${top(sym)}</p>
        <h3>Abord vasculaire</h3>
        <p>${e({ fav: 'Fistule', pontage: 'Pontage', kt: 'Cathéter', kt_fav: 'Cathéter + fistule en maturation', dp: 'Cathéter de DP' }[p.accessType] || '')}${N.hasCatheter() && p.catheterSite ? ' · ' + e(p.catheterSite) : ''}${N.hasCatheter() && p.catheterDate ? ', posé le ' + N.fmtDate(p.catheterDate) : ''}${N.hasCatheter() ? ' · épisodes de fièvre ≥ 38 °C : <b>' + fevers + '</b>' : ''}</p>
        <p>${accIssues.length ? accIssues.map((a) => `${N.fmtDate(a.date)} : ${a.temp != null && a.temp >= 38 ? 'fièvre ' + N.fmt(a.temp, 1) + ' °C, ' : ''}${a.thrill === false ? 'absence de frémissement, ' : ''}${a.signs.map(e).join(', ')}`).join(' ; ') : 'Aucun problème signalé.'}</p>
        ${spent ? `<h3>Dépenses de santé déclarées</h3><p>${N.money(spent)} sur la période.</p>` : ''}
        <h3>Questions pour la consultation</h3>
        <p>${s.appts.filter((a) => a.ts > Date.now() && a.notes).map((a) => e(a.notes)).join('<br>') || '<span class="muted">…………………………………………………………………………</span>'}</p>
        <p class="hint">Données déclarées par le patient via NéphroCompagnon. Elles ne remplacent pas le dossier médical.</p>
      </article>`;
    },
    mount(root, rerender) {
      root.querySelector('#rp-days').addEventListener('change', (ev) => { reportDays = +ev.target.value; rerender(); });
      root.querySelector('#print').addEventListener('click', () => window.print());
    }
  };

  // ================= DÉPENSES =================
  let expMonth = null;
  V.depenses = {
    title: 'Dépenses',
    render() {
      const s = S(), p = s.profile;
      const m = expMonth || N.today().slice(0, 7);
      const list = s.expenses.filter((x) => x.date.slice(0, 7) === m).sort((a, b) => (a.date < b.date ? 1 : -1));
      const total = N.sum(list, 'amount');
      const byCat = {}; list.forEach((x) => { byCat[x.cat] = (byCat[x.cat] || 0) + x.amount; });
      const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
      const months = [];
      for (let i = 5; i >= 0; i--) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); const k = N.dkey(d).slice(0, 7); months.push({ label: d.toLocaleDateString('fr-FR', { month: 'short' }), value: N.sum(s.expenses.filter((x) => x.date.slice(0, 7) === k), 'amount') }); }
      const perWeek = N.isHD() ? p.days.length : 0, cost = N.num(p.sessionCost);
      const monthLbl = N.fromKey(m + '-01').toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
      return `<div class="day-nav"><button class="icon-btn" data-m="-1" aria-label="Mois précédent">‹</button><b>${e(monthLbl)}</b><button class="icon-btn" data-m="1" aria-label="Mois suivant" ${m === N.today().slice(0, 7) ? 'disabled' : ''}>›</button></div>
      <div class="cards">
        <section class="card"><header class="card-head"><h2>Total du mois</h2><button class="btn primary" id="add-exp">＋ Dépense</button></header>
          <p class="big-num">${N.money(total)}</p>
          ${cats.length ? cats.map(([c, v]) => `<div class="meter info"><div class="meter-top"><span>${e(c)}</span><span><b>${N.money(v)}</b></span></div><div class="meter-track"><div class="meter-fill" style="width:${(v / total) * 100}%"></div></div></div>`).join('') : '<p class="empty">Aucune dépense ce mois-ci.</p>'}
        </section>
        <section class="card"><h2>Prévoir le budget</h2>
          ${cost && perWeek ? `<p>${perWeek} séance(s) par semaine × ${N.money(cost)} ≈ <b>${N.money(cost * perWeek * 52 / 12)}</b> par mois pour les séances seules, sans les médicaments, les analyses ni le transport.</p>` : '<p class="hint">Indiquez le coût d\'une séance dans Paramètres pour estimer le budget mensuel.</p>'}
          <h3>6 derniers mois</h3>${N.barsChart(months, 0, { title: 'Dépenses des 6 derniers mois' })}
          <p class="hint">Parlez de vos difficultés à l'assistante sociale de l'hôpital : des aides ou des tarifs sociaux existent parfois. Ne réduisez jamais vos séances sans avis médical.</p>
        </section>
        <section class="card wide"><h2>Détail</h2>
          ${list.length ? `<ul class="rows">${list.map((x) => `<li><span class="muted">${N.fmtDate(x.date, { day: 'numeric', month: 'short' })}</span><span class="grow">${e(x.cat)}${x.note ? ` <span class="muted">· ${e(x.note)}</span>` : ''}</span><b>${N.money(x.amount)}</b><button class="icon-btn" data-delexp="${x.id}" aria-label="Supprimer la dépense ${e(x.cat)}">🗑️</button></li>`).join('')}</ul>` : '<p class="empty">Rien d\'enregistré.</p>'}
          <p class="hint">Gardez aussi les reçus papier : ils peuvent être demandés par l'employeur, l'assurance ou l'assistante sociale.</p>
        </section></div>`;
    },
    mount(root, rerender) {
      root.addEventListener('click', (ev) => {
        const t = ev.target;
        const mb = t.closest('[data-m]'); if (mb) { const d = N.fromKey((expMonth || N.today().slice(0, 7)) + '-01'); d.setMonth(d.getMonth() + (+mb.dataset.m)); const k = N.dkey(d).slice(0, 7); expMonth = k >= N.today().slice(0, 7) ? null : k; rerender(); return; }
        const del = t.closest('[data-delexp]'); if (del) { S().expenses = S().expenses.filter((x) => x.id !== del.dataset.delexp); N.save(); rerender(); return; }
        if (t.closest('#add-exp')) {
          N.modal('Nouvelle dépense', `<div class="grid2"><label>Date<input type="date" name="date" value="${N.today()}" required></label>
            <label>Catégorie<select name="cat">${D.expenseCats.map((c) => `<option>${e(c)}</option>`).join('')}</select></label>
            <label>Montant (${e(N.region().currency || '')})<input name="amount" inputmode="numeric" required></label>
            <label>Note<input name="note" placeholder="ex. taxi, pharmacie…"></label></div>`, {
            onSubmit(d) {
              const amount = N.num(String(d.amount).replace(/\s/g, ''));
              if (!(amount > 0)) { N.toast('Indiquez un montant.', 'warn'); return false; }
              S().expenses.push({ id: N.uid(), date: d.date || N.today(), cat: d.cat, amount, note: d.note }); N.save(); rerender(); N.toast('Dépense enregistrée', 'ok');
            }
          });
        }
      });
    }
  };

  // ================= PLUS =================
  V.plus = {
    title: 'Plus',
    render() {
      const items = [
        ['#/seances', '🏥', N.isHD() ? 'Mes séances' : 'Mes échanges DP', 'Poids, tension, incidents'],
        ['#/acces', N.hasCatheter() ? '🩹' : '✋', 'Mon abord', N.hasCatheter() ? 'Cathéter : pansement, température' : 'Fistule : contrôle, protection'],
        ['#/analyses', '🧪', 'Analyses', 'Potassium, phosphore, Hb…'],
        ['#/suivi', '📈', 'Mon suivi', 'Poids, tension, ressenti'],
        ['#/rdv', '📅', 'Rendez-vous', 'Consultations, agenda'],
        ['#/depenses', '💰', 'Dépenses', 'Séances, médicaments, transport'],
        ['#/rapport', '🖨️', 'Rapport médecin', 'Synthèse imprimable'],
        ['#/apprendre', '📚', 'Comprendre', 'Fiches pratiques'],
        ['#/voyage', '✈️', 'Voyager', 'Dialyse de vacances'],
        ['#/demarches', '🤝', 'Démarches & soutien', 'Droits, associations'],
        ['#/urgence', '🚑', 'Urgence', 'Numéros, carte médicale'],
        ['#/parametres', '⚙️', 'Paramètres', 'Profil, limites, données']
      ];
      return `<nav class="menu-grid" aria-label="Toutes les rubriques">${items.map(([h, i, t0, d0]) => { const t = N.t(t0), d = N.t(d0); return `<a href="${h}" class="menu-item ${h === '#/urgence' ? 'danger' : ''}"><span class="mi-ico" aria-hidden="true">${i}</span><span><b>${t}</b><small>${d}</small></span></a>`; }).join('')}</nav>`;
    }
  };

  // ================= PARAMÈTRES / PROFIL =================
  function profileFields(p, st) {
    const sel = (name, opts, val) => `<select name="${name}">${opts.map(([v, l]) => `<option value="${v}" ${String(val) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
    return `
      <fieldset class="fs"><legend>Pays</legend><div class="grid2">
        <label>Je suis soigné(e) à / en${sel('country', Object.entries(D.regions).map(([k, r]) => [k, r.name]), st.country)}</label></div></fieldset>
      <fieldset class="fs"><legend>Moi</legend><div class="grid2">
        <label>Prénom<input name="name" value="${e(p.name)}" autocomplete="given-name"></label>
        <label>Année de naissance<input name="birthYear" inputmode="numeric" value="${e(p.birthYear)}"></label>
        <label>Groupe sanguin${sel('bloodGroup', [['', '—'], ['A+', 'A+'], ['A-', 'A-'], ['B+', 'B+'], ['B-', 'B-'], ['AB+', 'AB+'], ['AB-', 'AB-'], ['O+', 'O+'], ['O-', 'O-']], p.bloodGroup)}</label>
        <label>Greffe${sel('transplant', [['non', 'Pas de démarche'], ['bilan', 'Bilan pré-greffe en cours'], ['inscrit', 'Inscrit(e) sur liste']], p.transplant)}</label>
        <label>Allergies<input name="allergies" value="${e(p.allergies)}"></label>
        <label>Autres maladies<input name="conditions" value="${e(p.conditions)}" placeholder="ex. diabète, HTA"></label></div></fieldset>
      <fieldset class="fs"><legend>Ma dialyse</legend><div class="grid2">
        <label>Type${sel('dialysisType', [['hd', 'Hémodialyse en centre'], ['hdd', 'Hémodialyse à domicile'], ['dp', 'Dialyse péritonéale']], p.dialysisType)}</label>
        <label>Abord${sel('accessType', [['fav', 'Fistule artério-veineuse'], ['pontage', 'Pontage (prothèse)'], ['kt', 'Cathéter de dialyse'], ['kt_fav', 'Cathéter + fistule en maturation'], ['dp', 'Cathéter de DP']], p.accessType)}</label>
        <label>Bras de la fistule${sel('accessArm', [['gauche', 'Gauche'], ['droit', 'Droit']], p.accessArm)}</label>
        <label>Emplacement du cathéter${sel('catheterSite', ['jugulaire droite', 'jugulaire gauche', 'sous-clavier droit', 'sous-clavier gauche', 'fémoral droit', 'fémoral gauche'].map((x) => [x, x.charAt(0).toUpperCase() + x.slice(1)]), p.catheterSite)}</label>
        <label>Type de cathéter${sel('catheterTunnel', [['tunnelise', 'Tunnélisé (longue durée)'], ['non', 'Non tunnélisé (provisoire)'], ['nsp', 'Je ne sais pas']], p.catheterTunnel)}</label>
        <label>Date de pose du cathéter<input type="date" name="catheterDate" value="${e(p.catheterDate)}"></label>
        <label>Date de création de la fistule<input type="date" name="fistulaDate" value="${e(p.fistulaDate)}"></label>
        <label>Heure des séances<input type="time" name="sessionTime" value="${e(p.sessionTime)}"></label>
        <label>Durée d'une séance (min)<input name="sessionDuration" inputmode="numeric" value="${e(p.sessionDuration)}"></label>
        <label>Poids sec (kg)<input name="dryWeight" inputmode="decimal" value="${e(p.dryWeight)}"></label>
        <label>Coût d'une séance (${e((D.regions[st.country] || D.regions.XX).currency || 'montant')})<input name="sessionCost" inputmode="numeric" value="${e(p.sessionCost)}" placeholder="facultatif"></label></div>
        <fieldset><legend>Jours de séance</legend><div class="chips-check">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<label class="chip-check"><input type="checkbox" name="days" value="${d}" ${p.days.includes(d) ? 'checked' : ''}><span>${N.DAYS[d]}</span></label>`).join('')}</div></fieldset></fieldset>
      <fieldset class="fs"><legend>Mes limites (fixées avec l'équipe)</legend>
        <p class="hint">Repère pour la limite hydrique : 500 ml + vos urines sur 24 h. Demandez vos valeurs à votre néphrologue ou à la diététicienne.</p><div class="grid2">
        <label>Urines sur 24 h (ml)<input name="residualUrine" inputmode="numeric" value="${e(p.residualUrine)}"></label>
        <label>Limite de boissons (ml/jour)<input name="fluidLimit" inputmode="numeric" value="${e(p.fluidLimit)}"></label>
        <label>Potassium max (mg/jour)<input name="kLimit" inputmode="numeric" value="${e(p.kLimit)}"></label>
        <label>Phosphore max (mg/jour)<input name="pLimit" inputmode="numeric" value="${e(p.pLimit)}"></label>
        <label>Sodium max (mg/jour)<input name="naLimit" inputmode="numeric" value="${e(p.naLimit)}"></label>
        <label>Protéines (g/kg/jour)<input name="proteinTarget" inputmode="decimal" value="${e(p.proteinTarget)}"></label>
        <label>Alerte de prise de poids (kg)<input name="weightGainAlert" inputmode="decimal" value="${e(p.weightGainAlert)}"></label>
        <label>Contenants (ml, séparés par des virgules)<input name="containers" value="${e((st.containers || []).join(', '))}"></label></div></fieldset>
      <fieldset class="fs"><legend>Contacts</legend><div class="grid2">
        <label>Centre de dialyse<input name="centreName" value="${e(p.centreName)}"></label>
        <label>Téléphone du centre<input type="tel" name="centrePhone" value="${e(p.centrePhone)}"></label>
        <label>Néphrologue<input name="nephroName" value="${e(p.nephroName)}"></label>
        <label>Téléphone du néphrologue<input type="tel" name="nephroPhone" value="${e(p.nephroPhone)}"></label>
        <label>Proche à prévenir<input name="contactName" value="${e(p.contactName)}"></label>
        <label>Téléphone du proche<input type="tel" name="contactPhone" value="${e(p.contactPhone)}"></label>
        <label>Urgences de l'hôpital le plus proche<input type="tel" name="emergencyNumber" value="${e(st.emergencyNumber)}"></label>
        <label>Ambulance<input type="tel" name="ambulanceNumber" value="${e(st.ambulanceNumber)}"></label>
        <label>Police / secours<input type="tel" name="euNumber" value="${e(st.euNumber)}"></label></div>
        <p class="hint">${e((D.regions[st.country] || D.regions.XX).numbersHint || '')}</p></fieldset>`;
  }
  function readProfile(d) {
    const s = S(), p = s.profile;
    ['name', 'birthYear', 'bloodGroup', 'transplant', 'allergies', 'conditions', 'dialysisType', 'accessType', 'accessArm', 'catheterSite', 'catheterTunnel', 'catheterDate', 'fistulaDate', 'sessionTime', 'centreName', 'centrePhone', 'nephroName', 'nephroPhone', 'contactName', 'contactPhone'].forEach((k) => { if (k in d) p[k] = String(d[k]).trim(); });
    ['sessionDuration', 'sessionCost', 'dryWeight', 'residualUrine', 'fluidLimit', 'kLimit', 'pLimit', 'naLimit', 'proteinTarget', 'weightGainAlert'].forEach((k) => { if (k in d) { const n = N.num(d[k]); p[k] = n == null ? '' : n; } });
    p.days = [].concat(d.days || []).map(Number);
    if (d.country && d.country !== s.settings.country && D.regions[d.country]) {
      const r = D.regions[d.country], old = D.regions[s.settings.country] || {};
      s.settings.country = d.country;
      // Remplace les numéros par défaut de l'ancien pays par ceux du nouveau, sans toucher aux numéros saisis
      if (d.emergencyNumber === (old.emergencyNumber || '')) d.emergencyNumber = r.emergencyNumber;
      if (d.euNumber === (old.euNumber || '')) d.euNumber = r.euNumber;
    }
    ['emergencyNumber', 'euNumber', 'ambulanceNumber'].forEach((k) => { if (k in d) s.settings[k] = String(d[k]).trim(); });
    if (d.containers) { const c = d.containers.split(/[,;\s]+/).map(Number).filter((x) => x > 0 && x < 2000).slice(0, 6); if (c.length) s.settings.containers = c; }
    if (!N.num(p.fluidLimit)) p.fluidLimit = 500 + (N.num(p.residualUrine) || 0);
  }
  A.applySettings = function () {
    const st = S().settings;
    document.documentElement.style.setProperty('--fs', st.fontScale);
    document.documentElement.classList.toggle('hc', !!st.contrast);
  };
  V.parametres = {
    title: 'Paramètres',
    render() {
      const s = S(), st = s.settings;
      const notifState = !('Notification' in window) ? 'non disponibles sur cet appareil' : Notification.permission === 'granted' ? (st.notif ? 'activées' : 'autorisées mais désactivées') : Notification.permission === 'denied' ? 'bloquées dans le navigateur' : 'non activées';
      return `<div class="cards">
        <section class="card wide"><h2>Affichage</h2>
          <p><b>Langue / Fiteny</b></p>
          <div class="seg lang-seg" role="group" aria-label="Langue / Fiteny">${[['fr', 'Français'], ['mg', 'Malagasy']].map(([v, l]) => `<button class="seg-b ${st.lang === v ? 'on' : ''}" data-lang="${v}" aria-pressed="${st.lang === v}">${l}</button>`).join('')}</div>
          <p class="hint">En malgache : accueil, boissons, médicaments du jour, contrôle de l'abord et urgences. Les fiches détaillées et le rapport restent en français ; la carte médicale aussi, pour les soignants.</p>
          <div class="seg" role="group" aria-label="Taille du texte">${[[1, 'A', 'Normal'], [1.15, 'A+', 'Grand'], [1.3, 'A++', 'Très grand'], [1.5, 'A+++', 'Maximum']].map(([v, l, t]) => `<button class="seg-b ${st.fontScale === v ? 'on' : ''}" data-fs="${v}" aria-pressed="${st.fontScale === v}" title="${t}">${l}<small>${t}</small></button>`).join('')}</div>
          <label class="check-line"><input type="checkbox" id="hc" ${st.contrast ? 'checked' : ''}> Contraste élevé</label>
          <label class="check-line"><input type="checkbox" id="liq" ${st.countLiquidFoods ? 'checked' : ''}> Compter automatiquement les aliments liquides dans les boissons</label>
        </section>
        <section class="card wide"><h2>Rappels</h2><p>Notifications : <b>${notifState}</b></p>
          <button class="btn soft" id="notif">${st.notif ? 'Désactiver les notifications' : 'Activer les notifications'}</button>
          <p class="hint">Les rappels (médicaments, séance, fistule, rendez-vous) s'affichent quand l'application est ouverte ou installée. Pour des rappels garantis, ajoutez aussi vos séances et rendez-vous à l'agenda du téléphone (rubrique Rendez-vous).</p></section>
        <form class="card wide" id="profile-form"><h2>Mon profil médical</h2>${profileFields(s.profile, st)}<button class="btn primary block big" type="submit">Enregistrer le profil</button></form>
        <section class="card wide"><h2>Mes données</h2>
          <p>🔒 Vos données restent <b>uniquement sur cet appareil</b>. Aucune donnée n'est envoyée sur Internet. Pensez à faire une sauvegarde régulière.</p>
          <div class="btn-row"><button class="btn soft" id="export">💾 Sauvegarder (fichier)</button><label class="btn soft file-btn">📂 Restaurer<input type="file" id="import" accept="application/json,.json" hidden></label>
          <button class="btn ghost danger-txt" id="wipe">🗑️ Tout effacer</button></div></section>
        <section class="card wide"><h2>À propos</h2><p><b>NéphroCompagnon</b> aide à gérer au quotidien l'insuffisance rénale chronique traitée par dialyse.</p>
          <p class="alert info"><span>⚕️</span><span>Cette application est un outil d'aide personnelle. Elle <b>ne remplace pas l'avis de votre équipe médicale</b>. Les valeurs nutritionnelles et les cibles sont indicatives. En cas de doute ou de symptôme inquiétant, contactez votre centre ou les urgences.</span></p></section>
      </div>`;
    },
    mount(root, rerender) {
      const s = S();
      root.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { s.settings.lang = b.dataset.lang; N.save(); rerender(); }));
      root.querySelectorAll('[data-fs]').forEach((b) => b.addEventListener('click', () => { s.settings.fontScale = +b.dataset.fs; N.save(); A.applySettings(); rerender(); }));
      root.querySelector('#hc').addEventListener('change', (ev) => { s.settings.contrast = ev.target.checked; N.save(); A.applySettings(); });
      root.querySelector('#liq').addEventListener('change', (ev) => { s.settings.countLiquidFoods = ev.target.checked; N.save(); });
      root.querySelector('#notif').addEventListener('click', async () => {
        if (s.settings.notif) { s.settings.notif = false; N.save(); return rerender(); }
        if (!('Notification' in window)) return N.toast('Les notifications ne sont pas disponibles ici. Installez l\'application sur l\'écran d\'accueil.', 'warn');
        const r = await Notification.requestPermission();
        s.settings.notif = r === 'granted'; N.save();
        N.toast(r === 'granted' ? 'Notifications activées' : 'Notifications refusées par le navigateur', r === 'granted' ? 'ok' : 'warn');
        rerender();
      });
      root.querySelector('#profile-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target), d = {};
        for (const [k, v] of fd.entries()) { if (k in d) d[k] = [].concat(d[k], v); else d[k] = v; }
        if (!('days' in d)) d.days = [];
        readProfile(d); N.save(); N.toast('Profil enregistré', 'ok'); rerender();
      });
      root.querySelector('#export').addEventListener('click', () => { N.download('nephrocompagnon-sauvegarde-' + N.today() + '.json', JSON.stringify(S(), null, 2), 'application/json'); N.toast('Sauvegarde créée', 'ok'); });
      root.querySelector('#import').addEventListener('change', (ev) => {
        const f = ev.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try { const obj = JSON.parse(r.result); if (!obj || typeof obj !== 'object' || !obj.profile) throw new Error('format'); N.confirmDlg('Remplacer toutes les données actuelles par cette sauvegarde ?', () => { N.replace(obj); A.applySettings(); N.toast('Sauvegarde restaurée', 'ok'); rerender(); }, 'Restaurer'); }
          catch (err) { N.toast('Fichier de sauvegarde invalide.', 'danger'); }
        };
        r.readAsText(f);
      });
      root.querySelector('#wipe').addEventListener('click', () => N.confirmDlg('Effacer définitivement toutes vos données de cet appareil ? Faites une sauvegarde avant si besoin.', () => { N.reset(); A.applySettings(); location.hash = '#/'; NCApp.route(); }, 'Tout effacer'));
    }
  };

  // ================= BIENVENUE (premier lancement) =================
  V.bienvenue = {
    title: 'Bienvenue',
    render() {
      const s = S();
      return `<section class="welcome">
        <div class="welcome-hero"><img src="icons/icon.svg" alt="" width="72" height="72"><h1>NéphroCompagnon</h1><p class="lead">${N.t('Votre assistant au quotidien pour vivre mieux avec la dialyse.')}</p>
          <div class="seg lang-seg" role="group" aria-label="Langue / Fiteny">${[['fr', 'Français'], ['mg', 'Malagasy']].map(([v, l]) => `<button type="button" class="seg-b ${s.settings.lang === v ? 'on' : ''}" data-lang="${v}" aria-pressed="${s.settings.lang === v}">${l}</button>`).join('')}</div></div>
        <ul class="features">${['💧 Suivi des boissons et de la prise de poids', '🍽️ Potassium, phosphore et sel dans vos repas', '💊 Rappels de médicaments et suivi du stock', '✋ Contrôle quotidien de la fistule', '🧪 Analyses, séances et rapport pour le médecin', '🚑 Urgences et carte médicale'].map((x) => `<li>${e(N.t(x))}</li>`).join('')}</ul>
        <p class="alert info"><span>🔒</span><span>${N.t('Vos données restent sur votre appareil. Rien n\'est envoyé sur Internet.')}</span></p>
        <form id="onb" class="card">${profileFields(s.profile, s.settings)}
          <p class="hint">Vous pourrez tout modifier plus tard dans Paramètres. Les limites proposées sont des valeurs courantes : <b>confirmez-les avec votre équipe</b>.</p>
          <button class="btn primary block big" type="submit">${N.t('Commencer')}</button></form>
        <button class="btn ghost block" id="demo">${N.t('Découvrir avec des données d\'exemple')}</button>
        <p class="hint center">${N.t('Cette application ne remplace pas l\'avis médical.')}</p></section>`;
    },
    mount(root) {
      root.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { S().settings.lang = b.dataset.lang; N.save(); NCApp.route(); }));
      root.querySelector('#onb').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target), d = {};
        for (const [k, v] of fd.entries()) { if (k in d) d[k] = [].concat(d[k], v); else d[k] = v; }
        if (!('days' in d)) d.days = [];
        readProfile(d); S().onboarded = true; N.save(); location.hash = '#/'; NCApp.route();
        N.toast('Bienvenue ! Commencez par ajouter vos médicaments.', 'ok');
      });
      root.querySelector('#demo').addEventListener('click', () => { A.loadDemo(); location.hash = '#/'; NCApp.route(); N.toast('Données d\'exemple chargées. Vous pourrez tout effacer dans Paramètres.', 'info'); });
    }
  };

  // ================= Données de démonstration =================
  A.loadDemo = function () {
    const s = N.defaults();
    const rnd = (a, b) => a + Math.random() * (b - a);
    Object.assign(s.profile, { name: 'Hery', birthYear: '1962', dialysisType: 'hd', days: [1, 3, 5], sessionTime: '07:00', sessionDuration: 240, dryWeight: 68, residualUrine: 250, fluidLimit: 750,
      accessType: 'kt_fav', accessArm: 'gauche', catheterSite: 'jugulaire droite', catheterTunnel: 'non', catheterDate: N.dkey(Date.now() - 38 * N.DAY), fistulaDate: N.dkey(Date.now() - 30 * N.DAY), sessionCost: 250000,
      bloodGroup: 'O+', allergies: 'Pénicilline', conditions: 'Hypertension, diabète de type 2', centreName: 'Centre de dialyse (exemple)', centrePhone: '0340000000',
      nephroName: 'Dr Rakoto (exemple)', nephroPhone: '0340000001', contactName: 'Voahangy (épouse)', contactPhone: '0330000000', transplant: 'non' });
    s.settings.country = 'MG';
    s.settings.lang = (N.state && N.state.settings.lang) || 'fr';
    s.onboarded = true;
    s.meds = [
      { id: 'm1', name: 'Carbonate de sevelamer', dose: '800 mg', category: 'Chélateur du phosphore', times: ['08:00', '12:30', '19:30'], when: 'all', withMeals: true, stock: 64, perDose: 1, note: '' },
      { id: 'm2', name: 'Amlodipine', dose: '5 mg', category: 'Antihypertenseur', times: ['20:00'], when: 'all', withMeals: false, stock: 25, perDose: 1, note: 'le soir, après la séance' },
      { id: 'm3', name: 'Alfacalcidol', dose: '0,25 µg', category: 'Vitamine D', times: ['08:00'], when: 'all', withMeals: false, stock: 40, perDose: 1 },
      { id: 'm4', name: 'Kayexalate', dose: '1 cuillère', category: 'Chélateur du potassium', times: ['12:30'], when: 'nondialysis', withMeals: true, stock: null, perDose: 1, renewal: N.dkey(Date.now() + 6 * N.DAY) },
      { id: 'm5', name: 'Metformine (exemple à adapter)', dose: '', category: 'Diabète', times: ['08:00'], when: 'all', withMeals: true, stock: null, perDose: 1, paused: true }
    ];
    let post = 68.2;
    for (let i = 30; i >= 0; i--) {
      const d = new Date(Date.now() - i * N.DAY), k = N.dkey(d);
      const dd = [1, 3, 5].includes(d.getDay());
      if (i > 0) {
        s.vitals.push({ id: N.uid(), ts: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 7, 15).getTime(), weight: +(post + rnd(0.6, 1.6)).toFixed(1), sys: Math.round(rnd(128, 152)), dia: Math.round(rnd(72, 88)), pulse: Math.round(rnd(68, 84)) });
        [150, 200, 150, 30, 150].slice(0, 3 + Math.floor(rnd(0, 3))).forEach((ml, j) => s.fluids.push({ id: N.uid(), ts: d.getTime() - (5 - j) * 3 * 3600000, ml, label: 'Verre' }));
        const tp = i === 12 ? 37.9 : +rnd(36.4, 37.2).toFixed(1);
        s.access.push({ id: N.uid(), date: k, ts: d.getTime(), thrill: true, temp: tp, dressing: i === 9 ? 'mouillé' : 'ok', signs: i === 12 ? ['Rougeur autour du cathéter'] : i === 9 ? ['Pansement mouillé'] : [], note: '' });
        const log = s.medLog[k] = {};
        s.meds.forEach((m) => { if (m.paused || (m.when === 'nondialysis' && dd)) return; m.times.forEach((t) => { if (Math.random() > 0.08) log[m.id + '@' + t] = d.getTime(); }); });
        if (i % 2 === 0) s.journal.push({ id: N.uid(), ts: d.getTime() - 2 * 3600000, energy: Math.round(rnd(2, 4.4)), mood: Math.round(rnd(2.6, 4.6)), sleep: Math.round(rnd(2, 4.4)), itch: Math.round(rnd(1, 3.4)), symptoms: Math.random() > 0.6 ? ['Crampes'] : [], note: '' });
      }
      if (dd && i > 0) {
        const pre = +(post + rnd(1.5, 3.1) + (d.getDay() === 1 ? 0.6 : 0)).toFixed(1);
        post = +(68 + rnd(-0.2, 0.5)).toFixed(1);
        s.expenses.push({ id: N.uid(), date: k, cat: 'Séance de dialyse', amount: 250000, note: '' });
        if (d.getDay() === 1) s.expenses.push({ id: N.uid(), date: k, cat: 'Transport', amount: 60000, note: 'Taxi aller-retour de la semaine' });
        s.sessions.push({ id: N.uid(), date: k, time: '07:00', duration: 240, weightPre: pre, weightPost: post, bpPreS: Math.round(rnd(135, 160)), bpPreD: Math.round(rnd(75, 90)), bpPostS: Math.round(rnd(112, 130)), bpPostD: Math.round(rnd(65, 78)), incidents: Math.random() > 0.75 ? ['Crampes'] : [], note: '' });
      }
    }
    const t = new Date(); const tk = N.dkey(t);
    s.vitals.push({ id: N.uid(), ts: new Date(t.getFullYear(), t.getMonth(), t.getDate(), 7, 10).getTime(), weight: +(post + 1.9).toFixed(1), sys: 142, dia: 84, pulse: 76 });
    s.fluids.push({ id: N.uid(), ts: new Date(t.getFullYear(), t.getMonth(), t.getDate(), 8, 0).getTime(), ml: 150, label: 'Café' });
    s.meals.push({ id: N.uid(), ts: new Date(t.getFullYear(), t.getMonth(), t.getDate(), 8, 0).getTime(), foodId: 'pain_ss', name: 'Pain sans sel', grams: 60, meal: 'Petit-déjeuner', k: 78, p: 66, na: 6, pr: 4.8 });
    s.meals.push({ id: N.uid(), ts: new Date(t.getFullYear(), t.getMonth(), t.getDate(), 8, 0).getTime(), foodId: 'confiture', name: 'Confiture', grams: 20, meal: 'Petit-déjeuner', k: 16, p: 2, na: 2, pr: 0.1 });
    s.medLog[tk] = { 'm1@08:00': Date.now(), 'm3@08:00': Date.now() };
    [[90, { k: 5.9, p: 2.1, ca: 2.2, pth: 610, hb: 10.1, ferritine: 260, alb: 36, ktv: 1.3, bic: 21 }], [60, { k: 5.6, p: 1.95, ca: 2.25, pth: 540, hb: 10.6, ferritine: 310, alb: 37, ktv: 1.35, bic: 22 }], [30, { k: 5.3, p: 1.7, ca: 2.3, pth: 480, hb: 11, ferritine: 350, alb: 38, ktv: 1.42, bic: 23 }], [3, { k: 5.7, p: 1.62, ca: 2.28, pth: 450, hb: 11.2, ferritine: 380, alb: 38, ktv: 1.4, bic: 23, crp: 3 }]]
      .forEach(([ago, values]) => s.labs.push({ id: N.uid(), date: N.dkey(Date.now() - ago * N.DAY), values }));
    s.appts.push({ id: N.uid(), ts: new Date(t.getFullYear(), t.getMonth(), t.getDate() + 5, 10, 30).getTime(), title: 'Consultation néphrologue', place: 'Hôpital, service de néphrologie', notes: 'Demander si je peux reprendre la marche quotidienne. Crampes en fin de séance.' });
    s.appts.push({ id: N.uid(), ts: new Date(t.getFullYear(), t.getMonth(), t.getDate() + 12, 14, 0).getTime(), title: 'Chirurgien vasculaire : contrôle de la fistule', place: '', notes: 'Demander quand le cathéter pourra être retiré.' });
    [[25, 'Médicaments', 180000, 'Pharmacie'], [18, 'Analyses', 95000, 'Bilan mensuel'], [10, 'EPO / injections', 120000, ''], [4, 'Matériel / pansements', 30000, '']].forEach(([ago, cat, amount, note]) => s.expenses.push({ id: N.uid(), date: N.dkey(Date.now() - ago * N.DAY), cat, amount, note }));
    N.replace(s);
    A.applySettings();
  };
})();
