/* ==========================================================================
   ArahKarya — learning-plan.js
   Rencana belajar 30 hari: pembuatan rencana, checklist 4 minggu (12
   aktivitas), progres otomatis, catatan mingguan, bagikan, dan penyimpanan
   di localStorage.
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK; const esc = AK.ui.esc;
  const $ = (id) => document.getElementById(id);
  const root = () => $('plan-root');
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);
  const locWeeks = () => (AK.i18n ? AK.i18n.planWeeks() : AK.PLAN_WEEKS);
  const locTasks = (f) => (AK.i18n ? AK.i18n.planTasks(f) : AK.planTemplate(f));
  let plan = null;

  const load = () => AK.storage.get(AK.KEYS.plan, null);
  const save = () => AK.storage.set(AK.KEYS.plan, plan);
  const field = () => AK.ui.field(plan.field);
  const total = () => AK.PLAN_WEEKS.length * 3;
  const doneAll = () => Object.keys(plan.done).filter((k) => plan.done[k]).length;
  const doneWeek = (w) => [0, 1, 2].filter((i) => plan.done[w + '-' + i]).length;

  function suggestedField() {
    const p = AK.ui.param('bidang'); if (p && AK.ui.field(p)) return p;
    const r = AK.ui.getResult(); if (r) return AK.DIMS[r.topDims[0]].field;
    return AK.FIELDS[0].id;
  }

  function renderSetup(preserve) {
    const sel = preserve?.field || suggestedField();
    const weeks = locWeeks();
    root().innerHTML = '<div class="row g-4"><div class="col-lg-7"><form class="ak-card p-4 p-lg-5" id="setup-form" novalidate><h2 class="h4 mb-1">' + esc(t('plan.setup.h2')) + '</h2><p class="text-muted mb-4">' + esc(t('plan.setup.p')) + '</p>'
      + '<div class="mb-3"><label for="s-field" class="form-label">' + esc(t('plan.setup.field')) + '</label><select class="form-select" id="s-field">' + AK.FIELDS.map((f) => '<option value="' + f.id + '"' + (f.id === sel ? ' selected' : '') + '>' + esc(locField(f).name) + '</option>').join('') + '</select></div>'
      + '<div class="mb-4"><label for="s-goal" class="form-label">' + esc(t('plan.setup.goal')) + '</label><textarea class="form-control" id="s-goal" rows="3" maxlength="200" required placeholder="' + esc(t('plan.setup.placeholder')) + '"></textarea><div class="invalid-feedback">' + esc(t('plan.setup.invalid')) + '</div></div>'
      + '<button class="btn btn-primary btn-lg" type="submit">' + esc(t('plan.setup.submit')) + '</button></form></div>'
      + '<div class="col-lg-5"><div class="ak-card-soft p-4"><h2 class="h5">' + esc(t('plan.setup.side.h2')) + '</h2><ul class="list-unstyled d-grid gap-2 mb-0 small">' + weeks.map((w) => '<li><strong>' + esc(t('plan.setup.weeklabel', { w: w.week, t: w.title })) + '</strong> ' + esc(w.target) + '</li>').join('') + '</ul></div></div></div>';
    let previousSuggestion = '';
    function suggestedGoal() {
      const fieldId = $('s-field').value;
      const reflection = AK.storage.get(AK.KEYS.sim, {})[fieldId]?.studio?.reflection;
      const goal = $('s-goal');
      if (goal.value && goal.value !== previousSuggestion) return;
      const sessionId = AK.ui.param('sesi');
      const session = sessionId && AK.storage.get(AK.KEYS.consult, []).find(s => s.id === sessionId && s.field === fieldId && s.stage === 'complete');
      previousSuggestion = (session?.next || reflection || '').slice(0, 200);
      goal.value = previousSuggestion;
    }
    if (preserve && preserve.goal !== undefined) $('s-goal').value = preserve.goal;
    else suggestedGoal();
    $('s-field').addEventListener('change', suggestedGoal);
    $('setup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const g = $('s-goal'); const ok = g.value.trim().length >= 8; g.classList.toggle('is-invalid', !ok);
      if (!ok) { g.focus(); return; }
      plan = { field: $('s-field').value, goal: g.value.trim(), startedAt: new Date().toISOString(), done: {}, notes: {} };
      save(); AK.ui.toast(t('plan.toast.created')); render();
    });
  }

  function weekCard(w, tasks) {
    const n = doneWeek(w.week);
    return '<section class="ak-card p-4 mb-3" aria-labelledby="wk' + w.week + '"><div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2"><div><span class="ak-badge ak-badge-gold mb-2">' + esc(t('plan.week.badge', { w: w.week })) + '</span><h3 class="h5 mb-1" id="wk' + w.week + '">' + esc(w.title) + '</h3><p class="small text-muted mb-0">' + esc(t('plan.week.target', { target: w.target })) + '</p></div><span class="ak-badge" id="wk-badge-' + w.week + '">' + esc(t('plan.week.done', { n: n })) + '</span></div>'
      + '<div class="mt-3">' + tasks.map((taskText, i) => { const id = 'task-' + w.week + '-' + i; const d = !!plan.done[w.week + '-' + i]; return '<div class="ak-task' + (d ? ' is-done' : '') + '" data-task-row="' + w.week + '-' + i + '"><input class="form-check-input" type="checkbox" id="' + id + '" data-task="' + w.week + '-' + i + '"' + (d ? ' checked' : '') + '><label class="ak-task-label" for="' + id + '">' + esc(taskText) + '</label></div>'; }).join('') + '</div>'
      + '<div class="mt-3"><label for="note-' + w.week + '" class="form-label small">' + esc(t('plan.week.notelabel', { w: w.week })) + '</label><textarea class="form-control" id="note-' + w.week + '" data-note="' + w.week + '" rows="2" maxlength="500" placeholder="' + esc(t('plan.week.noteplaceholder')) + '">' + esc(plan.notes[w.week] || '') + '</textarea><div class="d-flex justify-content-between align-items-center mt-2"><span class="small text-muted" id="note-status-' + w.week + '">' + esc(t('plan.week.noteautosave')) + '</span><button class="btn btn-sm btn-outline-primary" type="button" data-save-note="' + w.week + '">' + esc(t('plan.week.notesavebtn')) + '</button></div></div></section>';
  }

  function renderDashboard() {
    const f = field();
    const lf = locField(f);
    const weeks = locWeeks();
    const tpl = locTasks(f);
    const pct = AK.ui.pct(doneAll(), total());
    root().innerHTML = '<div class="row g-4"><div class="col-lg-8">'
      + '<section class="ak-card p-4 mb-3" aria-labelledby="goal-h"><div class="d-flex flex-wrap justify-content-between align-items-start gap-2"><div><span class="ak-badge mb-2"><i class="bi ' + f.icon + '" aria-hidden="true"></i>' + esc(lf.name) + '</span><h2 id="goal-h" class="h5 mb-1">' + esc(t('plan.goal.h2')) + '</h2><p class="mb-0" id="goal-text">' + esc(plan.goal) + '</p></div><div class="d-flex gap-2"><button class="btn btn-sm btn-outline-primary" type="button" id="goal-edit"><i class="bi bi-pencil me-1" aria-hidden="true"></i>' + esc(t('plan.goal.edit')) + '</button><button class="btn btn-sm btn-outline-primary" type="button" id="field-change"><i class="bi bi-arrow-left-right me-1" aria-hidden="true"></i>' + esc(t('plan.goal.changefield')) + '</button></div></div></section>'
      + '<section class="ak-card p-4 mb-3" aria-labelledby="prog-h"><div class="d-flex justify-content-between align-items-center mb-2"><h2 id="prog-h" class="h5 mb-0">' + esc(t('plan.prog.h2')) + '</h2><span class="fw-bold" id="prog-pct">' + pct + '%</span></div><div class="progress progress-lg" role="progressbar" aria-label="' + esc(t('plan.prog.aria')) + '" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" id="prog-wrap"><div class="progress-bar bg-ok" id="prog-bar" style="width:' + pct + '%"></div></div><p class="small text-muted mt-2 mb-0" id="prog-text">' + esc(t('plan.prog.text', { done: doneAll(), total: total() })) + '</p></section>'
      + weeks.map((w, i) => weekCard(w, tpl[i])).join('')
      + '</div><div class="col-lg-4">'
      + '<section class="ak-card p-4 mb-3" aria-labelledby="mat-h"><h2 id="mat-h" class="h5">' + esc(t('plan.mat.h2')) + '</h2><p class="small text-muted">' + esc(t('plan.mat.sub')) + '</p><ol class="small ps-3 mb-3">' + lf.course.map((c) => '<li class="mb-1">' + esc(c) + '</li>').join('') + '</ol><div class="small fw-semibold mb-1">' + esc(t('plan.mat.skills')) + '</div><ul class="ak-pill-list mb-3">' + lf.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul><div class="small fw-semibold mb-1">' + esc(t('plan.mat.tools')) + '</div><ul class="ak-pill-list mb-3">' + lf.tools.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul><p class="small text-muted mb-0">' + esc(t('plan.mat.note')) + '</p></section>'
      + '<section class="ak-card p-4" aria-labelledby="act-h"><h2 id="act-h" class="h5 mb-3">' + esc(t('plan.act.h2')) + '</h2><div class="d-grid gap-2"><button class="btn btn-primary" type="button" id="plan-save"><i class="bi bi-save me-1" aria-hidden="true"></i>' + esc(t('plan.act.save')) + '</button><button class="btn btn-outline-primary" type="button" id="plan-share"><i class="bi bi-share me-1" aria-hidden="true"></i>' + esc(t('plan.act.share')) + '</button><a class="btn btn-outline-primary" href="magang.html?bidang=' + f.id + '"><i class="bi bi-briefcase me-1" aria-hidden="true"></i>' + esc(t('plan.act.intern')) + '</a><a class="btn btn-outline-primary" href="komunitas.html?q=' + encodeURIComponent(f.name) + '"><i class="bi bi-people me-1" aria-hidden="true"></i>' + esc(t('plan.act.com')) + '</a><a class="btn btn-outline-primary" href="' + AK.ui.studioUrl(f.id) + '"><i class="bi bi-lightning-charge me-1" aria-hidden="true"></i>' + esc(t('plan.act.sim')) + '</a></div><hr><button class="btn btn-link text-danger p-0" type="button" id="plan-reset">' + esc(t('plan.act.delete')) + '</button></section>'
      + '</div></div>';
    bind();
  }

  function refreshProgress() {
    const pct = AK.ui.pct(doneAll(), total());
    $('prog-pct').textContent = pct + '%'; $('prog-bar').style.width = pct + '%'; $('prog-wrap').setAttribute('aria-valuenow', String(pct));
    $('prog-text').textContent = t('plan.prog.text', { done: doneAll(), total: total() });
    AK.PLAN_WEEKS.forEach((w) => { $('wk-badge-' + w.week).textContent = t('plan.week.done', { n: doneWeek(w.week) }); });
  }

  function summaryText() {
    const lf = locField(field());
    return t('plan.h1') + ' ArahKarya\n' + t('career.fieldlabel') + ': ' + lf.name + '\n' + t('plan.goal.h2') + ': ' + plan.goal + '\n' + t('plan.prog.h2') + ': ' + t('plan.prog.text', { done: doneAll(), total: total() }) + ' (' + AK.ui.pct(doneAll(), total()) + '%)\n\n' + t('footer.tagline');
  }
  function share() {
    const text = summaryText();
    if (navigator.share) { navigator.share({ title: t('plan.h1') + ' ArahKarya', text: text }).catch(() => {}); return; }
    const done = () => AK.ui.toast(t('plan.toast.copied'));
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done)); else fallbackCopy(text, done);
  }
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove();
    if (ok) cb(); else AK.ui.modal({ id: 'share-modal', title: t('plan.share.title'), body: '<textarea class="form-control" rows="6" readonly>' + esc(text) + '</textarea>' });
  }

  function bind() {
    root().querySelectorAll('[data-task]').forEach((cb) => cb.addEventListener('change', () => {
      plan.done[cb.dataset.task] = cb.checked; save();
      const row = root().querySelector('[data-task-row="' + cb.dataset.task + '"]'); if (row) row.classList.toggle('is-done', cb.checked);
      refreshProgress();
    }));
    const saveNote = (w) => { plan.notes[w] = $('note-' + w).value.trim(); save(); $('note-status-' + w).textContent = t('plan.week.notesaved'); };
    root().querySelectorAll('[data-note]').forEach((tx) => { tx.addEventListener('blur', () => saveNote(tx.dataset.note)); tx.addEventListener('input', () => { $('note-status-' + tx.dataset.note).textContent = t('plan.week.noteunsaved'); }); });
    root().querySelectorAll('[data-save-note]').forEach((b) => b.addEventListener('click', () => { saveNote(b.dataset.saveNote); AK.ui.toast(t('plan.toast.notesaved', { w: b.dataset.saveNote })); }));
    $('plan-save').addEventListener('click', () => { save(); AK.ui.toast(t('plan.toast.saved')); });
    $('plan-share').addEventListener('click', share);
    $('goal-edit').addEventListener('click', () => {
      AK.ui.modal({ id: 'goal-modal', title: t('plan.goal.modal.title'), body: '<label for="g-new" class="form-label">' + esc(t('plan.setup.goal')) + '</label><textarea class="form-control" id="g-new" rows="3" maxlength="200">' + esc(plan.goal) + '</textarea><div class="invalid-feedback">' + esc(t('plan.goal.modal.invalid')) + '</div>', footer: '<button type="button" class="btn btn-outline-primary" data-bs-dismiss="modal">' + esc(t('ui.cancel')) + '</button><button type="button" class="btn btn-primary" id="g-save">' + esc(t('ui.save')) + '</button>' });
      $('g-save').addEventListener('click', () => { const g = $('g-new'); if (g.value.trim().length < 8) { g.classList.add('is-invalid'); return; } plan.goal = g.value.trim(); save(); bootstrap.Modal.getInstance($('goal-modal')).hide(); $('goal-text').textContent = plan.goal; AK.ui.toast(t('plan.toast.goalupdated')); });
    });
    $('field-change').addEventListener('click', () => AK.ui.confirm({ title: t('plan.confirm.change.title'), body: t('plan.confirm.change.body'), okText: t('plan.confirm.change.ok'), cancelText: t('ui.cancel'), danger: true, onOk: () => { AK.storage.remove(AK.KEYS.plan); plan = null; render(); } }));
    $('plan-reset').addEventListener('click', () => AK.ui.confirm({ title: t('plan.confirm.del.title'), body: t('plan.confirm.del.body'), okText: t('plan.confirm.del.ok'), cancelText: t('ui.cancel'), danger: true, onOk: () => { AK.storage.remove(AK.KEYS.plan); plan = null; render(); AK.ui.toast(t('plan.toast.deleted'), 'info'); } }));
  }

  function render() {
    const setupField = $('s-field')?.value;
    const setupGoal = $('s-goal')?.value;
    plan = load();
    if (!plan || !AK.ui.field(plan.field)) { plan = null; renderSetup(setupField ? { field: setupField, goal: setupGoal } : null); return; }
    plan.done = plan.done || {}; plan.notes = plan.notes || {};
    renderDashboard();
    const p = AK.ui.param('bidang');
    if (p && p !== plan.field && AK.ui.field(p)) {
      const a = document.createElement('div'); a.className = 'alert alert-info d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3';
      a.innerHTML = '<span>' + t('plan.swap.text', { old: esc(locField(field()).name), next: esc(locField(AK.ui.field(p)).name) }) + '</span><button class="btn btn-sm btn-primary" type="button" id="swap-plan">' + esc(t('plan.swap.btn')) + '</button>';
      root().prepend(a);
      $('swap-plan').addEventListener('click', () => AK.ui.confirm({ title: t('plan.swap.title'), body: t('plan.swap.body'), okText: t('plan.swap.ok'), cancelText: t('ui.cancel'), danger: true, onOk: () => { AK.storage.remove(AK.KEYS.plan); render(); } }));
    }
  }

  AK.ui.onReady(function () {
    render();
    document.addEventListener('ak:langchange', render);
  });
})();
