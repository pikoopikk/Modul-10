/* ==========================================================================
   ArahKarya — internship.js
   Katalog lowongan: filter nyata, kecocokan keterampilan, detail,
   pelacakan lamaran lokal, dan unduhan templat.
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK; const esc = AK.ui.esc;
  const $ = (id) => document.getElementById(id);
  const apps = () => AK.storage.get(AK.KEYS.apps, []);
  const saveApps = (l) => AK.storage.set(AK.KEYS.apps, l);
  const prefs = () => AK.storage.get(AK.KEYS.prefs, {});
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const isClosed = (j) => new Date(j.deadline + 'T23:59:59') < today();
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);
  const locJob = (j) => (AK.i18n ? AK.i18n.job(j) : j);
  const locType = (ty) => (AK.i18n ? AK.i18n.jobTypeLabel(ty) : ty);
  const locLevel = (lv) => (AK.i18n ? AK.i18n.levelLabel(lv) : lv);
  const locStatus = (st) => t('status.' + st);

  function userSkills() {
    const set = new Set(); let sourceKey = null;
    const r = AK.ui.getResult();
    if (r) { r.topDims.slice(0, 2).forEach((d) => AK.ui.field(AK.DIMS[d].field).skills.forEach((s) => set.add(s))); sourceKey = 'result'; }
    const p = AK.storage.get(AK.KEYS.plan, null);
    if (p && AK.ui.field(p.field)) { AK.ui.field(p.field).skills.forEach((s) => set.add(s)); sourceKey = sourceKey ? 'both' : 'plan'; }
    return { set: set, sourceKey: sourceKey };
  }
  const matchOf = (j, us) => (us.sourceKey ? Math.round((j.skills.filter((s) => us.set.has(s)).length / j.skills.length) * 100) : null);

  function filtered(us) {
    const q = $('j-q').value.trim().toLowerCase(); const fl = $('j-field').value; const ty = $('j-type').value; const lv = $('j-level').value;
    const remote = $('j-remote').checked; const near = $('j-near').checked; const city = $('j-city').value;
    let list = AK.JOBS.filter((j) => {
      const lj = locJob(j);
      const hay = (j.title + ' ' + j.company + ' ' + j.skills.join(' ') + ' ' + j.desc + ' ' + lj.title + ' ' + lj.skills.join(' ') + ' ' + lj.desc).toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (fl && j.field !== fl) return false; if (ty && j.type !== ty) return false; if (lv && j.level !== lv) return false;
      if (remote && j.mode !== 'Remote') return false;
      if (near && city && j.city !== city) return false;
      return true;
    });
    list = list.map((j) => ({ j: j, m: matchOf(j, us) })).sort((a, b) => (b.m ?? -1) - (a.m ?? -1) || a.j.deadline.localeCompare(b.j.deadline));
    return list;
  }

  function fillSelects() {
    const curField = $('j-field').value;
    const curCity = $('j-city').value;
    $('j-field').innerHTML = '<option value="">' + esc(t('intern.filter.allfields')) + '</option>' + AK.FIELDS.map((f) => '<option value="' + f.id + '">' + esc(locField(f).name) + '</option>').join('');
    $('j-city').innerHTML = '<option value="">' + esc(t('intern.filter.pickcity')) + '</option>' + AK.CITIES.map((c) => '<option value="' + esc(c) + '">' + esc(c) + '</option>').join('');
    if (curField) $('j-field').value = curField;
    if (curCity) $('j-city').value = curCity;
  }

  function render() {
    const us = userSkills();
    $('match-note').innerHTML = us.sourceKey
      ? '<i class="bi bi-bullseye me-1" aria-hidden="true"></i>' + esc(t('intern.match.yes', { src: t('intern.match.src.' + us.sourceKey) }))
      : '<i class="bi bi-info-circle me-1" aria-hidden="true"></i>' + t('intern.match.no');
    if ($('j-near').checked && !$('j-city').value) { AK.ui.toast(t('intern.toast.pickcity'), 'info'); }
    const list = filtered(us); const tracked = apps();
    $('j-count').textContent = t('intern.count', { n: list.length, total: AK.JOBS.length });
    $('job-empty').hidden = list.length > 0;
    $('job-list').innerHTML = list.map(({ j, m }) => {
      const lj = locJob(j);
      const tr = tracked.find((x) => x.jobId === j.id); const closed = isClosed(j);
      return '<div class="col-lg-6"><article class="ak-card ak-card-hover p-4 h-100 d-flex flex-column"><div class="d-flex gap-3 mb-3"><span class="ak-job-logo" aria-hidden="true">' + esc(j.company.trim().slice(-1)) + '</span><div class="flex-grow-1"><h2 class="h6 mb-0">' + esc(lj.title) + '</h2><div class="small text-muted">' + esc(j.company) + ' · ' + esc(j.city) + '</div></div></div>'
        + '<div class="d-flex flex-wrap gap-2 mb-2"><span class="ak-badge"><i class="bi bi-geo-alt" aria-hidden="true"></i>' + esc(j.mode) + '</span><span class="ak-badge"><i class="bi bi-briefcase" aria-hidden="true"></i>' + esc(locType(j.type)) + '</span><span class="ak-badge"><i class="bi bi-speedometer2" aria-hidden="true"></i>' + esc(locLevel(j.level)) + '</span>' + (closed ? '<span class="ak-badge ak-badge-gold">' + esc(t('intern.closed')) + '</span>' : '') + (tr ? '<span class="ak-badge ak-badge-ok"><i class="bi bi-bookmark-check" aria-hidden="true"></i>' + esc(locStatus(tr.status)) + '</span>' : '') + '</div>'
        + '<p class="small text-muted mb-2">' + esc(lj.desc) + '</p><ul class="ak-pill-list mb-3">' + lj.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>'
        + '<div class="small text-muted mb-3">' + esc(t('intern.dates', { posted: AK.ui.formatDate(j.posted), deadline: AK.ui.formatDate(j.deadline) })) + '</div>'
        + '<div class="d-flex flex-wrap align-items-center gap-2 mt-auto">' + (m === null ? '' : '<span class="small me-auto">' + esc(t('intern.skillmatch')) + '<span class="ak-match">' + m + '%</span></span>') + '<button class="btn btn-sm btn-outline-primary' + (m === null ? ' ms-auto' : '') + '" type="button" data-detail="' + j.id + '">' + esc(t('ui.detail')) + '</button>' + ((!closed || tr) ? '<button class="btn btn-sm btn-primary" type="button" data-apply="' + j.id + '">' + esc(t(tr ? 'intern.btn.viewapp' : 'intern.btn.apply')) + '</button>' : '') + '</div></article></div>';
    }).join('');
    document.querySelectorAll('[data-detail]').forEach((b) => b.addEventListener('click', () => detail(b.dataset.detail)));
    document.querySelectorAll('[data-apply]').forEach((b) => b.addEventListener('click', () => apply(b.dataset.apply)));
  }

  function detail(id) {
    const j = AK.JOBS.find((x) => x.id === id); const lj = locJob(j); const us = userSkills(); const m = matchOf(j, us);
    AK.ui.modal({
      id: 'job-modal', title: lj.title, size: 'modal-lg',
      body: '<p class="mb-1"><strong>' + esc(j.company) + '</strong> · ' + esc(j.city) + ' · ' + esc(j.mode) + ' · ' + esc(locType(j.type)) + ' · ' + esc(locLevel(j.level)) + '</p><p class="small text-muted">' + esc(t('intern.modal.dates', { posted: AK.ui.formatDate(j.posted), deadline: AK.ui.formatDate(j.deadline) })) + (m === null ? '' : esc(t('intern.modal.match', { m: m }))) + '</p><h3 class="h6">' + esc(t('intern.modal.desc')) + '</h3><p>' + esc(lj.desc) + '</p><h3 class="h6">' + esc(t('intern.modal.quals')) + '</h3><ul>' + lj.quals.map((q) => '<li>' + esc(q) + '</li>').join('') + '</ul><h3 class="h6">' + esc(t('intern.modal.skills')) + '</h3><ul class="ak-pill-list mb-0">' + lj.skills.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>',
      footer: '<button type="button" class="btn btn-outline-primary" data-bs-dismiss="modal">' + esc(t('ui.close')) + '</button>' + (isClosed(j) ? '' : '<button type="button" class="btn btn-primary" id="job-apply">' + esc(t('intern.btn.apply')) + '</button>')
    });
    $('job-apply')?.addEventListener('click', () => { bootstrap.Modal.getInstance($('job-modal')).hide(); setTimeout(() => apply(id), 250); });
  }

  function apply(id) {
    const job = AK.JOBS.find(x => x.id === id); const lj = locJob(job); const old = apps().find(x => x.jobId === id);
    if (old) { AK.ui.toast(t('intern.apply.toast.dup'), 'info'); $('apps-h').scrollIntoView({ behavior: 'auto' }); return; }
    if (!job || isClosed(job)) { AK.ui.toast(t('intern.apply.toast.closed'), 'info'); render(); return; }
    AK.ui.modal({
      id: 'application-modal', title: t('intern.apply.title'), size: 'modal-lg',
      body: '<p class="mb-3">' + esc(t('intern.apply.pos')) + '<strong>' + esc(lj.title) + '</strong> · ' + esc(job.company) + '</p>'
        + '<form id="ak-apply-form"><div class="row g-3"><div class="col-md-6"><label class="form-label" for="app-name">' + esc(t('intern.apply.name')) + '</label><input class="form-control" id="app-name" required maxlength="100" autocomplete="name"></div>'
        + '<div class="col-md-6"><label class="form-label" for="app-email">' + esc(t('intern.apply.email')) + '</label><input class="form-control" type="email" id="app-email" required maxlength="150" autocomplete="email"></div>'
        + '<div class="col-12"><label class="form-label" for="app-portfolio">' + esc(t('intern.apply.portfolio')) + '</label><input class="form-control" type="url" id="app-portfolio" placeholder="https://..." maxlength="500"></div>'
        + '<div class="col-12"><label class="form-label" for="app-message">' + esc(t('intern.apply.msg')) + '</label><textarea class="form-control" id="app-message" rows="4" minlength="20" maxlength="1200" required placeholder="' + esc(t('intern.apply.msgph')) + '"></textarea></div>'
        + '<div class="col-12"><label class="form-label" for="app-cv">' + esc(t('intern.apply.cv')) + '</label><input class="form-control" id="app-cv" placeholder="' + esc(t('intern.apply.cvph')) + '" maxlength="120"></div></div>'
        + '<button class="btn btn-primary mt-3" type="submit">' + esc(t('intern.apply.submit')) + ' <i class="bi bi-arrow-right ms-1"></i></button></form>',
      footer: '<button class="btn btn-outline-secondary" type="button" data-bs-dismiss="modal">' + esc(t('ui.cancel')) + '</button>'
    });
    $('ak-apply-form').addEventListener('submit', e => {
      e.preventDefault(); if (!e.target.reportValidity()) return;
      if (isClosed(job) || apps().some(a => a.jobId === id)) {
        bootstrap.Modal.getInstance($('application-modal')).hide(); render(); renderApps(); return;
      }
      const l = apps(); l.push({ id: 'a' + Date.now(), jobId: job.id, title: job.title, company: job.company, status: 'Dikirim', createdAt: new Date().toISOString(), applicant: { name: $('app-name').value.trim(), email: $('app-email').value.trim(), portfolio: $('app-portfolio').value.trim(), message: $('app-message').value.trim(), cvName: $('app-cv').value.trim() }, history: [{ status: 'Dikirim', at: new Date().toISOString(), actor: 'Pelamar' }] }); saveApps(l);
      bootstrap.Modal.getInstance($('application-modal')).hide(); render(); renderApps(); AK.ui.toast(t('intern.apply.toast.saved'), 'info'); $('apps-h').scrollIntoView({ behavior: 'auto' });
    });
  }

  function renderApps() {
    const l = apps();
    if (!l.length) { $('apps-root').innerHTML = '<div class="ak-empty"><i class="bi bi-clipboard-check ak-empty-icon" aria-hidden="true"></i><h3 class="h6 mt-3">' + esc(t('intern.apps.empty.h3')) + '</h3><p class="text-muted mb-0">' + esc(t('intern.apps.empty.p')) + '</p></div>'; return; }
    $('apps-root').innerHTML = '<div class="ak-card p-3"><div class="table-responsive"><table class="table ak-table ak-table-stack align-middle mb-0"><thead><tr><th scope="col">' + esc(t('intern.apps.col.pos')) + '</th><th scope="col">' + esc(t('intern.apps.col.comp')) + '</th><th scope="col">' + esc(t('intern.apps.col.status')) + '</th><th scope="col">' + esc(t('intern.apps.col.date')) + '</th><th scope="col"><span class="visually-hidden">' + esc(t('intern.apps.col.action')) + '</span></th></tr></thead><tbody>' + l.map((a) => {
      const jobObj = AK.JOBS.find(j => j.id === a.jobId);
      const dispTitle = jobObj ? locJob(jobObj).title : a.title;
      return '<tr><td data-label="' + esc(t('intern.apps.col.pos')) + '" class="fw-semibold">' + esc(dispTitle) + '</td><td data-label="' + esc(t('intern.apps.col.comp')) + '">' + esc(a.company) + '</td><td data-label="' + esc(t('intern.apps.col.status')) + '"><span class="ak-status-pill">' + esc(locStatus(a.status)) + '</span></td><td data-label="' + esc(t('intern.apps.col.date')) + '">' + esc(AK.ui.formatDate(a.createdAt.slice(0, 10))) + '</td><td><button class="btn btn-sm btn-outline-primary" type="button" data-del-app="' + a.id + '" aria-label="' + esc(t('ui.delete') + ' ' + dispTitle) + '">' + esc(t('ui.delete')) + '</button></td></tr>';
    }).join('') + '</tbody></table></div></div>';
    document.querySelectorAll('[data-del-app]').forEach((b) => b.addEventListener('click', () => AK.ui.confirm({ title: t('intern.apps.del.title'), body: t('intern.apps.del.body'), okText: t('ui.delete'), cancelText: t('ui.cancel'), danger: true, onOk: () => { saveApps(apps().filter((a) => a.id !== b.dataset.delApp)); render(); renderApps(); AK.ui.toast(t('intern.apps.del.toast'), 'info'); } })));
  }

  function reset() { ['j-q', 'j-field', 'j-type', 'j-level'].forEach((id) => { $(id).value = ''; }); $('j-remote').checked = false; $('j-near').checked = false; render(); }

  AK.ui.onReady(function () {
    fillSelects();
    const pf = prefs(); if (pf.city) $('j-city').value = pf.city;
    const b = AK.ui.param('bidang'); if (b && AK.ui.field(b)) $('j-field').value = b;
    ['j-field', 'j-type', 'j-level', 'j-remote', 'j-near'].forEach((id) => $(id).addEventListener('change', render));
    $('j-city').addEventListener('change', () => { const p = prefs(); p.city = $('j-city').value; AK.storage.set(AK.KEYS.prefs, p); render(); });
    $('j-q').addEventListener('input', AK.ui.debounce(render, 150));
    $('job-filter').addEventListener('submit', (e) => e.preventDefault());
    $('j-reset').addEventListener('click', reset); $('j-reset2').addEventListener('click', reset);
    document.querySelectorAll('[data-tpl]').forEach((btn) => btn.addEventListener('click', () => { const name = { cv: 'CV_ArahKarya', letter: 'Surat_Lamaran_ArahKarya', portfolio: 'Portofolio_ArahKarya' }[btn.dataset.tpl]; window.location.href = 'assets/templates/' + name + '.docx'; }));
    render(); renderApps();
    document.addEventListener('ak:langchange', () => { fillSelects(); render(); renderApps(); });
  });
})();
