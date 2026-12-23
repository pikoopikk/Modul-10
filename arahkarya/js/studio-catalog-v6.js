(() => {
  'use strict';
  const requested = AK.ui.param('bidang');
  if (AK.ui.field(requested)) { location.replace(AK.ui.studioUrl(requested)); return; }
  const root = document.getElementById('career-studios');
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);
  const locProj = (id) => (AK.i18n ? AK.i18n.project(id) : AK.projects[id]);
  function render() {
    const progress = AK.storage.get(AK.KEYS.sim, {});
    root.innerHTML = AK.FIELDS.map(field => {
      const lf = locField(field);
      const p = locProj(field.id);
      const action = AK.ui.studioAction(progress[field.id]?.studio, t('sim.tile.start'));
      return '<a class="project-tile" href="' + AK.ui.studioUrl(field.id) + '"><span class="project-icon ' + p.color + '"><i class="bi bi-' + p.icon + '" aria-hidden="true"></i></span><small>' + AK.ui.esc(lf.name) + '</small><h2>' + AK.ui.esc(p.title) + '</h2><p>' + AK.ui.esc(t('sim.tile.meta', { product: p.product })) + '</p><span class="tile-foot">' + field.minutes + ' ' + AK.ui.esc(t('ui.minute')) + ' <b>' + AK.ui.esc(action) + ' ↗</b></span></a>';
    }).join('');
  }
  render();
  document.addEventListener('ak:langchange', render);
})();
