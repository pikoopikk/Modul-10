/* ==========================================================================
   ArahKarya — login.js
   Login & daftar: memvalidasi input dan menyimpan profil (nama + email)
   di localStorage.
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK;
  const $ = (id) => document.getElementById(id);
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);

  function mark(el, ok) { el.classList.toggle('is-invalid', !ok); el.classList.toggle('is-valid', ok); return ok; }

  function finish(name, email) {
    if ($('guest-copy').checked && AK.hasGuestWork() && !AK.copyGuestWork(email)) {
      $('copy-status').textContent = t('login.err.copy');
      return;
    }
    if (!AK.storage.set(AK.KEYS.profile, { name, email, createdAt: new Date().toISOString() })) {
      $('copy-status').textContent = t('login.err.profile');
      return;
    }
    window.location.replace(AK.access.next || 'index.html');
  }

  function updateContext() {
    const target = AK.access.next;
    const feature = AK.access.memberLabel(target);
    if (feature) {
      $('login-context').textContent = t('login.ctx.feature', { feature: feature });
    } else {
      $('login-context').textContent = t('login.ctx.default');
    }
    document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
      const input = $(btn.dataset.togglePass);
      const show = input && input.type === 'text';
      btn.setAttribute('aria-label', t(show ? 'login.pass.hide' : 'login.pass.show'));
    });
  }

  AK.ui.onReady(function () {
    const hasGuestWork = AK.hasGuestWork();
    $('guest-copy-choice').hidden = !hasGuestWork;
    $('guest-copy').checked = hasGuestWork;
    const target = AK.access.next;
    const feature = AK.access.memberLabel(target);
    if (!feature && target) $('no-account').href = target;
    updateContext();

    document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = $(btn.dataset.togglePass);
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
        btn.setAttribute('aria-label', t(show ? 'login.pass.hide' : 'login.pass.show'));
        btn.firstElementChild.className = 'bi ' + (show ? 'bi-eye-slash' : 'bi-eye');
      });
    });

    $('form-masuk').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('m-email'); const pass = $('m-pass');
      const a = mark(email, EMAIL.test(email.value.trim()));
      const b = mark(pass, pass.value.length >= 8);
      if (!(a && b)) { (a ? pass : email).focus(); return; }
      const name = email.value.trim().split('@')[0].replace(/[._-]+/g, ' ');
      finish(name.charAt(0).toUpperCase() + name.slice(1), email.value.trim());
    });

    $('form-daftar').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('d-name'); const email = $('d-email'); const p1 = $('d-pass'); const p2 = $('d-pass2'); const ag = $('d-agree');
      const checks = [
        mark(name, name.value.trim().length >= 2),
        mark(email, EMAIL.test(email.value.trim())),
        mark(p1, p1.value.length >= 8),
        mark(p2, p2.value.length > 0 && p2.value === p1.value),
        mark(ag, ag.checked)
      ];
      $('d-pass2-fb').textContent = p2.value.length === 0 ? t('login.pass2.req') : t('login.pass2.inv');
      if (checks.includes(false)) { [name, email, p1, p2, ag][checks.indexOf(false)].focus(); return; }
      finish(name.value.trim(), email.value.trim());
    });

    $('forgot-btn').addEventListener('click', () => {
      AK.ui.modal({ id: 'forgot-modal', title: t('login.forgot.title'), body: t('login.forgot.body'), footer: '<button type="button" class="btn btn-primary" data-bs-dismiss="modal">' + AK.ui.esc(t('login.forgot.ok')) + '</button>' });
    });

    if (window.location.hash === '#daftar' && window.bootstrap) bootstrap.Tab.getOrCreateInstance($('tab-daftar')).show();
    document.addEventListener('ak:langchange', updateContext);
  });
})();
