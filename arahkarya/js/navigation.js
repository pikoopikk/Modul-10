/* ==========================================================================
   ArahKarya — navigation.js
   Membuat navbar (desktop + offcanvas mobile) dan footer yang konsisten
   di seluruh halaman, serta menandai menu aktif + language switcher.
   ========================================================================== */
(function () {
  'use strict';
  const AK = (window.AK = window.AK || {});
  const esc = (s) => AK.ui.esc(s);
  const t = (key) => (AK.i18n ? AK.i18n.t(key) : key);

  const MENU = [
    { id: 'beranda', labelKey: 'nav.home', href: 'index.html' },
    { id: 'tes', labelKey: 'nav.test', href: 'tes-minat.html' },
    { id: 'jelajahi', labelKey: 'nav.explore', href: 'jelajahi.html' },
    { id: 'rencana', labelKey: 'nav.plan', href: 'rencana-belajar.html' },
    { id: 'komunitas', labelKey: 'nav.community', href: 'komunitas.html' },
    { id: 'magang', labelKey: 'nav.internship', href: 'magang.html' }
  ];
  const PARENT = { login: '', hasil: 'tes', simulasi: 'jelajahi', jalur: 'jelajahi', rekruter: 'magang' };

  const icons = {
    beranda: 'house-door', tes: 'clipboard-check', jelajahi: 'compass',
    rencana: 'calendar3', komunitas: 'people', magang: 'briefcase'
  };

  function langSwitcherHtml(small) {
    const cls = small ? 'ak-lang-switcher ak-lang-switcher-sm' : 'ak-lang-switcher';
    const activeLang = AK.i18n ? AK.i18n.getLang() : 'id';
    const langs = AK.i18n ? AK.i18n.LANGS : [{ code: 'id', short: 'ID', name: 'Indonesia' }, { code: 'en', short: 'EN', name: 'English' }];
    return '<div class="' + cls + '" role="group" aria-label="' + esc(t('lang.label')) + '">' +
      langs.map(l => {
        const active = l.code === activeLang;
        return '<button type="button" class="ak-lang-btn' + (active ? ' active' : '') + '" data-lang="' + l.code + '" title="' + esc(l.name) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(l.short) + '</button>';
      }).join('') +
      '</div>';
  }

  function menuItems(page, mobile) {
    const active = PARENT[page] ?? page;
    const visible = MENU.filter(item => !AK.access.memberLabel(item.href) || AK.ui.getProfile());
    return visible.map(m => {
      const current = m.id === active;
      const icon = mobile ? '<i class="bi bi-' + icons[m.id] + '" aria-hidden="true"></i>' : '';
      return '<li class="nav-item"><a class="nav-link' + (current ? ' active' : '') +
        '" href="' + m.href + '"' + (current ? ' aria-current="page"' : '') + '>' +
        icon + esc(t(m.labelKey)) + '</a></li>';
    }).join('');
  }

  function guestLoginLink(id) {
    const href = esc(AK.access.loginUrl(AK.access.returnTo));
    return '<a class="btn btn-primary" href="' + href + '" id="' + id + '"><i class="bi bi-box-arrow-in-right me-1" aria-hidden="true"></i>' + esc(t('nav.login')) + '</a>';
  }

  function mobileMenu(page) {
    const profile = AK.ui.getProfile();
    const account = profile
      ? '<span class="ak-drawer-user"><i class="bi bi-person-circle" aria-hidden="true"></i>' +
        esc(profile.name) + '</span><a href="hasil.html">' + esc(t('nav.myresult')) + '</a>' +
        '<button id="logout-btn-m" type="button">' + esc(t('nav.logout')) + '</button>'
      : guestLoginLink('login-link-m');
    return '<aside class="offcanvas offcanvas-end ak-drawer" tabindex="-1" id="mainMenu" aria-labelledby="mainMenuLabel">' +
      '<div class="ak-drawer-head"><h2 class="h5 m-0" id="mainMenuLabel">' + esc(t('nav.menu')) + '</h2>' +
      '<button type="button" class="ak-drawer-close" data-bs-dismiss="offcanvas" aria-label="' + esc(t('nav.closemenu')) + '"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div>' +
      '<nav aria-label="' + esc(t('nav.mobilenav')) + '"><ul class="ak-drawer-links">' + menuItems(page, true) + '</ul></nav>' +
      '<div class="ak-drawer-account">' + account + '</div>' +
      '<div class="px-1 pb-2 mt-1">' + langSwitcherHtml(true) + '</div></aside>';
  }

  function navHtml(page) {
    const profile = AK.ui.getProfile();
    const account = profile
      ? '<div class="dropdown"><button class="btn btn-outline-primary dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false" id="account-btn"><i class="bi bi-person-circle" aria-hidden="true"></i><span class="text-truncate" style="max-width:110px">' + esc(profile.name) + '</span></button>'
        + '<ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="hasil.html"><i class="bi bi-stars me-2" aria-hidden="true"></i>' + esc(t('nav.myresult')) + '</a></li><li><a class="dropdown-item" href="rencana-belajar.html"><i class="bi bi-calendar-check me-2" aria-hidden="true"></i>' + esc(t('nav.myplan')) + '</a></li><li><hr class="dropdown-divider"></li><li><button class="dropdown-item" type="button" id="logout-btn"><i class="bi bi-box-arrow-right me-2" aria-hidden="true"></i>' + esc(t('nav.logout')) + '</button></li></ul></div>'
      : guestLoginLink('login-link');
    return '<a class="skip-link" href="#main">' + esc(t('nav.skip')) + '</a>'
      + '<nav class="navbar navbar-expand-lg ak-navbar sticky-top" aria-label="' + esc(t('nav.mainnav')) + '"><div class="container">'
      + '<a class="navbar-brand" href="index.html" aria-label="' + esc(t('nav.brand')) + '"><img class="ak-brand-logo" src="assets/logo/arahkarya-logo.png" alt="ArahKarya" width="160" height="44"></a>'
      + '<div class="d-flex align-items-center gap-2 order-lg-3">'
      + '<div class="d-none d-lg-flex align-items-center gap-2">' + langSwitcherHtml(false) + account + '</div>'
      + '<button class="navbar-toggler d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mainMenu" aria-controls="mainMenu" aria-expanded="false" id="menu-trigger" aria-label="' + esc(t('nav.openmenu')) + '"><i class="bi bi-list fs-4" aria-hidden="true"></i></button></div>'
      + '<ul class="navbar-nav d-none d-lg-flex mx-lg-auto gap-lg-1">' + menuItems(page, false) + '</ul>'
      + '</div></nav>';
  }

  function footerHtml() {
    const signedIn = Boolean(AK.ui.getProfile());
    const accountLinks = signedIn
      ? '<li><a href="hasil.html">' + esc(t('footer.myresult')) + '</a></li><li><a href="rencana-belajar.html">' + esc(t('footer.myplan')) + '</a></li><li><a href="komunitas.html">' + esc(t('footer.consult')) + '</a></li><li><a href="magang.html">' + esc(t('footer.intern')) + '</a></li>'
      : '<li><a href="' + esc(AK.access.loginUrl(AK.access.returnTo)) + '">' + esc(t('footer.login')) + '</a></li><li><a href="' + esc(AK.access.loginUrl(AK.access.returnTo, true)) + '">' + esc(t('footer.register')) + '</a></li>';
    return '<footer class="ak-footer"><div class="container py-5"><div class="row g-4">'
      + '<div class="col-lg-5"><img class="ak-footer-logo mb-3" src="assets/logo/arahkarya-logo.png" alt="ArahKarya" width="160" height="44"><p class="mb-2">' + esc(t('footer.tagline')) + '</p><p class="small mb-0">' + esc(t('footer.desc')) + '</p></div>'
      + '<div class="col-6 col-lg-3"><h2>' + esc(t('footer.explore')) + '</h2><ul class="list-unstyled mb-0 d-grid gap-2"><li><a href="tes-minat.html">' + esc(t('footer.test')) + '</a></li><li><a href="hasil.html">' + esc(t('footer.result')) + '</a></li><li><a href="jelajahi.html">' + esc(t('footer.fields')) + '</a></li><li><a href="simulasi.html">' + esc(t('footer.sim')) + '</a></li><li><a href="jalur-karier.html">' + esc(t('footer.career')) + '</a></li></ul></div>'
      + '<div class="col-6 col-lg-4"><h2>' + esc(t(signedIn ? 'footer.myspace' : 'footer.account')) + '</h2><ul class="list-unstyled mb-0 d-grid gap-2">' + accountLinks + '</ul></div>'
      + '</div><hr class="my-4"><div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 small"><span>' + esc(t('footer.disclaimer')) + '</span>'
      + '<div class="d-flex flex-wrap gap-2 align-items-center"><span class="me-1">' + esc(t('footer.display')) + '</span><button type="button" class="btn btn-sm btn-outline-light-ak" id="theme-toggle" aria-pressed="false"><i class="bi bi-moon-stars" aria-hidden="true"></i></button>' + langSwitcherHtml(true) + '</div>'
      + '<button type="button" class="btn btn-sm btn-outline-light-ak align-self-start align-self-md-auto" id="reset-data"><i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>' + esc(t('footer.reset')) + '</button></div></div></footer>';
  }

  AK.ui.onReady(function () {
    const page = document.body.dataset.page || '';
    const nav = document.getElementById('site-nav');
    const foot = document.getElementById('site-footer');

    function mountDrawer() {
      const old = document.getElementById('mainMenu');
      if (old) {
        const inst = window.bootstrap && bootstrap.Offcanvas.getInstance(old);
        if (inst) { inst.hide(); inst.dispose(); }
        old.remove();
      }
      document.body.insertAdjacentHTML('beforeend', mobileMenu(page));
      const trigger = document.getElementById('menu-trigger');
      const drawer = document.getElementById('mainMenu');
      if (drawer && trigger) {
        drawer.addEventListener('show.bs.offcanvas', () => trigger.setAttribute('aria-expanded', 'true'));
        drawer.addEventListener('hidden.bs.offcanvas', () => trigger.setAttribute('aria-expanded', 'false'));
      }
    }

    function bindActions() {
      const tt = document.getElementById('theme-toggle');
      if (tt) tt.addEventListener('click', AK.ui.toggleTheme);

      function logout() {
        AK.ui.confirm({
          title: t('modal.logout.title'),
          body: t('modal.logout.body'),
          okText: t('modal.logout.ok'),
          cancelText: t('ui.cancel'),
          onOk: function () { AK.storage.remove(AK.KEYS.profile); window.location.replace('index.html'); }
        });
      }
      document.getElementById('logout-btn')?.addEventListener('click', logout);
      document.getElementById('logout-btn-m')?.addEventListener('click', () => {
        const drawer = document.getElementById('mainMenu');
        if (drawer) {
          drawer.addEventListener('hidden.bs.offcanvas', logout, { once: true });
          bootstrap.Offcanvas.getOrCreateInstance(drawer).hide();
        }
      });

      const reset = document.getElementById('reset-data');
      if (reset) reset.addEventListener('click', function () {
        AK.ui.confirm({
          title: t('modal.reset.title'),
          body: t('modal.reset.body'),
          okText: t('modal.reset.ok'),
          cancelText: t('ui.cancel'),
          danger: true,
          onOk: function () {
            AK.storage.resetAll();
            AK.ui.toast(t('toast.reset'));
            setTimeout(() => (window.location.href = 'index.html'), 700);
          }
        });
      });
      if (AK.i18n) AK.i18n.bindButtons();
    }

    function renderAll() {
      if (nav) {
        nav.innerHTML = navHtml(page);
        mountDrawer();
      }
      if (foot) foot.innerHTML = footerHtml();
      AK.ui.applyTheme(AK.ui.getTheme());
      bindActions();
    }

    renderAll();

    const closeDrawer = () => {
      const d = document.getElementById('mainMenu');
      if (d && window.bootstrap) bootstrap.Offcanvas.getInstance(d)?.hide();
    };
    window.matchMedia('(min-width: 992px)').addEventListener('change', e => { if (e.matches) closeDrawer(); });
    window.addEventListener('pageshow', e => { if (e.persisted) closeDrawer(); });

    if (AK.i18n) {
      document.addEventListener('ak:langchange', renderAll);
    }
  });
})();
