(() => {
  'use strict';
  const field = document.body.dataset.studio || AK.ui.param('bidang');
  const rawSpec = AK.projects[field];
  if (!rawSpec) return;
  const $ = id => document.getElementById(id);
  const esc = AK.ui.esc;
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locField = (f) => (AK.i18n ? AK.i18n.field(f) : f);
  const locProj = (id) => (AK.i18n ? AK.i18n.project(id) : AK.projects[id]);
  const progress = () => AK.storage.get(AK.KEYS.sim, {})[field]?.studio || { answers: [], checked: false, reflection: '' };
  function update(change) {
    AK.storage.update(AK.KEYS.sim, all => {
      const prior = all[field] || {};
      all[field] = { ...prior, studio: { ...progress(), ...change } };
      return all;
    });
  }
  const studioField = AK.ui.field(field);

  function renderHeaderAndQuiz() {
    const spec = locProj(field);
    const lf = locField(studioField);
    const lvl = AK.i18n ? AK.i18n.levelLabel(studioField.level) : studioField.level;
    document.title = spec.title + ' | ArahKarya';
    $('studio-h').textContent = spec.title;
    $('studio-field').textContent = lf.name;
    $('studio-sub').textContent = t('studio.sub', { product: spec.product });
    $('project-meta').textContent = t('studio.meta', { m: studioField.minutes, level: lvl });
    $('plan-link').href = 'rencana-belajar.html?bidang=' + field;
    $('plan-link').textContent = t('studio.planlink', { name: lf.name });
    $('consult-link').href = 'komunitas.html?bidang=' + encodeURIComponent(field) + '#konsultasi';
    const quiz = $('case-questions');
    quiz.innerHTML = spec.questions.map(([question, options], i) => '<fieldset class="case-question"><legend>' + esc(question) + '</legend>' +
      options.map((option, j) => '<label class="case-option"><input type="radio" name="case-' + i + '" value="' + j + '" data-question="' + i + '"><span>' + esc(option) + '</span></label>').join('') + '<p class="case-reply" id="reply-' + i + '" aria-live="polite"></p></fieldset>').join('');
    showAnswers();
  }

  function showAnswers() {
    const spec = locProj(field);
    const quiz = $('case-questions');
    const { answers } = progress();
    spec.questions.forEach((q, i) => {
      const chosen = answers[i];
      if (!Number.isInteger(chosen)) return;
      const radio = quiz.querySelector('[name="case-' + i + '"][value="' + chosen + '"]');
      if (!radio) return;
      radio.checked = true;
      $('reply-' + i).textContent = (chosen === q[2] ? t('studio.reply.ok') : t('studio.reply.no')) + q[3];
      $('reply-' + i).dataset.correct = String(chosen === q[2]);
    });
    const count = spec.questions.filter((q, i) => answers[i] === q[2]).length;
    const phaseLabel = progress().run?.final ? t('studio.status.final') : progress().run?.first ? t('studio.status.rev') : t('studio.status.init');
    $('studio-status').textContent = t('studio.status.line', { phase: phaseLabel, count: count });
    $('quiz-total').textContent = count + ' / 2';
  }

  renderHeaderAndQuiz();
  $('case-questions').onchange = e => {
    const i = Number(e.target.dataset.question), answers = [...progress().answers];
    answers[i] = Number(e.target.value); update({ answers }); showAnswers();
  };
  function section(name, focus = false) {
    const project = name === 'proyek';
    $('work-pane').hidden = !project; $('quiz-pane').hidden = project;
    $('show-project').setAttribute('aria-pressed', String(project));
    $('show-quiz').setAttribute('aria-pressed', String(!project));
    if (focus) { const heading = project ? $('work-title') : $('quiz-title'); heading.focus(); heading.scrollIntoView({ block: 'start' }); }
  }
  $('show-project').onclick = () => section('proyek');
  $('show-quiz').onclick = () => section('kasus');
  $('go-quiz').onclick = () => section('kasus', true);
  $('revise-project').onclick = () => section('proyek', true);
  AK.startClientWork(field, progress, update, showAnswers);
  const recordStart = () => {
    if (!progress().touchedAt) update({ touchedAt: new Date().toISOString() });
  };
  $('project-tools').addEventListener('input', recordStart);
  $('project-tools').addEventListener('studio-edit', recordStart);
  for (const [id, key] of [['experience-interest', 'interest'], ['experience-challenge', 'challenge']]) {
    $(id).value = progress()[key] || '';
    $(id).addEventListener('input', e => update({ [key]: e.target.value }));
  }
  $('reflection').value = progress().reflection || '';
  $('reflection').oninput = e => { update({ reflection: e.target.value }); };
  showAnswers(); section('proyek');
  document.addEventListener('ak:langchange', renderHeaderAndQuiz);
})();
