/* ==========================================================================
   ArahKarya — explore.js
   Katalog bidang: pencarian, filter jenjang/kesulitan/durasi, pengurutan,
   detail bidang (course pemula), dan empty state.
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK; const esc = AK.ui.esc;
  const $ = (id) => document.getElementById(id);
  const LEVEL_ORDER = { Pemula: 0, Menengah: 1 };
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);

  function filtered() {
    const q = $('f-q').value.trim().toLowerCase();
    const jenjang = $('f-jenjang').value; const level = $('f-level').value; const dur = $('f-dur').value; const sort = $('f-sort').value;
    let list = AK.FIELDS.filter((f) => {
      const lf = locField(f);
      const hay = (f.name + ' ' + f.desc + ' ' + f.skills.join(' ') + ' ' + f.tools.join(' ') + ' ' +
        lf.name + ' ' + lf.desc + ' ' + lf.skills.join(' ') + ' ' + lf.tools.join(' ')).toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (jenjang && !f.jenjang.includes(jenjang)) return false;
      if (level && f.level !== level) return false;
      if (dur === 'short' && f.minutes > 10) return false;
      if (dur === 'mid' && (f.minutes < 11 || f.minutes > 12)) return false;
      if (dur === 'long' && f.minutes <= 12) return false;
      return true;
    });
    const loc = AK.i18n ? AK.i18n.locale() : 'id';
    list = list.slice().sort((a, b) => {
      const la = locField(a), lb = locField(b);
      if (sort === 'dur-asc') return a.minutes - b.minutes || la.name.localeCompare(lb.name, loc);
      if (sort === 'dur-desc') return b.minutes - a.minutes || la.name.localeCompare(lb.name, loc);
      if (sort === 'level') return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || la.name.localeCompare(lb.name, loc);
      return la.name.localeCompare(lb.name, loc);
    });
    return list;
  }

  function action(f) { return AK.ui.studioAction(AK.storage.get(AK.KEYS.sim, {})[f.id]?.studio, t('explore.card.start')); }

  function card(f, recommended) {
    const lf = locField(f);
    const lvl = AK.i18n ? AK.i18n.levelLabel(f.level) : f.level;
    return '<div class="col-md-6 col-lg-4"><article class="ak-card ak-card-hover ak-field-card h-100 d-flex flex-column"><div class="ak-field-top"><div class="d-flex justify-content-between align-items-start mb-3"><span class="ak-icon-box"><i class="bi ' + f.icon + '" aria-hidden="true"></i></span>' + (recommended ? '<span class="ak-badge ak-badge-gold"><i class="bi bi-stars" aria-hidden="true"></i>' + esc(t('explore.card.rec')) + '</span>' : '') + '</div><h2 class="h5">' + esc(lf.name) + '</h2><p class="text-muted small">' + esc(lf.desc) + '</p><div class="ak-meta mb-3"><span class="ak-badge"><i class="bi bi-clock" aria-hidden="true"></i>' + f.minutes + ' ' + esc(t('ui.minute')) + '</span><span class="ak-badge"><i class="bi bi-speedometer2" aria-hidden="true"></i>' + esc(lvl) + '</span><span class="ak-badge"><i class="bi bi-tools" aria-hidden="true"></i>' + esc(t('explore.card.skills', { n: lf.skills.length })) + '</span></div></div>'
      + '<div class="p-3 pt-0 mt-auto d-flex flex-wrap gap-2"><a class="btn btn-primary btn-sm" href="' + AK.ui.studioUrl(f.id) + '">' + esc(action(f)) + '</a><a class="btn btn-outline-primary btn-sm" href="jalur-karier.html?bidang=' + f.id + '">' + esc(t('explore.card.career')) + '</a><button class="btn btn-link btn-sm" type="button" data-detail="' + f.id + '">' + esc(t('ui.detail')) + '</button></div></article></div>';
  }

  function render() {
    const list = filtered();
    const res = AK.ui.getResult();
    const topField = res ? AK.DIMS[res.topDims[0]].field : null;
    $('field-grid').innerHTML = list.map((f) => card(f, f.id === topField)).join('');
    $('field-empty').hidden = list.length > 0;
    $('f-count').textContent = t('explore.count', { n: list.length, total: AK.FIELDS.length });
    document.querySelectorAll('[data-detail]').forEach((b) => b.addEventListener('click', () => detail(b.dataset.detail)));
  }

  function detail(id) {
    const f = AK.ui.field(id);
    const lf = locField(f);
    const lvl = AK.i18n ? AK.i18n.levelLabel(f.level) : f.level;
    const jenjang = f.jenjang.map(j => (AK.i18n ? AK.i18n.jenjangLabel(j) : j)).join(', ');
    AK.ui.modal({
      id: 'field-modal', title: lf.name,
      body: '<p>' + esc(lf.desc) + '</p><div class="ak-meta mb-3"><span class="ak-badge"><i class="bi bi-clock" aria-hidden="true"></i>' + esc(t('explore.modal.simmin', { m: f.minutes })) + '</span><span class="ak-badge"><i class="bi bi-speedometer2" aria-hidden="true"></i>' + esc(lvl) + '</span><span class="ak-badge"><i class="bi bi-people" aria-hidden="true"></i>' + esc(jenjang) + '</span></div>'
        + '<h3 class="h6">' + esc(t('explore.modal.skills')) + '</h3><ul class="ak-pill-list mb-3">' + lf.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>'
        + '<h3 class="h6">' + esc(t('explore.modal.tools')) + '</h3><ul class="ak-pill-list mb-3">' + lf.tools.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>'
        + '<h3 class="h6">' + esc(t('explore.modal.course')) + '</h3><ol class="mb-0">' + lf.course.map((c) => '<li>' + esc(c) + '</li>').join('') + '</ol>',
      footer: '<a class="btn btn-outline-primary" href="jalur-karier.html?bidang=' + f.id + '">' + esc(t('explore.card.career')) + '</a><a class="btn btn-primary" href="' + AK.ui.studioUrl(f.id) + '">' + esc(action(f)) + '</a>'
    });
  }

  function reset() {
    $('f-q').value = ''; $('f-jenjang').value = ''; $('f-level').value = ''; $('f-dur').value = ''; $('f-sort').value = 'name'; render();
  }

  AK.ui.onReady(function () {
    const q = AK.ui.param('q'); if (q) $('f-q').value = q;
    ['f-jenjang', 'f-level', 'f-dur', 'f-sort'].forEach((id) => $(id).addEventListener('change', render));
    $('f-q').addEventListener('input', AK.ui.debounce(render, 150));
    $('filter-form').addEventListener('submit', (e) => e.preventDefault());
    $('f-reset').addEventListener('click', reset); $('f-reset2').addEventListener('click', reset);
    render();
    document.addEventListener('ak:langchange', render);
  });
})();
