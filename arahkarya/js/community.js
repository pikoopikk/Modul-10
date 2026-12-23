/* ==========================================================================
   ArahKarya — community.js
   Forum diskusi dan pertanyaan pribadi yang disimpan di localStorage.
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK; const esc = AK.ui.esc;
  const $ = (id) => document.getElementById(id);
  const uniq = (arr) => Array.from(new Set(arr));
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locThread = (th) => (AK.i18n ? AK.i18n.thread(th) : th);
  const fMajor = (m) => (AK.i18n ? AK.i18n.filterMajorLabel(m) : m);
  const fInd = (ind) => (AK.i18n ? AK.i18n.filterIndLabel(ind) : ind);

  function populateSelects() {
    const tm = $('t-major').value; const ti = $('t-ind').value;
    const am = $('a-major').value; const ai = $('a-ind').value;
    const majors = uniq(AK.THREADS.map((th) => th.major)).sort();
    const inds = uniq(AK.THREADS.map((th) => th.industry)).sort();
    $('t-major').innerHTML = '<option value="">' + esc(t('com.filter.allmajors')) + '</option>' + majors.map((m) => '<option value="' + esc(m) + '">' + esc(fMajor(m)) + '</option>').join('');
    $('t-ind').innerHTML = '<option value="">' + esc(t('com.filter.allinds')) + '</option>' + inds.map((ind) => '<option value="' + esc(ind) + '">' + esc(fInd(ind)) + '</option>').join('');
    const allMajors = uniq(AK.MAJORS.map((m) => m.name).concat(['Umum']));
    const allInds = ['Teknologi', 'Pendidikan', 'Kesehatan', 'Media', 'Bisnis', 'Lainnya'];
    $('a-major').innerHTML = allMajors.map((m) => '<option value="' + esc(m) + '">' + esc(fMajor(m)) + '</option>').join('');
    $('a-ind').innerHTML = allInds.map((ind) => '<option value="' + esc(ind) + '">' + esc(fInd(ind)) + '</option>').join('');
    if (tm) $('t-major').value = tm;
    if (ti) $('t-ind').value = ti;
    if (am) $('a-major').value = am;
    if (ai) $('a-ind').value = ai;
  }

  function renderThreads() {
    const q = $('t-q').value.trim().toLowerCase(); const m = $('t-major').value; const ind = $('t-ind').value;
    const list = AK.THREADS.filter((th) => {
      const lth = locThread(th);
      const hay = (th.title + ' ' + th.body + ' ' + th.major + ' ' + lth.title + ' ' + lth.body + ' ' + lth.major).toLowerCase();
      return (!q || hay.includes(q)) && (!m || th.major === m) && (!ind || th.industry === ind);
    });
    $('t-count').textContent = t('com.count', { n: list.length });
    $('thread-empty').hidden = list.length > 0;
    $('thread-list').innerHTML = list.map((th) => {
      const lth = locThread(th);
      return '<article class="ak-card ak-card-hover ak-thread"><div class="d-flex gap-3"><span class="ak-avatar" aria-hidden="true">' + esc(th.author.slice(-1)) + '</span><div class="flex-grow-1"><div class="d-flex flex-wrap justify-content-between gap-2"><h2 class="h6 mb-1">' + esc(lth.title) + '</h2></div><p class="small text-muted mb-2">' + esc(lth.body) + '</p><div class="d-flex flex-wrap align-items-center gap-2 small"><span class="ak-badge">' + esc(lth.major) + '</span><span class="ak-badge">' + esc(lth.industry) + '</span><span class="text-muted"><i class="bi bi-chat me-1" aria-hidden="true"></i>' + esc(t('com.thread.replies', { n: th.replies })) + '</span><span class="text-muted"><i class="bi bi-clock me-1" aria-hidden="true"></i>' + esc(lth.when) + '</span><button class="btn btn-sm btn-outline-primary ms-auto" type="button" data-open="' + th.id + '">' + esc(t('com.thread.open')) + '</button></div></div></div></article>';
    }).join('');
    document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openThread(b.dataset.open)));
  }

  function openThread(id) {
    const th = AK.THREADS.find((x) => x.id === id);
    const lth = locThread(th);
    AK.ui.modal({
      id: 'thread-modal', title: lth.title, size: 'modal-lg',
      body: '<div class="d-flex flex-wrap gap-2 mb-3"><span class="ak-badge">' + esc(lth.major) + '</span><span class="ak-badge">' + esc(lth.industry) + '</span><span class="small text-muted">' + esc(t('com.thread.by', { author: th.author, when: lth.when })) + '</span></div><p>' + esc(lth.body) + '</p><h3 class="h6 mt-4">' + esc(t('com.thread.repliesh', { shown: lth.answers.length, total: th.replies })) + '</h3>' + lth.answers.map((a, i) => '<div class="ak-card-soft p-3 mt-2"><div class="small fw-semibold mb-1">' + esc(t('com.thread.user', { n: i + 8 })) + '</div><div>' + esc(a) + '</div></div>').join('') + '<p class="small text-muted mt-3 mb-0">' + esc(t('com.thread.note')) + '</p>',
      footer: '<button type="button" class="btn btn-primary" data-bs-dismiss="modal">' + esc(t('ui.close')) + '</button>'
    });
  }

  const myQs = () => AK.storage.get(AK.KEYS.questions, []);
  function renderMyQs() {
    const l = myQs(); $('q-count').textContent = String(l.length);
    $('my-questions').innerHTML = l.length
      ? l.map((x) => '<article class="ak-card p-3 mb-2"><div class="d-flex justify-content-between gap-2"><h3 class="h6 mb-1">' + esc(x.title) + '</h3></div><p class="small text-muted mb-2">' + esc(x.body) + '</p><div class="d-flex flex-wrap align-items-center gap-2 small"><span class="ak-badge">' + esc(fMajor(x.major)) + '</span><span class="ak-badge">' + esc(fInd(x.industry)) + '</span><span class="text-muted">' + esc(AK.ui.formatDate(x.createdAt.slice(0, 10))) + '</span><button class="btn btn-sm btn-outline-primary ms-auto" type="button" data-del-q="' + x.id + '">' + esc(t('ui.delete')) + '</button></div></article>').join('')
      : '<div class="ak-empty"><i class="bi bi-question-circle ak-empty-icon" aria-hidden="true"></i><h3 class="h6 mt-3">' + esc(t('com.ask.empty.h3')) + '</h3><p class="text-muted mb-0">' + esc(t('com.ask.empty.p')) + '</p></div>';
    document.querySelectorAll('[data-del-q]').forEach((b) => b.addEventListener('click', () => AK.ui.confirm({
      title: t('com.ask.del.title'), body: t('com.ask.del.body'), okText: t('ui.delete'), cancelText: t('ui.cancel'), danger: true,
      onOk: () => { AK.storage.set(AK.KEYS.questions, myQs().filter((x) => x.id !== b.dataset.delQ)); renderMyQs(); AK.ui.toast(t('com.ask.toast.deleted'), 'info'); }
    })));
  }

  function showTab(id) { const el = $(id); if (el && window.bootstrap) bootstrap.Tab.getOrCreateInstance(el).show(); }

  AK.ui.onReady(function () {
    populateSelects();
    const q = AK.ui.param('q'); if (q) $('t-q').value = q;
    $('t-q').addEventListener('input', AK.ui.debounce(renderThreads, 150)); $('t-major').addEventListener('change', renderThreads); $('t-ind').addEventListener('change', renderThreads);
    $('forum-filter').addEventListener('submit', (e) => e.preventDefault());
    $('goto-ask').addEventListener('click', () => { showTab('tab-pertanyaan'); $('a-title').focus(); });
    renderThreads(); renderMyQs();

    $('ask-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const tt = $('a-title'); const b = $('a-body');
      const ok1 = tt.value.trim().length >= 8; const ok2 = b.value.trim().length >= 15;
      tt.classList.toggle('is-invalid', !ok1); b.classList.toggle('is-invalid', !ok2);
      if (!(ok1 && ok2)) { (ok1 ? b : tt).focus(); return; }
      const l = myQs(); l.unshift({ id: 'q' + Date.now(), title: tt.value.trim(), body: b.value.trim(), major: $('a-major').value, industry: $('a-ind').value, createdAt: new Date().toISOString() });
      AK.storage.set(AK.KEYS.questions, l); tt.value = ''; b.value = ''; renderMyQs();
      AK.ui.toast(t('com.ask.toast.saved'), 'info');
    });

    const h = window.location.hash;
    if (h === '#konsultasi') showTab('tab-konsultasi'); else if (h === '#pertanyaan') showTab('tab-pertanyaan');

    document.addEventListener('ak:langchange', () => {
      populateSelects();
      renderThreads();
      renderMyQs();
    });
  });
})();
