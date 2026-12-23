/* ==========================================================================
   ArahKarya — result.js
   Halaman hasil: profil minat, rekomendasi jurusan + alasan, rekomendasi
   karier, perbandingan jurusan, simpan rekomendasi, dan langkah berikutnya.
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK; const esc = AK.ui.esc;
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const major = (id) => {
    const m = AK.MAJORS.find((x) => x.id === id);
    return AK.i18n ? AK.i18n.major(m) : m;
  };
  const locField = (id) => {
    const f = AK.ui.field(id);
    return AK.i18n ? AK.i18n.field(f) : f;
  };
  const dimLabel = (d) => (AK.i18n ? AK.i18n.dimLabel(d) : AK.DIMS[d].label);
  let result = null;

  function appearCount(d) { let n = 0; AK.QUESTIONS.forEach((q) => q.options.forEach((o) => { if (o.dim === d) n++; })); return n; }
  function chosenCount(d) { let n = 0; AK.QUESTIONS.forEach((q, i) => { const a = result.answers && result.answers[i]; if (a !== undefined && q.options[a] && q.options[a].dim === d) n++; }); return n; }

  function reasonFor(m) {
    const heavy = Object.keys(m.w).sort((a, b) => m.w[b] - m.w[a]).slice(0, 2);
    const scores = heavy.map((d) => result.profile[d] + '%').join(t('result.majors.and'));
    const picks = heavy.map((d) => t('result.majors.pick', { chosen: chosenCount(d), appear: appearCount(d), dim: dimLabel(d) })).join(t('result.majors.and2'));
    return t('result.majors.reason', { major: m.name, dims: heavy.map(dimLabel).join(t('result.majors.and')), scores: scores, picks: picks });
  }

  function savedList() { return AK.storage.get(AK.KEYS.saved, []); }
  function isSaved(id) { return savedList().some((s) => s.id === id); }
  function toggleSave(id) {
    const list = savedList(); const m = major(id);
    const idx = list.findIndex((s) => s.id === id);
    if (idx >= 0) { list.splice(idx, 1); AK.ui.toast(t('result.toast.unsaved'), 'info'); }
    else { const sc = result.majors.find((x) => x.id === id).score; list.push({ id: id, type: 'jurusan', name: m.name, score: sc, savedAt: new Date().toISOString() }); AK.ui.toast(t('result.toast.saved', { major: m.name })); }
    AK.storage.set(AK.KEYS.saved, list);
  }

  function emptyState(root) {
    root.innerHTML = '<div class="ak-empty"><i class="bi bi-clipboard2-pulse ak-empty-icon" aria-hidden="true"></i><h2 class="h4 mt-3">' + esc(t('result.empty.h2')) + '</h2><p class="text-muted mx-auto" style="max-width:46ch">' + esc(t('result.empty.p')) + '</p><a class="btn btn-primary btn-lg" href="tes-minat.html">' + esc(t('result.empty.btn')) + '</a></div>';
  }

  function compareTable(aId, bId) {
    const rows = [aId, bId].map((id) => { const m = major(id); const sc = result.majors.find((x) => x.id === id).score; return { m, sc }; });
    const f = (m) => locField(m.field);
    const cell = (fn) => rows.map((r) => '<td data-label="' + esc(r.m.name) + '">' + fn(r) + '</td>').join('');
    return '<div class="table-responsive"><table class="table ak-table ak-table-stack align-middle mb-0"><thead><tr><th scope="col">' + esc(t('result.cmp.aspect')) + '</th>' + rows.map((r) => '<th scope="col">' + esc(r.m.name) + '</th>').join('') + '</tr></thead><tbody>'
      + '<tr><th scope="row">' + esc(t('result.cmp.fit')) + '</th>' + cell((r) => '<span class="ak-match">' + r.sc + '</span> / 100') + '</tr>'
      + '<tr><th scope="row">' + esc(t('result.cmp.dims')) + '</th>' + cell((r) => Object.keys(r.m.w).sort((a, b) => r.m.w[b] - r.m.w[a]).slice(0, 2).map(dimLabel).join(', ')) + '</tr>'
      + '<tr><th scope="row">' + esc(t('result.cmp.skills')) + '</th>' + cell((r) => esc(r.m.skills.join(', '))) + '</tr>'
      + '<tr><th scope="row">' + esc(t('result.cmp.careers')) + '</th>' + cell((r) => esc(r.m.careers.join(', '))) + '</tr>'
      + '<tr><th scope="row">' + esc(t('result.cmp.try')) + '</th>' + cell((r) => '<a href="' + AK.ui.studioUrl(f(r.m).id) + '">' + esc(t('result.cmp.sim', { field: f(r.m).name })) + '</a>') + '</tr>'
      + '</tbody></table></div>';
  }

  function render() {
    const root = document.getElementById('result-root');
    const prevA = document.getElementById('cmp-a')?.value;
    const prevB = document.getElementById('cmp-b')?.value;
    result = AK.ui.getResult();
    if (!result) { emptyState(root); return; }
    const dims = result.topDims;
    const topField = AK.DIMS[dims[0]].field;
    const top3 = result.majors.slice(0, 3);
    const careers = []; top3.forEach((r) => major(r.id).careers.forEach((c) => { if (!careers.some((x) => x.c === c)) careers.push({ c: c, from: major(r.id).name, field: major(r.id).field }); }));
    const d = new Date(result.answeredAt);
    const when = isNaN(d) ? '' : d.toLocaleDateString(AK.i18n ? AK.i18n.locale() : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const src = AK.i18n ? AK.i18n.dataSource() : AK.DATA_SOURCE;
    const upd = AK.i18n ? AK.i18n.dataUpdated() : AK.DATA_UPDATED;

    let html = '';
    html += '<section class="ak-card p-4 mb-4" aria-labelledby="sum-h"><div class="row g-3 align-items-center"><div class="col-lg-8"><h2 id="sum-h" class="h4">' + esc(t('result.summary.h2')) + '</h2><p class="mb-2">' + t('result.summary.lead', { d1: esc(dimLabel(dims[0])), d2: esc(dimLabel(dims[1])), d3: esc(dimLabel(dims[2])) }) + '</p><p class="small text-muted mb-0">' + t('result.summary.meta', { when: esc(when), n: AK.QUESTIONS.length, total: AK.QUESTIONS.length }) + '</p></div><div class="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end"><a class="btn btn-outline-primary" href="tes-minat.html"><i class="bi bi-arrow-repeat me-1" aria-hidden="true"></i>' + esc(t('result.retake')) + '</a></div></div></section>';

    html += '<div class="row g-4 mb-4"><div class="col-lg-6"><section class="ak-card p-4 h-100" aria-labelledby="prof-h"><h2 id="prof-h" class="h5 mb-3">' + esc(t('result.profile.h2')) + '</h2>'
      + dims.map((dd) => '<div class="ak-score-row"><div class="d-flex justify-content-between small fw-semibold mb-1"><span><i class="bi ' + AK.DIMS[dd].icon + ' me-1" aria-hidden="true"></i>' + esc(dimLabel(dd)) + '</span><span>' + result.profile[dd] + '%</span></div><div class="progress" role="progressbar" aria-label="' + esc(dimLabel(dd)) + ' ' + result.profile[dd] + '%" aria-valuenow="' + result.profile[dd] + '" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:' + result.profile[dd] + '%"></div></div></div>').join('')
      + '</section></div><div class="col-lg-6"><section class="ak-card p-4 h-100" aria-labelledby="skill-h"><h2 id="skill-h" class="h5 mb-3">' + esc(t('result.skills.h2')) + '</h2><p class="small text-muted">' + esc(t('result.skills.sub')) + '</p>'
      + dims.slice(0, 3).map((dd) => { const f = locField(AK.DIMS[dd].field); return '<div class="mb-3"><div class="fw-semibold small mb-1">' + esc(dimLabel(dd)) + '</div><ul class="ak-pill-list">' + f.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul></div>'; }).join('')
      + '</section></div></div>';

    html += '<section class="mb-4" aria-labelledby="rec-h"><div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3"><h2 id="rec-h" class="h4 mb-0">' + esc(t('result.majors.h2')) + '</h2></div><div class="row g-3">'
      + top3.map((r, i) => { const m = major(r.id); const sv = isSaved(m.id);
        return '<div class="col-lg-4"><article class="ak-card p-4 h-100 d-flex flex-column"><div class="d-flex justify-content-between align-items-start mb-2"><span class="ak-step-num">' + (i + 1) + '</span><div class="text-end"><div class="fs-3 fw-bold ak-match">' + r.score + '</div><div class="small text-muted">' + esc(t('result.majors.match')) + '</div></div></div>'
          + '<h3 class="h5">' + esc(m.name) + '</h3><p class="small text-muted">' + esc(reasonFor(m)) + '</p>'
          + '<div class="small fw-semibold mb-1">' + esc(t('result.majors.relskills')) + '</div><ul class="ak-pill-list mb-3">' + m.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>'
          + '<p class="small text-muted mb-3 mt-auto">' + esc(t('result.majors.source', { src: src, upd: upd })) + '</p>'
          + '<div class="d-flex flex-wrap gap-2"><button class="btn btn-sm ' + (sv ? 'btn-primary' : 'btn-outline-primary') + '" type="button" data-save="' + m.id + '" aria-pressed="' + sv + '"><i class="bi ' + (sv ? 'bi-bookmark-check-fill' : 'bi-bookmark') + ' me-1" aria-hidden="true"></i>' + esc(t(sv ? 'result.majors.saved' : 'result.majors.save')) + '</button><button class="btn btn-sm btn-outline-primary" type="button" data-compare="' + m.id + '"><i class="bi bi-columns-gap me-1" aria-hidden="true"></i>' + esc(t('result.majors.compare')) + '</button><a class="btn btn-sm btn-outline-primary" href="jalur-karier.html?bidang=' + m.field + '">' + esc(t('result.majors.career')) + '</a><a class="btn btn-sm btn-primary" href="' + AK.ui.studioUrl(m.field) + '">' + esc(t('result.majors.try')) + '</a></div></article></div>'; }).join('')
      + '</div></section>';

    html += '<section class="ak-card p-4 mb-4" aria-labelledby="car-h"><h2 id="car-h" class="h4 mb-3">' + esc(t('result.careers.h2')) + '</h2><div class="row g-3">'
      + careers.slice(0, 6).map((c) => '<div class="col-sm-6 col-lg-4"><div class="d-flex gap-3 align-items-start"><span class="ak-icon-box ak-icon-box-gold"><i class="bi bi-briefcase" aria-hidden="true"></i></span><div><div class="fw-semibold">' + esc(c.c) + '</div><div class="small text-muted">' + esc(t('result.careers.from', { major: c.from })) + '</div><a class="small" href="jalur-karier.html?bidang=' + c.field + '">' + esc(t('result.careers.view')) + '</a></div></div></div>').join('')
      + '</div><p class="small text-muted mt-3 mb-0">' + esc(t('result.careers.note')) + '</p></section>';

    const tf = locField(topField);
    html += '<section class="ak-card-soft p-4 mb-4" aria-labelledby="dev-h"><h2 id="dev-h" class="h5">' + esc(t('result.dev.h2')) + '</h2><p class="mb-2">' + t('result.dev.sub', { field: esc(tf.name) }) + '</p><ul class="ak-pill-list">' + tf.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul></section>';

    const selA = prevA || top3[0].id;
    const selB = prevB || top3[1].id;
    const opts = (sel) => AK.MAJORS.map((m) => { const lm = major(m.id); return '<option value="' + m.id + '"' + (m.id === sel ? ' selected' : '') + '>' + esc(lm.name) + '</option>'; }).join('');
    html += '<section class="ak-card p-4 mb-4" id="bandingkan" aria-labelledby="cmp-h"><h2 id="cmp-h" class="h4 mb-3">' + esc(t('result.cmp.h2')) + '</h2><div class="row g-3 mb-3"><div class="col-md-6"><label for="cmp-a" class="form-label">' + esc(t('result.cmp.a')) + '</label><select class="form-select" id="cmp-a">' + opts(selA) + '</select></div><div class="col-md-6"><label for="cmp-b" class="form-label">' + esc(t('result.cmp.b')) + '</label><select class="form-select" id="cmp-b">' + opts(selB) + '</select></div></div><div id="cmp-out" aria-live="polite"></div></section>';

    html += '<section class="ak-hero p-4 p-lg-5 mb-2" aria-labelledby="next-h"><h2 id="next-h" class="h4 text-white mb-2">' + esc(t('result.next.h2')) + '</h2><p class="mb-4" style="color:#DCE7F8">' + esc(t('result.next.p', { field: tf.name })) + '</p><div class="d-flex flex-wrap gap-2 ak-btn-stack-mobile"><a class="btn btn-gold" href="' + AK.ui.studioUrl(topField) + '"><i class="bi bi-lightning-charge me-1" aria-hidden="true"></i>' + esc(t('result.next.sim')) + '</a><a class="btn btn-gold" href="rencana-belajar.html?bidang=' + topField + '"><i class="bi bi-calendar-check me-1" aria-hidden="true"></i>' + esc(t('result.next.plan')) + '</a><a class="btn btn-outline-light-ak" href="komunitas.html#konsultasi"><i class="bi bi-chat-dots me-1" aria-hidden="true"></i>' + esc(t('result.next.counsel')) + '</a><a class="btn btn-outline-light-ak" href="magang.html?bidang=' + topField + '"><i class="bi bi-briefcase me-1" aria-hidden="true"></i>' + esc(t('result.next.intern')) + '</a></div></section>';

    root.innerHTML = html;

    const updCmp = () => { document.getElementById('cmp-out').innerHTML = compareTable(document.getElementById('cmp-a').value, document.getElementById('cmp-b').value); };
    document.getElementById('cmp-a').addEventListener('change', updCmp);
    document.getElementById('cmp-b').addEventListener('change', updCmp);
    updCmp();

    root.querySelectorAll('[data-save]').forEach((b) => b.addEventListener('click', () => { toggleSave(b.dataset.save); render(); }));
    root.querySelectorAll('[data-compare]').forEach((b) => b.addEventListener('click', () => {
      const a = document.getElementById('cmp-a'); const bb = document.getElementById('cmp-b');
      if (a.value !== b.dataset.compare && bb.value !== b.dataset.compare) bb.value = b.dataset.compare;
      updCmp(); document.getElementById('bandingkan').scrollIntoView({ behavior: 'auto', block: 'start' });
      AK.ui.toast(t('result.toast.addedcmp'), 'info');
    }));
  }

  AK.ui.onReady(function () {
    render();
    document.addEventListener('ak:langchange', render);
  });
})();
