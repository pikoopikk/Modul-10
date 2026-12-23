(() => {
  'use strict';
  if (window.AK.access.redirecting) return;
  const AK = window.AK, esc = AK.ui.esc, root = document.getElementById('recruiter-apps');
  const get = () => AK.storage.get(AK.KEYS.apps, []);
  const statuses = ['Dikirim', 'Diproses', 'Wawancara', 'Diterima', 'Ditolak'];
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locJob = (j) => (AK.i18n ? AK.i18n.job(j) : j);
  const locStatus = (st) => t('status.' + st);

  function render() {
    const apps = get();
    if (!apps.length) {
      root.innerHTML = '<div class="ak-card p-5 text-center"><h2 class="h5">' + esc(t('rec.empty.h2')) + '</h2><p class="text-muted">' + esc(t('rec.empty.p')) + '</p><a class="btn btn-primary" href="magang.html">' + esc(t('rec.empty.btn')) + '</a></div>';
      return;
    }
    root.innerHTML = apps.map(a => {
      const jobObj = AK.JOBS.find(j => j.id === a.jobId);
      const dispTitle = jobObj ? locJob(jobObj).title : a.title;
      return '<article class="ak-card p-4 mb-3"><div class="d-flex flex-wrap justify-content-between gap-2"><div><h2 class="h5 mb-1">' + esc(dispTitle) + '</h2><p class="small text-muted">' + esc(a.company) + '</p></div><span class="ak-status-pill">' + esc(locStatus(a.status)) + '</span></div><div class="row g-3"><div class="col-md-7"><p class="mb-1"><strong>' + esc(t('rec.applicant')) + '</strong> ' + esc(a.applicant?.name || t('rec.oldnote')) + '</p><p class="mb-1"><strong>Email:</strong> ' + esc(a.applicant?.email || '—') + '</p><p class="mb-1"><strong>Portofolio:</strong> ' + esc(a.applicant?.portfolio || '—') + '</p><p class="mb-1"><strong>CV:</strong> ' + esc(a.applicant?.cvName || t('rec.nocv')) + '</p><p class="small mt-3">' + esc(a.applicant?.message || t('rec.nomsg')) + '</p></div><div class="col-md-5"><label class="form-label fw-semibold" for="recruit-' + esc(a.id) + '">' + esc(t('rec.changestatus')) + '</label><select class="form-select" id="recruit-' + esc(a.id) + '" data-recruit="' + esc(a.id) + '">' + statuses.map(s => '<option value="' + s + '" ' + (s === a.status ? 'selected' : '') + '>' + esc(locStatus(s)) + '</option>').join('') + '</select><p class="small text-muted mt-2">' + esc(t('rec.statusnote')) + '</p></div></div></article>';
    }).join('');
    root.querySelectorAll('[data-recruit]').forEach(el => el.addEventListener('change', () => {
      const list = get(), app = list.find(a => a.id === el.dataset.recruit);
      if (!app) return;
      app.status = el.value;
      app.history = app.history || [];
      app.history.push({ status: el.value, at: new Date().toISOString(), actor: 'Rekruter (demo)' });
      AK.storage.set(AK.KEYS.apps, list);
      render();
      AK.ui.toast(t('rec.toast', { status: locStatus(el.value) }), 'info');
    }));
  }
  document.addEventListener('DOMContentLoaded', () => {
    render();
    document.addEventListener('ak:langchange', render);
  });
})();
