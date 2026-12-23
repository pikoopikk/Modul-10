/* ==========================================================================
   ArahKarya — test.js
   Tes minat 12 pertanyaan: navigasi, simpan sementara, konfirmasi akhir,
   dan perhitungan hasil (lihat AK.ui.computeResult di main.js).
   ========================================================================== */
(function () {
  'use strict';
  const AK = window.AK;
  const $ = (id) => document.getElementById(id);
  const Q = () => AK.QUESTIONS;
  const t = (key, vars) => (AK.i18n ? AK.i18n.t(key, vars) : key);
  const locQ = (i) => (AK.i18n ? AK.i18n.question(i) : Q()[i]);
  let state = { values: {}, current: 0 };

  function persist() { AK.storage.set(AK.KEYS.answers, { values: state.values, current: state.current, updatedAt: new Date().toISOString() }); }
  function answeredCount() { return Object.keys(state.values).length; }
  function firstUnanswered() { for (let i = 0; i < Q().length; i++) if (state.values[i] === undefined) return i; return -1; }
  function warn(msg) { const w = $('q-warning'); w.textContent = msg || ''; w.hidden = !msg; }

  function render() {
    const total = Q().length; const i = state.current; const q = locQ(i);
    $('q-indicator').textContent = t('test.indicator', { n: i + 1, total: total });
    const pct = Math.round((answeredCount() / total) * 100);
    $('q-percent').textContent = t('test.pct', { pct: pct });
    $('q-bar').style.width = pct + '%';
    $('q-progress').setAttribute('aria-valuenow', String(pct));
    $('q-text').textContent = q.text;
    $('q-options').innerHTML = q.options.map((o, k) => {
      const id = 'opt-' + i + '-' + k; const checked = state.values[i] === k;
      return '<div class="ak-option"><input type="radio" name="q-' + i + '" id="' + id + '" value="' + k + '"' + (checked ? ' checked' : '') + '><label for="' + id + '"><span class="ak-option-mark"><i class="bi bi-check-lg" aria-hidden="true"></i></span><span>' + AK.ui.esc(o.text) + '</span></label></div>';
    }).join('');
    $('q-options').querySelectorAll('input').forEach((inp) => inp.addEventListener('change', () => {
      state.values[i] = Number(inp.value); state.current = i; persist(); warn(''); renderChrome();
    }));
    $('q-dots').innerHTML = Q().map((_, k) => {
      const cls = k === i ? 'is-current' : (state.values[k] !== undefined ? 'is-done' : '');
      const lbl = t(state.values[k] !== undefined ? 'test.dot.answered' : 'test.dot.unanswered', { n: k + 1 });
      return '<button type="button" class="ak-dot ' + cls + '" data-go="' + k + '" aria-label="' + AK.ui.esc(lbl) + '"' + (k === i ? ' aria-current="step"' : '') + '>' + (k + 1) + '</button>';
    }).join('');
    $('q-dots').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
    $('q-prev').disabled = i === 0;
    $('q-next').innerHTML = i === total - 1
      ? AK.ui.esc(t('test.finishbtn')) + ' <i class="bi bi-check2-circle ms-1" aria-hidden="true"></i>'
      : AK.ui.esc(t('test.next')) + ' <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>';
    const note = document.getElementById('q-existing-note');
    if (note) {
      note.querySelector('span').textContent = t('test.alert.hasresult');
      note.querySelector('a').textContent = t('test.alert.viewresult');
    }
  }
  function renderChrome() {
    const total = Q().length; const pct = Math.round((answeredCount() / total) * 100);
    $('q-percent').textContent = t('test.pct', { pct: pct }); $('q-bar').style.width = pct + '%'; $('q-progress').setAttribute('aria-valuenow', String(pct));
    $('q-dots').querySelectorAll('button').forEach((b, k) => {
      b.classList.toggle('is-done', k !== state.current && state.values[k] !== undefined);
      b.classList.toggle('is-current', k === state.current);
    });
  }
  function go(k) { state.current = Math.max(0, Math.min(Q().length - 1, k)); persist(); warn(''); render(); $('q-text').scrollIntoView({ block: 'center', behavior: 'auto' }); }

  function finish() {
    const first = firstUnanswered();
    if (first !== -1) {
      go(first);
      warn(t('test.warn.missing', { n: first + 1 }));
      return;
    }
    AK.ui.confirm({
      title: t('test.confirm.finish.title'),
      body: t('test.confirm.finish.body', { n: Q().length, total: Q().length }),
      okText: t('test.confirm.finish.ok'),
      cancelText: t('ui.cancel'),
      onOk: function () {
        const result = AK.ui.computeResult(state.values);
        result.answers = Object.assign({}, state.values);
        AK.storage.set(AK.KEYS.result, result);
        persist();
        window.location.href = 'hasil.html';
      }
    });
  }

  AK.ui.onReady(function () {
    const saved = AK.storage.get(AK.KEYS.answers, null);
    if (saved && saved.values) {
      state.values = saved.values;
      const first = firstUnanswered();
      state.current = typeof saved.current === 'number' ? saved.current : (first === -1 ? 0 : first);
      if (answeredCount() > 0 && answeredCount() < Q().length && typeof saved.current !== 'number') state.current = first;
    }
    if (AK.ui.getResult()) {
      const quiz = $('quiz');
      const note = document.createElement('div');
      note.id = 'q-existing-note';
      note.className = 'alert alert-info d-flex flex-wrap justify-content-between align-items-center gap-2';
      note.innerHTML = '<span>' + AK.ui.esc(t('test.alert.hasresult')) + '</span><a class="btn btn-sm btn-primary" href="hasil.html">' + AK.ui.esc(t('test.alert.viewresult')) + '</a>';
      quiz.parentNode.insertBefore(note, quiz);
    }
    $('q-prev').addEventListener('click', () => go(state.current - 1));
    $('q-next').addEventListener('click', () => {
      if (state.values[state.current] === undefined) { warn(t('test.warn.pick')); return; }
      if (state.current === Q().length - 1) finish(); else go(state.current + 1);
    });
    $('q-save').addEventListener('click', () => { persist(); AK.ui.toast(t('test.toast.saved')); });
    $('q-restart').addEventListener('click', () => AK.ui.confirm({
      title: t('test.confirm.restart.title'),
      body: t('test.confirm.restart.body'),
      okText: t('test.confirm.restart.ok'),
      cancelText: t('ui.cancel'),
      danger: true,
      onOk: () => { state = { values: {}, current: 0 }; AK.storage.remove(AK.KEYS.answers); warn(''); render(); AK.ui.toast(t('test.toast.restarted'), 'info'); }
    }));
    render();
    document.addEventListener('ak:langchange', render);
  });
})();
