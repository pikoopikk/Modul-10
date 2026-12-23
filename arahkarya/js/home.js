/* ArahKarya — home.js: menampilkan tombol lanjutan di landing bila pengguna sudah punya hasil/jawaban. */
(function () {
  'use strict';
  const AK = window.AK;
  function render() {
    const t = AK.i18n ? AK.i18n.t : (k) => k;
    const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);
    const locProj = (id) => (AK.i18n ? AK.i18n.project(id) : AK.projects[id]);
    document.getElementById('home-project-links').innerHTML = AK.FIELDS.filter(f => f.id !== 'desain-grafis').map(f => {
      const p = locProj(f.id);
      const lf = locField(f);
      return '<a href="' + AK.ui.studioUrl(f.id) + '"><span class="project-icon ' + p.color + '"><i class="bi bi-' + p.icon + '" aria-hidden="true"></i></span><span><small>' + AK.ui.esc(lf.name) + '</small><strong>' + AK.ui.esc(p.title) + '</strong></span><span aria-hidden="true">↗</span></a>';
    }).join('');
    if (!AK.ui.getProfile()) {
      const guestKeyMap = { 'rencana-belajar.html': 'home.feat.plan.guest', 'komunitas.html': 'home.feat.com.guest' };
      document.querySelectorAll('[data-guest-action]').forEach(link => {
        if (!link.dataset.origHref) link.dataset.origHref = link.getAttribute('href');
        link.href = AK.access.loginUrl(link.dataset.origHref);
        const key = link.dataset.guestKey || guestKeyMap[link.dataset.origHref];
        const msg = key ? t(key) : link.dataset.guestAction;
        const label = link.querySelector('.fw-semibold');
        if (label) label.textContent = msg;
      });
    }
    const box = document.getElementById('home-resume');
    if (!box) return;
    const result = AK.ui.getResult();
    const answers = AK.storage.get(AK.KEYS.answers, null);
    const n = answers && answers.values ? Object.keys(answers.values).length : 0;
    box.innerHTML = '';
    box.hidden = true;
    if (result) {
      box.hidden = false;
      box.innerHTML = '<a class="btn btn-sm btn-light fw-semibold" href="hasil.html"><i class="bi bi-stars me-1" aria-hidden="true"></i>' + AK.ui.esc(t('home.resume.result')) + '</a>';
    } else if (n > 0) {
      box.hidden = false;
      box.innerHTML = '<a class="btn btn-sm btn-light fw-semibold" href="tes-minat.html"><i class="bi bi-arrow-repeat me-1" aria-hidden="true"></i>' + AK.ui.esc(t('home.resume.continue', { n: n, total: (AK.QUESTIONS || []).length })) + '</a>';
    }
    const studios = AK.storage.get(AK.KEYS.sim, {});
    if (Object.values(studios).some(entry => AK.ui.hasStudioWork(entry.studio))) {
      box.hidden = false;
      box.insertAdjacentHTML('beforeend', '<a class="btn btn-sm btn-light fw-semibold" href="simulasi.html#pengalaman">' + AK.ui.esc(t('home.resume.studio')) + '</a>');
    }
  }
  AK.ui.onReady(function () {
    render();
    document.addEventListener('ak:langchange', render);
  });
})();
