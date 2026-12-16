/* PAISA module engine
   Renders a 15-minute module from one data object:
   scenario -> lesson -> practice -> quick check -> complete.
   Each module page calls PAISA.render({...}). */
(function () {
  'use strict';

  var CSS = [
    '.pm-head{margin:20px 0 10px;max-width:760px}',
    '.pm-head h1{font-size:44px;margin:0 0 10px;color:var(--red)}',
    '.pm-head .crumb{font-size:15px;color:var(--muted);margin-bottom:4px}',
    '.pm-head p{font-size:19px}',
    '.pm-lesson{max-width:800px}',
    '.pm-lesson h3{margin-top:30px}',
    '.pm-lesson .keyline{background:var(--tint);border-radius:8px;padding:14px 18px;margin:16px 0}',
    '.pm-lesson table{width:100%;border-collapse:collapse;margin:14px 0;background:var(--paper)}',
    '.pm-lesson th{background:var(--ink);color:var(--cream);text-align:left;padding:10px 12px;font-family:Outfit,sans-serif;font-weight:600}',
    '.pm-lesson td{border-bottom:1px solid var(--line);padding:10px 12px;vertical-align:top}',
    '.pm-lesson .twoc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}',
    '.pm-lesson .twoc>div{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:16px 18px}',
    '.pm-lesson .twoc h4{margin-top:0}',
    '.pm-table{width:100%;border-collapse:collapse;margin:12px 0 18px;font-size:16px}',
    '.pm-table th,.pm-table td{border-bottom:1px solid var(--line);padding:9px 10px;text-align:left;vertical-align:top}',
    '.pm-table th{font-family:Outfit,sans-serif;font-size:14px;text-transform:uppercase;letter-spacing:.5px;color:var(--muted)}',
    'sup.ref{font-size:11px;line-height:0;margin-left:1px}',
    'sup.ref a{color:var(--muted);text-decoration:none}',
    'sup.ref a:hover{color:var(--red)}',
    '.pm-act{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:22px 24px;margin:22px 0}',
    '.pm-act h3{margin-top:0}',
    '.pm-item{border:2px solid var(--line);border-radius:10px;padding:12px 14px;margin:10px 0;background:var(--cream)}',
    '.pm-item .meta{font-size:13px;color:var(--muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:1px}',
    '.pm-item .opts{margin-top:10px;display:flex;gap:8px;flex-wrap:wrap}',
    '.pm-item .opts button{border:2px solid var(--ink);background:#fff;border-radius:999px;padding:5px 14px;font-size:14px;font-weight:600}',
    '.pm-item.right{border-color:var(--green);background:#EAF5EE}',
    '.pm-item.wrong{border-color:var(--red);background:#FBEDEC}',
    '.pm-item .why{display:none;margin-top:8px;font-size:15px}',
    '.pm-item.right .why,.pm-item.wrong .why{display:block}',
    '.pm-score{font-family:Anton,sans-serif;font-size:24px;color:var(--red)}',
    '.pm-plan{display:grid;gap:8px;margin-top:12px}',
    '.pm-zone{border:2px solid var(--line);border-radius:8px;padding:10px 12px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;min-height:96px}',
    '.pm-zone .nm{font-weight:600;font-size:15px}',
    '.pm-zone .tog{display:flex;gap:6px;margin-top:8px}',
    '.pm-zone .tog button{flex:1;border:2px solid var(--line);border-radius:6px;background:#fff;padding:4px;font-size:13px;font-weight:600}',
    '.pm-zone .tog button.sel-a{background:var(--slate);color:#fff;border-color:var(--slate)}',
    '.pm-zone .tog button.sel-b{background:var(--red);color:#fff;border-color:var(--red)}',
    '.pm-zone.right{border-color:var(--green)}.pm-zone.wrong{border-color:var(--red)}',
    '.pm-zone .why{display:none;font-size:13px;margin-top:6px}',
    '.pm-zone.right .why,.pm-zone.wrong .why{display:block}',
    '.pm-order{display:flex;flex-direction:column;gap:8px;margin-top:10px}',
    '.pm-order button{text-align:left;border:2px solid var(--line);background:#fff;border-radius:8px;padding:10px 14px;font-size:16px}',
    '.pm-order button .n{display:inline-block;width:26px;height:26px;border-radius:50%;background:var(--line);color:var(--ink);text-align:center;line-height:26px;font-weight:700;margin-right:10px;font-size:14px}',
    '.pm-order button.picked .n{background:var(--red);color:var(--cream)}',
    '.pm-order button.ok{border-color:var(--green)}.pm-order button.bad{border-color:var(--red)}',
    '.pm-step{display:none}.pm-step.show{display:block}',
    '.pm-sources{margin:44px 0 10px;max-width:860px;border-top:1px solid var(--line);padding-top:10px}',
    '.pm-sources summary{cursor:pointer;color:var(--muted);font-size:15px;padding:6px 0}',
    '.pm-sources ol{font-size:14px;color:var(--muted);padding-left:22px}',
    '.pm-sources li{margin-bottom:6px}',
    '.pm-sources li:target{background:var(--tint)}',
    '.pm-draft{font-size:14px;color:var(--muted);font-style:italic;margin:4px 0 0}',
    '@media (max-width:600px){.pm-head h1{font-size:30px}.pm-lesson .twoc{grid-template-columns:1fr}.pm-act{padding:16px}.pm-plan{grid-template-columns:1fr 1fr !important;grid-template-areas:none !important}.pm-plan .pm-zone{grid-area:auto !important}}'
  ].join('\n');

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'style') e.setAttribute('style', attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- activities ---------- */
  function actSort(a) {
    var box = el('div', { class: 'pm-act' }, '<h3>' + a.title + '</h3>' + (a.intro ? '<p>' + a.intro + '</p>' : ''));
    var res = {}, score = el('p', null, 'Score: <span class="pm-score">0 / ' + a.items.length + '</span>');
    a.items.forEach(function (it, i) {
      var d = el('div', { class: 'pm-item' }, (it.meta ? '<div class="meta">' + it.meta + '</div>' : '') + '<div>' + it.text + '</div><div class="opts"></div><div class="why"></div>');
      a.categories.forEach(function (c) {
        var b = el('button', { type: 'button' }, c.label);
        b.addEventListener('click', function () {
          var ok = c.key === it.answer; res[i] = ok;
          d.classList.remove('right', 'wrong'); d.classList.add(ok ? 'right' : 'wrong');
          d.querySelector('.why').innerHTML = (ok ? '&#10003; Correct. ' : '&#10007; Not quite. ') + it.why;
          var s = 0; for (var q in res) if (res[q]) s++;
          score.querySelector('.pm-score').textContent = s + ' / ' + a.items.length;
        });
        d.querySelector('.opts').appendChild(b);
      });
      box.appendChild(d);
    });
    box.appendChild(score);
    return box;
  }

  function actScenario(a) {
    var box = el('div', { class: 'pm-act' }, '<h3>' + a.title + '</h3>' + (a.intro ? '<p>' + a.intro + '</p>' : ''));
    var holder = el('div'), idx = 0, good = 0;
    var tally = el('p', { style: 'display:none' });
    function show() {
      holder.innerHTML = '';
      var st = a.steps[idx];
      var card = el('div', { class: 'scene', style: 'font-size:17px;margin-bottom:12px' }, '<div style="font-size:13px;letter-spacing:1px;text-transform:uppercase;opacity:.8;margin-bottom:6px">Situation ' + (idx + 1) + ' of ' + a.steps.length + '</div>' + st.prompt);
      holder.appendChild(card);
      var ch = el('div', { class: 'choices' }), fb = el('div', { class: 'feedback' }), answered = false;
      st.options.forEach(function (o) {
        var b = el('button', { type: 'button', class: 'choice' }, o.text);
        b.addEventListener('click', function () {
          ch.querySelectorAll('.choice').forEach(function (x) { x.classList.remove('right', 'wrong'); });
          b.classList.add(o.good ? 'right' : 'wrong');
          fb.className = 'feedback show ' + (o.good ? 'good' : 'bad'); fb.innerHTML = o.fb;
          if (!answered && o.good) good++;
          answered = true; nx.style.display = 'inline-block';
        });
        ch.appendChild(b);
      });
      holder.appendChild(ch); holder.appendChild(fb);
      var nx = el('button', { type: 'button', class: 'btn-paisa ghost', style: 'display:none;margin-top:12px' }, idx < a.steps.length - 1 ? 'Next situation &rarr;' : 'Finish');
      nx.addEventListener('click', function () {
        if (idx < a.steps.length - 1) { idx++; show(); }
        else { holder.innerHTML = ''; tally.style.display = 'block'; tally.innerHTML = '<span class="pm-score">' + good + ' / ' + a.steps.length + '</span> best choices on the first try. <button type="button" class="btn-paisa ghost" style="padding:6px 14px;font-size:14px;margin-left:8px">Try again</button>'; tally.querySelector('button').onclick = function () { idx = 0; good = 0; tally.style.display = 'none'; show(); }; }
      });
      holder.appendChild(nx);
    }
    box.appendChild(holder); box.appendChild(tally); show();
    return box;
  }

  function actZones(a) {
    var box = el('div', { class: 'pm-act' }, '<h3>' + a.title + '</h3>' + (a.intro ? '<p>' + a.intro + '</p>' : ''));
    var plan = el('div', { class: 'pm-plan', style: 'grid-template-columns:' + (a.columns || 'repeat(4,minmax(0,1fr))') + (a.areas ? ';grid-template-areas:' + a.areas : '') });
    var sel = {};
    a.zones.forEach(function (z, i) {
      var d = el('div', { class: 'pm-zone', style: z.area ? 'grid-area:' + z.area : '' }, '<div class="nm">' + z.name + '</div><div class="tog"><button type="button" data-v="a">' + a.labels[0] + '</button><button type="button" data-v="b">' + a.labels[1] + '</button></div><div class="why"></div>');
      d.querySelectorAll('.tog button').forEach(function (b) {
        b.addEventListener('click', function () {
          sel[i] = b.dataset.v;
          d.querySelectorAll('.tog button').forEach(function (x) { x.className = ''; });
          b.className = b.dataset.v === 'a' ? 'sel-a' : 'sel-b';
          d.classList.remove('right', 'wrong');
        });
      });
      plan.appendChild(d);
    });
    box.appendChild(plan);
    var res = el('span', { class: 'pm-score', style: 'margin-left:12px' });
    var btn = el('button', { type: 'button', class: 'btn-paisa', style: 'margin-top:16px' }, 'Check my map');
    btn.addEventListener('click', function () {
      var s = 0, n = 0;
      plan.querySelectorAll('.pm-zone').forEach(function (d, i) {
        d.classList.remove('right', 'wrong');
        if (!sel[i]) return; n++;
        var ok = sel[i] === a.zones[i].answer; if (ok) s++;
        d.classList.add(ok ? 'right' : 'wrong');
        d.querySelector('.why').innerHTML = (ok ? '&#10003; ' : '&#10007; ') + a.zones[i].why;
      });
      res.textContent = n ? s + ' / ' + a.zones.length : 'Mark at least one area first.';
    });
    var p = el('p'); p.appendChild(btn); p.appendChild(res); box.appendChild(p);
    return box;
  }

  function actOrder(a) {
    var box = el('div', { class: 'pm-act' }, '<h3>' + a.title + '</h3>' + (a.intro ? '<p>' + a.intro + '</p>' : ''));
    var list = el('div', { class: 'pm-order' }), picks = [];
    var shuffled = a.items.map(function (t, i) { return { t: t, i: i }; });
    // seeded shuffle: stable between visits, never left in the correct order
    var seed = a.title.length * 31 + a.items.length;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var t = 0; t < 20; t++) {
      for (var k = shuffled.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)); var tmp = shuffled[k]; shuffled[k] = shuffled[j]; shuffled[j] = tmp; }
      var inOrder = shuffled.every(function (s, q) { return s.i === q; });
      var reversed = shuffled.every(function (s, q) { return s.i === shuffled.length - 1 - q; });
      if (!inOrder && !reversed) break;
    }
    shuffled.forEach(function (s) {
      var b = el('button', { type: 'button' }, '<span class="n">&nbsp;</span>' + s.t);
      b.addEventListener('click', function () {
        if (b.classList.contains('picked')) return;
        picks.push({ b: b, i: s.i }); b.classList.add('picked');
        b.querySelector('.n').textContent = picks.length;
        if (picks.length === a.items.length) check();
      });
      list.appendChild(b);
    });
    var fb = el('div', { class: 'feedback' });
    function check() {
      var s = 0;
      picks.forEach(function (p, k) { var ok = p.i === k; if (ok) s++; p.b.classList.add(ok ? 'ok' : 'bad'); });
      fb.className = 'feedback show ' + (s === a.items.length ? 'good' : 'bad');
      fb.innerHTML = (s === a.items.length ? '<b>Right order.</b> ' : '<b>' + s + ' of ' + a.items.length + ' in the right place.</b> The order is: ') +
        (s === a.items.length ? (a.done || '') : '<ol style="margin:8px 0 0">' + a.items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' + (a.done ? '<p style="margin:8px 0 0">' + a.done + '</p>' : ''));
    }
    var reset = el('button', { type: 'button', class: 'btn-paisa ghost', style: 'margin-top:12px;padding:6px 16px;font-size:14px' }, 'Start over');
    reset.addEventListener('click', function () {
      picks = []; fb.className = 'feedback';
      list.querySelectorAll('button').forEach(function (b) { b.classList.remove('picked', 'ok', 'bad'); b.querySelector('.n').innerHTML = '&nbsp;'; });
    });
    box.appendChild(list); box.appendChild(fb); box.appendChild(reset);
    return box;
  }

  var ACT = { sort: actSort, scenario: actScenario, zones: actZones, order: actOrder };

  /* ---------- quiz ---------- */
  function quiz(m, onPass) {
    var wrap = el('div');
    m.quiz.forEach(function (q, i) {
      var h = '<b>' + (i + 1) + '. ' + q.q + '</b>';
      q.o.forEach(function (o, j) { h += '<label><input type="radio" name="pq' + i + '" value="' + j + '"> ' + o + '</label>'; });
      h += '<div class="exp">' + q.e + '</div>';
      wrap.appendChild(el('div', { class: 'quiz-q' }, h));
    });
    var need = Math.ceil(m.quiz.length * 0.8);
    var btn = el('button', { type: 'button', class: 'btn-paisa' }, 'Submit answers');
    var sc = el('span', { class: 'pm-score', style: 'margin-left:12px' });
    var fb = el('div', { class: 'feedback' });
    btn.addEventListener('click', function () {
      var s = 0, n = 0;
      wrap.querySelectorAll('.quiz-q').forEach(function (d, i) {
        var sel = d.querySelector('input:checked');
        d.querySelectorAll('label').forEach(function (l) { l.classList.remove('right', 'wrong'); });
        if (sel) { n++; if (+sel.value === m.quiz[i].a) s++; else sel.parentNode.classList.add('wrong'); }
        d.querySelectorAll('label')[m.quiz[i].a].classList.add('right');
        d.classList.add('graded');
      });
      if (n < m.quiz.length) { fb.className = 'feedback show bad'; fb.innerHTML = 'Please answer all ' + m.quiz.length + ' questions.'; return; }
      sc.textContent = s + ' / ' + m.quiz.length;
      if (s >= need) {
        fb.className = 'feedback show good';
        fb.innerHTML = '<b>You passed.</b> <button type="button" class="btn-paisa" style="margin-left:10px">See your takeaway &rarr;</button>';
        store('paisaPassed_' + m.num, '1');
        fb.querySelector('button').onclick = function () { onPass(s); };
      } else {
        fb.className = 'feedback show bad';
        fb.innerHTML = 'You scored ' + s + ' / ' + m.quiz.length + '. You need ' + need + ' to pass. Review the explanations above, change your answers, and submit again.';
      }
    });
    var p = el('p'); p.appendChild(btn); p.appendChild(sc);
    var out = el('div'); out.appendChild(el('p', null, 'Answer all ' + m.quiz.length + ' questions. You need <b>' + need + ' out of ' + m.quiz.length + '</b> to complete the module.'));
    out.appendChild(wrap); out.appendChild(p); out.appendChild(fb);
    return out;
  }

  /* ---------- question form (saved in this browser for Module 12) ---------- */
  function questionForm(num) {
    var f = el('div', { style: 'margin-top:34px;max-width:760px' },
      '<h3>Questions about this module?</h3><p>Submit a question and a PAISA trainer will reply by email within 3 business days. Your questions are also saved for your clinic&rsquo;s final check-in in Module 12.</p>' +
      '<form autocomplete="off" novalidate style="background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:18px 20px">' +
      '<label style="display:block;font-family:Outfit,sans-serif;font-weight:600;font-size:15px;margin-bottom:6px" for="pmq">Your question</label>' +
      '<textarea id="pmq" maxlength="600" style="width:100%;box-sizing:border-box;min-height:90px;font-size:16px;padding:9px 12px;border:2px solid var(--line);border-radius:6px"></textarea>' +
      '<label style="display:block;font-family:Outfit,sans-serif;font-weight:600;font-size:15px;margin:14px 0 6px" for="pme">Email</label>' +
      '<input id="pme" type="email" placeholder="name@clinic.org" maxlength="80" style="width:100%;box-sizing:border-box;font-size:16px;padding:9px 12px;border:2px solid var(--line);border-radius:6px">' +
      '<p class="note" style="margin:10px 0 0">Do not include patient names or details. PAISA can clarify training content; questions about a specific legal situation should go to your clinic&rsquo;s legal counsel.</p>' +
      '<p style="margin:14px 0 0"><button class="btn-paisa" type="submit">Submit question</button></p>' +
      '<div class="pm-err" style="color:var(--red);font-size:15px;margin-top:10px;display:none"></div><div class="feedback good pm-ok" style="margin-top:12px"></div></form>');
    var form = f.querySelector('form'), err = f.querySelector('.pm-err'), ok = f.querySelector('.pm-ok');
    form.addEventListener('input', function () { err.style.display = 'none'; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = f.querySelector('#pmq').value.trim(), em = f.querySelector('#pme').value.trim();
      if (!t) { err.textContent = 'Enter a question first.'; err.style.display = 'block'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { err.textContent = 'Enter a valid email address.'; err.style.display = 'block'; return; }
      var list = []; try { list = JSON.parse(store('paisaQuestions') || '[]'); } catch (x) {}
      list.push({ module: num, text: t, email: em, date: new Date().toLocaleDateString(), discuss: true });
      store('paisaQuestions', JSON.stringify(list));
      f.querySelector('#pmq').value = '';
      ok.className = 'feedback good show pm-ok';
      ok.innerHTML = '<b>Question submitted.</b> A PAISA trainer will reply to ' + esc(em) + ' within 3 business days. It will also appear in <a href="module12.html">Module 12</a>. (Demonstration: nothing was sent.)';
    });
    return f;
  }

  /* ---------- page ---------- */
  function refs(html) {
    return (html || '').replace(/\[\[(\d+)\]\]/g, function (_, n) { return '<sup class="ref"><a href="#src-' + n + '" aria-label="Source ' + n + '">' + n + '</a></sup>'; });
  }

  function render(m) {
    m.lesson = refs(m.lesson); m.takeaway = refs(m.takeaway);
    var st = el('style', null, CSS); document.head.appendChild(st);
    var root = document.getElementById('moduleRoot');

    root.appendChild(el('div', { class: 'pm-head no-print' },
      '<p class="crumb"><a href="modules.html">Modules</a> / Unit ' + m.unit + ': ' + m.unitName + '</p>' +
      '<h1>Module ' + m.num + ': ' + m.title + '</h1><p>' + m.intro + '</p>' +
      (m.draft ? '<p class="pm-draft">Draft content, pending legal review. This module is training, not legal advice.</p>' : '')));

    var steps = [['Scenario', m.minutes[0] + ' min'], ['Lesson', m.minutes[1] + ' min'], ['Practice', m.minutes[2] + ' min'], ['Quick check', m.minutes[3] + ' min'], ['Complete', 'Takeaway']];
    root.appendChild(el('div', { class: 'progress-wrap no-print' }, '<div class="progress-bar-paisa"></div>'));
    var stepper = el('div', { class: 'stepper no-print' });
    steps.forEach(function (s, i) { stepper.appendChild(el('button', { type: 'button', 'data-step': i }, (i < 4 ? (i + 1) + '. ' : '') + s[0] + '<small>' + s[1] + '</small>')); });
    root.appendChild(stepper);

    var secs = [];
    function section(i, title) {
      var s = el('section', { class: 'pm-step' });
      if (title) s.appendChild(el('h2', null, title + ' <span class="mins">(' + steps[i][1] + ')</span>'));
      secs.push(s); root.appendChild(s); return s;
    }

    // 1. scenario
    var s0 = section(0, 'Scenario');
    s0.appendChild(el('div', { class: 'scene' }, (m.scenario.clock ? '<div class="clock">' + m.scenario.clock + '</div>' : '') + m.scenario.html));
    s0.appendChild(el('h3', null, m.scenario.question));
    var ch = el('div', { class: 'choices' }), hfb = el('div', { class: 'feedback' });
    m.scenario.choices.forEach(function (c) {
      var b = el('button', { type: 'button', class: 'choice' }, c.text);
      b.addEventListener('click', function () {
        ch.querySelectorAll('.choice').forEach(function (x) { x.classList.remove('right', 'wrong'); });
        b.classList.add(c.good ? 'right' : 'wrong');
        hfb.className = 'feedback show ' + (c.good ? 'good' : 'bad'); hfb.innerHTML = c.fb;
      });
      ch.appendChild(b);
    });
    s0.appendChild(ch); s0.appendChild(hfb);
    if (m.scenario.note) s0.appendChild(el('p', { class: 'note' }, m.scenario.note));

    // 2. lesson
    var s1 = section(1, 'Lesson');
    s1.appendChild(el('div', { class: 'pm-lesson' }, m.lesson));

    // 3. practice
    var s2 = section(2, 'Practice');
    m.activities.forEach(function (a) { s2.appendChild(ACT[a.type](a)); });

    // 4. quiz
    var passed = store('paisaPassed_' + m.num) === '1', lastScore = null;
    var s3 = section(3, 'Quick check');
    s3.appendChild(quiz(m, function (s) {
      passed = true; lastScore = s; store('paisaPassed_' + m.num, '1');
      badge.innerHTML = 'Quick check score: <b>' + s + ' / ' + m.quiz.length + '</b> &middot; Completed ' + new Date().toLocaleDateString();
      show(4);
    }));

    // 5. complete
    var s4 = section(4, null);
    s4.appendChild(el('h2', null, 'Module complete'));
    var bd = el('div', { class: 'badge-done' }, '<div class="seal">PAISA</div><h3 style="margin:0">Module ' + m.num + ': ' + m.title + '</h3><p class="bd-text" style="margin-top:8px"></p>');
    var badge = bd.querySelector('.bd-text');
    s4.appendChild(bd);
    if (m.scenario.wrapup) { s4.appendChild(el('h3', null, 'Back to the scenario')); s4.appendChild(el('div', { class: 'scene', style: 'font-size:17px' }, m.scenario.wrapup)); }
    s4.appendChild(el('h3', null, 'Takeaway'));
    s4.appendChild(el('div', { class: 'pm-lesson' }, m.takeaway));
    s4.appendChild(questionForm(m.num));
    if (m.next) s4.appendChild(el('p', { class: 'disclaimer no-print', style: 'margin-top:24px' }, 'Next up: ' + m.next));

    // nav
    var nav = el('div', { class: 'step-nav no-print' });
    var back = el('button', { type: 'button', class: 'btn-paisa ghost' }, '&larr; Back');
    var next = el('button', { type: 'button', class: 'btn-paisa' }, 'Next &rarr;');
    nav.appendChild(back); nav.appendChild(next); root.appendChild(nav);

    // sources
    if (m.sources && m.sources.length) {
      var src = el('details', { class: 'pm-sources', id: 'sources' }, '<summary>Sources and legal references (' + m.sources.length + ')</summary><ol>' +
        m.sources.map(function (s, i) { return '<li id="src-' + (i + 1) + '">' + s.text + (s.url ? ' <a href="' + s.url + '" target="_blank" rel="noopener">Link</a>' : '') + '</li>'; }).join('') +
        '</ol><p class="note">PAISA is an educational training program and does not provide legal advice. Laws and enforcement policies change; confirm any real situation with your clinic&rsquo;s legal counsel.</p>');
      root.appendChild(src);
      root.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('sup.ref a');
        if (!a) return;
        e.preventDefault(); src.open = true;
        var t = document.querySelector(a.getAttribute('href'));
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); location.hash = a.getAttribute('href'); }
      });
    }

    var cur = 0, tabs = stepper.querySelectorAll('button'), bar = root.querySelector('.progress-bar-paisa'), done = {};
    function show(i) {
      if (i === 4 && !passed) i = 3;
      cur = i;
      secs.forEach(function (s, k) { s.classList.toggle('show', k === i); });
      tabs.forEach(function (t, k) { t.classList.toggle('active', k === i); t.classList.toggle('done', !!done[k] || (k === 3 && passed)); });
      bar.style.width = (i / 4 * 100) + '%';
      back.style.visibility = i === 0 ? 'hidden' : 'visible';
      next.style.visibility = i >= 3 ? 'hidden' : 'visible';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(+t.dataset.step); }); });
    next.addEventListener('click', function () { done[cur] = true; show(Math.min(cur + 1, 4)); });
    back.addEventListener('click', function () { show(Math.max(cur - 1, 0)); });
    if (passed) badge.innerHTML = 'Completed in this browser.';
    show(0);
  }

  window.PAISA = { render: render, addActivity: function (type, fn) { ACT[type] = fn; } };
})();
