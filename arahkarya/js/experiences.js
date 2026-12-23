(() => {
  'use strict';
  const root = document.getElementById('experience-compare');
  const progress = AK.storage.get(AK.KEYS.sim, {});
  const tried = AK.FIELDS.filter(f => AK.ui.hasStudioWork(progress[f.id]?.studio));
  const esc = AK.ui.esc;
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);
  const locProj = (id) => (AK.i18n ? AK.i18n.project(id) : AK.projects[id]);
  const chosen = tried.slice(0, 2).map(f => f.id);
  const interestKeyMap = {
    'Ya, ingin mencoba lagi': 'studio.next.interest.1',
    'Masih ingin mempertimbangkan': 'studio.next.interest.2',
    'Lebih tertarik mencoba bidang lain': 'studio.next.interest.3'
  };
  function card(index) {
    const f = AK.ui.field(chosen[index]), lf = locField(f), lp = locProj(f.id), s = progress[f.id].studio, run = s.run || {};
    const snapshot = run.final || run.first;
    const product = snapshot ? AK.deliverySummary(f.id, snapshot.art, snapshot.choice || {}) : t('sim.exp.draft');
    const phase = run.final ? t('sim.exp.phase.final') : run.first ? t('sim.exp.phase.rev') : t('sim.exp.phase.init');
    const options = tried.map(tr => '<option value="' + tr.id + '"' + (f.id === tr.id ? ' selected' : '') + (chosen[1 - index] === tr.id ? ' disabled' : '') + '>' + esc(locField(tr).name) + '</option>').join('');
    const interestDisp = s.interest ? (interestKeyMap[s.interest] ? t(interestKeyMap[s.interest]) : s.interest) : t('sim.exp.unrecorded');
    return `<article class="experience-card"><label for="cmp-work-${index}">${esc(t('sim.exp.field', { n: index + 1 }))}</label>
      <select id="cmp-work-${index}" data-side="${index}" class="form-select">${options}</select>
      <h3>${esc(lp.title)}</h3><p class="session-state">${esc(phase)}</p>
      <dl><dt>${esc(t('sim.exp.last'))}</dt><dd>${esc(product)}</dd>
      <dt>${esc(t('sim.exp.again'))}</dt><dd>${esc(interestDisp)}</dd>
      <dt>${esc(t('sim.exp.challenge'))}</dt><dd>${esc(s.challenge || t('sim.exp.unrecorded'))}</dd>
      <dt>${esc(t('sim.exp.train'))}</dt><dd>${esc(s.reflection || t('sim.exp.unrecorded'))}</dd></dl>
      <div class="session-actions"><a class="btn btn-primary btn-sm" href="rencana-belajar.html?bidang=${f.id}">${esc(t('sim.exp.toplan'))}</a>
      <a class="btn btn-outline-primary btn-sm" href="${AK.ui.studioUrl(f.id)}">${esc(t('sim.exp.openstudio'))}</a></div></article>`;
  }
  function render() {
    const cells = chosen.map((_, i) => card(i));
    if (chosen.length < 2) {
      cells.push('<div class="compare-empty"><i class="bi bi-journals" aria-hidden="true"></i><h3>' + esc(chosen.length ? t('sim.exp.empty2.h3') : t('sim.exp.empty1.h3')) + '</h3><p>' + esc(chosen.length ? t('sim.exp.empty2.p') : t('sim.exp.empty1.p')) + '</p><a href="#career-studios" class="btn btn-outline-primary btn-sm">' + esc(t('sim.exp.pick')) + '</a></div>');
    }
    root.innerHTML = cells.join('');
  }
  render();
  root.onchange = e => {
    if (!e.target.matches('[data-side]')) return;
    const i = Number(e.target.dataset.side), id = e.target.value;
    if (tried.some(f => f.id === id) && id !== chosen[1 - i]) chosen[i] = id;
    render(); document.getElementById('cmp-work-' + i).focus({ preventScroll: true });
  };
  document.addEventListener('ak:langchange', render);
})();
