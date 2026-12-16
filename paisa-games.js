/* PAISA interactive games
   timeline (M1), docinspect (M2), phitap (M3), deskshift (M5),
   roster (M6), tension (M7), roles (M8).
   Each game: PAISA_GAMES.name(container, data). When the module engine is
   present, each is also registered as an activity type of the same name. */
(function () {
  'use strict';

  var CSS = [
    /* shared */
    '.pg-panel{border:1px solid var(--line);border-radius:10px;background:var(--paper);overflow:hidden}',
    '.pg-top{display:flex;justify-content:space-between;align-items:center;gap:10px;font:600 13px Outfit,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:8px}',
    '.pg-body{padding:18px 20px}',
    '.pg-say{border-left:4px solid var(--slate);background:#F4F6F5;padding:10px 14px;border-radius:0 8px 8px 0;margin:8px 0 12px;font-size:17px}',
    '.pg-say b{display:block;font:600 13px Outfit,Arial,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:var(--slate);margin-bottom:2px}',
    '.pg-q{font-weight:600;font-size:18px;margin:6px 0 10px}',
    '.pg-btnrow{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}',
    '.pg-big{font-family:Anton,sans-serif;font-size:24px;color:var(--red)}',
    '.cg-mv{transition:transform 1.3s ease-in-out,opacity .6s}',
    '.cg-zone{transition:fill .6s}',
    '.cg-tag{font:700 11px Outfit,Arial,sans-serif;letter-spacing:1px}',
    '.cg-room{font:600 14px Outfit,Arial,sans-serif;fill:#5b5450}',
    /* timeline */
    '.tl svg{display:block;width:100%;height:auto;background:#EEF1EC}',
    '.tl-shield{transition:opacity .5s}',
    '.tl-ctrl{display:flex;align-items:center;gap:12px;margin:14px 0 4px}',
    '.tl-ctrl input{flex:1;accent-color:#B9312F;height:28px}',
    '.tl-date{font-family:Anton,sans-serif;font-size:26px;color:var(--red);min-width:120px}',
    '.tl-ticks{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin:0 92px 10px 132px}',
    '.tl-card{background:var(--tint);border-radius:8px;padding:12px 16px;min-height:76px;font-size:17px}',
    '.tl-card b{display:block;font-family:Outfit,sans-serif;color:var(--red)}',
    /* document inspector */
    '.di-desk{background:linear-gradient(#8C6A52,#7A5B46);padding:26px 18px;overflow:hidden;position:relative;min-height:330px}',
    '.di-paper{background:#fff;max-width:520px;margin:0 auto;padding:22px 26px 18px;font-family:Georgia,"Times New Roman",serif;font-size:15px;color:#222;box-shadow:0 8px 20px rgba(0,0,0,.3);position:relative;transform:translateX(130%) rotate(4deg);transition:transform .7s cubic-bezier(.2,.8,.2,1)}',
    '.di-paper.in{transform:translateX(0) rotate(-1deg)}',
    '.di-paper.out{transform:translateX(-140%) rotate(-8deg)}',
    '.di-wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 44px Arial;color:rgba(185,49,47,.08);transform:rotate(-18deg);pointer-events:none}',
    '.di-lbl{position:absolute;top:8px;right:10px;font:700 10px Arial;letter-spacing:1px;color:#B9312F}',
    '.di-hdr{text-align:center;font-weight:700;letter-spacing:.5px;margin-bottom:4px}',
    '.di-ttl{text-align:center;font-weight:700;font-size:17px;margin:8px 0 12px;text-decoration:underline}',
    '.di-form{text-align:right;font-size:12px;margin:0}',
    '.di-sig{margin-top:22px;border-top:1px solid #333;padding-top:4px;font-size:13px;width:75%}',
    '.di-hot{cursor:pointer;border-radius:3px;padding:1px 2px;background:rgba(240,180,41,.18);outline:1px dashed rgba(185,49,47,.35)}',
    '.di-hot:hover{background:rgba(240,180,41,.38)}',
    '.di-hot.found{background:#F0B429;outline:2px solid #B9312F}',
    '.di-hot.miss{background:#eee;outline:1px dashed #aaa}',
    /* phi tap */
    '.pt-screen{background:#2C3138;border-radius:12px;padding:14px;box-shadow:inset 0 0 0 4px #1d2025}',
    '.pt-grid{display:grid;grid-template-columns:3fr 2fr;gap:12px}',
    '.pt-win{background:#fff;border-radius:6px;overflow:hidden}',
    '.pt-win h4{margin:0;padding:8px 12px;font-size:14px;color:#fff;background:#4F6B69;font-family:Outfit,sans-serif;letter-spacing:.5px}',
    '.pt-win.chart h4{background:#B9312F}',
    '.pt-f{display:flex;justify-content:space-between;gap:10px;width:100%;text-align:left;background:#fff;border:0;border-bottom:1px solid #eee;padding:9px 12px;font-size:15px;color:#333;cursor:pointer}',
    '.pt-f span:first-child{color:#777;font-size:13px;min-width:92px}',
    '.pt-f:hover{background:#FFF8E6}',
    '.pt-f.on{background:#FBE3E0;box-shadow:inset 4px 0 0 #B9312F}',
    '.pt-f.on span:last-child:after{content:" \\1F512"}',
    '.pt-f.ok{box-shadow:inset 4px 0 0 #2E7D4F}',
    '.pt-f.bad{box-shadow:inset 4px 0 0 #E0A100;background:#FFF4D6}',
    '.pt-why{font-size:15px;margin:6px 0 0;padding-left:18px}',
    /* desk shift */
    '.ds-wrap{display:grid;grid-template-columns:200px 1fr;gap:14px}',
    '.ds-phone{background:#2C3138;border-radius:18px;padding:16px 12px;color:#fff;text-align:center;min-height:170px}',
    '.ds-phone .ic{font-size:40px;line-height:1;display:inline-block}',
    '.ds-phone.ring .ic{animation:dsRing .5s ease-in-out infinite}',
    '@keyframes dsRing{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}',
    '.ds-phone small{display:block;opacity:.75;font-size:13px;margin-top:6px}',
    '.ds-inbox{border:1px solid var(--line);border-radius:10px;background:#fff;overflow:hidden}',
    '.ds-inbox h4{margin:0;padding:8px 12px;font-size:14px;background:#F4F6F5;color:#4F6B69}',
    '.ds-item{padding:8px 12px;border-top:1px solid #eee;font-size:15px;display:flex;gap:8px;align-items:center}',
    '.ds-item .dot{width:9px;height:9px;border-radius:50%;background:#B9312F;flex:none}',
    '.ds-item.done .dot{background:#2E7D4F}',
    '.ds-item.active{background:#FFF8E6}',
    '.ds-item .k{font:600 11px Outfit,sans-serif;letter-spacing:1px;color:#777;min-width:70px;text-transform:uppercase}',
    '.ds-log{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}',
    '.ds-log th,.ds-log td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}',
    '.ds-log th{font:600 12px Outfit,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:var(--muted)}',
    '.ds-log tr.new td{animation:dsNew 1.2s}',
    '@keyframes dsNew{from{background:#F0E2A6}to{background:transparent}}',
    /* roster */
    '.rs-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}',
    '.rs-form label{display:block;font:600 13px Outfit,sans-serif;color:var(--muted);margin:10px 0 3px;letter-spacing:.3px}',
    '.rs-form input,.rs-form select{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:6px;font-size:15px;background:#fff}',
    '.rs-form .rs-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.rs-form fieldset{border:1px solid var(--line);border-radius:8px;padding:6px 12px 12px;margin:0 0 10px}',
    '.rs-form legend{font:600 14px Outfit,sans-serif;color:var(--red);padding:0 6px;border:0;width:auto;margin:0}',
    '.rs-card{background:#fff;border:3px solid #B9312F;border-radius:10px;padding:18px 20px;font-size:14px;color:#333}',
    '.rs-side{align-self:start;position:sticky;top:180px}',
    '.rs-card h4{margin:0;font-family:Anton,sans-serif;font-weight:400;font-size:22px;letter-spacing:1px;color:#B9312F}',
    '.rs-card .sub{font-size:13px;color:#777;margin-bottom:10px}',
    '.rs-card table{width:100%;border-collapse:collapse;margin:6px 0 10px}',
    '.rs-card td{border-bottom:1px solid #eee;padding:5px 4px;vertical-align:top}',
    '.rs-card td:first-child{font-weight:600;width:38%}',
    '.rs-card tr.out td{text-decoration:line-through;color:#aaa}',
    '.rs-card tr.up td{background:#FFF1C9}',
    '.rs-card .script{background:#F2E6E1;border-radius:6px;padding:8px 10px;margin:8px 0;font-style:italic}',
    '.rs-alert{margin-top:12px;background:#1F2A3D;color:#fff;border-radius:10px;padding:10px 14px;font-size:15px;display:none}',
    '.rs-alert b{color:#F0D36A}',
    /* tension */
    '.tn svg{display:block;width:100%;height:auto;background:#F4EEE8}',
    '.tn-meter{display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--line);background:#fff}',
    '.tn-meter .bar{flex:1;height:14px;border-radius:7px;background:linear-gradient(90deg,#5FA37A,#E8C547 55%,#C9432F);position:relative}',
    '.tn-meter .pin{position:absolute;top:-5px;width:6px;height:24px;border-radius:3px;background:#222;transition:left .8s;box-shadow:0 0 0 2px #fff}',
    '.tn-meter .lbl{font:600 13px Outfit,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--muted);min-width:118px}',
    '.tn-state{font-size:15px;color:var(--muted);font-style:italic;margin:0 0 6px}',
    '.tn-fade{transition:opacity .6s,transform 1.2s ease-in-out}',
    /* roles */
    '.rl svg{display:block;width:100%;height:auto;background:#E9ECE3}',
    '.rl-card{background:#F4F6F5;border-radius:8px;padding:10px 14px;font-size:15px;margin-bottom:12px}',
    '.rl-card s{color:#999}',
    '.rl-cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
    '.rl-staff,.rl-slots{display:grid;gap:8px}',
    '.rl-chip{display:flex;flex-direction:column;align-items:flex-start;text-align:left;border:2px solid var(--line);border-radius:10px;background:#fff;padding:8px 12px;font-size:15px;cursor:pointer}',
    '.rl-chip small{color:var(--muted);font-size:13px}',
    '.rl-chip.sel{border-color:#F0B429;background:#FFF8E6}',
    '.rl-chip.used{opacity:.45}',
    '.rl-slot{border:2px dashed #C9B9AE;border-radius:10px;background:#fff;padding:8px 12px;text-align:left;font-size:15px;cursor:pointer}',
    '.rl-slot b{display:block;font:600 13px Outfit,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:var(--red)}',
    '.rl-slot.filled{border-style:solid;border-color:#4F6B69}',
    '.rl-ev{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);font-size:16px;opacity:0;transition:opacity .5s}',
    '.rl-ev.show{opacity:1}',
    '.rl-ev .t{font:600 13px Outfit,sans-serif;color:var(--muted);min-width:64px;padding-top:2px;margin-right:4px;flex:none}',
    '.rl-ev .m{font-weight:700;min-width:18px;margin-right:6px;flex:none}',
    '@media (max-width:700px){.ds-wrap,.rs-grid,.rl-cols,.pt-grid{grid-template-columns:1fr}.rs-side{position:static}.tl-ticks{margin:0 0 10px}.tl-ctrl{flex-wrap:wrap}.tl-date{min-width:0}.pg-body{padding:14px}.di-paper{padding:18px 16px}}'
  ].join('\n');

  function css() { if (!document.getElementById('pg-css')) { var s = document.createElement('style'); s.id = 'pg-css'; s.textContent = CSS; document.head.appendChild(s); } }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function btn(text, cls) { var b = el('button', { type: 'button', class: cls || 'btn-paisa' }, text); return b; }

  /* A question block with retry-until-right choices. cb(firstTry) when right. */
  function choiceBlock(host, opts, cb, nextLabel) {
    var ch = el('div', { class: 'choices' }), fb = el('div', { class: 'feedback' }), tried = false, done = false;
    opts.forEach(function (o) {
      var b = el('button', { type: 'button', class: 'choice' }, o.text);
      b.onclick = function () {
        if (done) return;
        b.classList.add(o.good ? 'right' : 'wrong');
        fb.className = 'feedback show ' + (o.good ? 'good' : 'bad');
        fb.innerHTML = (o.good ? '' : '<b>Try again.</b> ') + o.fb;
        var first = !tried; tried = true;
        if (o.good) {
          done = true;
          if (nextLabel) { var n = btn(nextLabel); n.style.marginTop = '12px'; fb.appendChild(el('br')); fb.appendChild(n); n.onclick = function () { cb(first, o); }; }
          else cb(first, o);
        }
      };
      ch.appendChild(b);
    });
    host.appendChild(ch); host.appendChild(fb);
  }

  /* =========================================================
     1. TIMELINE (Module 1)
     ========================================================= */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function timeline(c, d) {
    css();
    var START = 2011, end = (d.endYear - START) * 12 + d.endMonth; // months since Jan 2011
    var svg =
      '<svg viewBox="0 0 640 292" role="img" aria-label="A clinic and a house of worship, with the policies and laws that covered them over time">' +
      '<rect x="0" y="214" width="640" height="78" fill="#D9D3C7"/>' +
      // big policy dome
      '<g id="tl-dome" class="tl-shield"><path d="M60,214 A260,190 0 0 1 580,214" fill="rgba(79,107,105,.16)" stroke="#4F6B69" stroke-width="3" stroke-dasharray="8 6"/>' +
      '<rect x="210" y="14" width="220" height="26" rx="13" fill="#4F6B69"/><text id="tl-domet" x="320" y="32" text-anchor="middle" fill="#fff" style="font:600 13px Outfit,Arial">Sensitive locations policy</text></g>' +
      // clinic
      '<g transform="translate(150,104)"><rect x="0" y="40" width="170" height="70" fill="#FBF7F3" stroke="#8A807A" stroke-width="3"/><path d="M-10,42 L85,0 L180,42" fill="#B9312F"/>' +
      '<rect x="72" y="70" width="26" height="40" fill="#C9B9AE"/><rect x="18" y="58" width="34" height="24" fill="#9FB3C8"/><rect x="118" y="58" width="34" height="24" fill="#9FB3C8"/>' +
      '<rect x="77" y="12" width="16" height="16" fill="#fff"/><rect x="83" y="14" width="4" height="12" fill="#B9312F"/><rect x="79" y="18" width="12" height="4" fill="#B9312F"/>' +
      '<text x="85" y="132" text-anchor="middle" class="cg-room">Health clinic</text></g>' +
      // house of worship
      '<g transform="translate(400,96)"><rect x="10" y="50" width="100" height="68" fill="#FBF7F3" stroke="#8A807A" stroke-width="3"/><path d="M0,52 L60,14 L120,52" fill="#7B6A9A"/>' +
      '<rect x="52" y="-10" width="16" height="34" fill="#7B6A9A"/><rect x="48" y="80" width="24" height="38" rx="12" fill="#C9B9AE"/>' +
      '<text x="60" y="140" text-anchor="middle" class="cg-room">Place of worship</text>' +
      '<g id="tl-court" class="tl-shield" opacity="0"><path d="M60,-36 l26,10 v18 c0,18 -12,28 -26,34 c-14,-6 -26,-16 -26,-34 v-18z" fill="#7B6A9A" stroke="#fff" stroke-width="2"/><text x="60" y="-6" text-anchor="middle" fill="#fff" style="font:700 9px Arial">COURT</text><text x="60" y="5" text-anchor="middle" fill="#fff" style="font:700 9px Arial">ORDER</text></g></g>' +
      // foundation laws
      '<g style="font:600 12px Outfit,Arial">' +
      '<rect x="40" y="248" width="180" height="20" rx="4" fill="#373636"/><text x="130" y="262" text-anchor="middle" fill="#fff">Fourth Amendment</text>' +
      '<rect x="230" y="248" width="180" height="20" rx="4" fill="#373636"/><text x="320" y="262" text-anchor="middle" fill="#fff">HIPAA (1996)</text>' +
      '<rect x="420" y="248" width="180" height="20" rx="4" fill="#373636"/><text x="510" y="262" text-anchor="middle" fill="#fff">EMTALA (1986, hospitals)</text>' +
      '<text x="320" y="285" text-anchor="middle" fill="#6E6A68" style="font:600 11px Outfit,Arial;letter-spacing:1px">LAWS: NOT CHANGED BY A POLICY MEMO</text></g></svg>';
    var w = el('div', { class: 'pg-panel tl' }, svg + '<div class="pg-body"><div class="tl-ctrl"><span class="tl-date">Oct 2011</span><input type="range" min="9" max="' + end + '" value="9" aria-label="Move through time"><button type="button" class="btn-paisa ghost" style="padding:6px 14px">&#9654; Play</button></div>' +
      '<div class="tl-ticks"><span>2011</span><span>Today</span></div><div class="tl-card"></div><div class="tl-q"></div></div>');
    c.appendChild(w);
    var r = w.querySelector('input'), date = w.querySelector('.tl-date'), card = w.querySelector('.tl-card'), qh = w.querySelector('.tl-q'),
      dome = w.querySelector('#tl-dome'), domet = w.querySelector('#tl-domet'), court = w.querySelector('#tl-court'), play = w.querySelector('.tl-ctrl button'), timer = null, asked = false;
    function upd() {
      var m = +r.value, y = START + Math.floor(m / 12);
      date.textContent = MON[m % 12] + ' ' + y;
      var ev = null; d.events.forEach(function (e) { if (m >= e.at) ev = e; });
      card.innerHTML = ev ? '<b>' + ev.label + '</b>' + ev.text : '';
      dome.style.opacity = m < d.rescindAt ? 1 : 0;
      domet.textContent = m >= d.protectedAt ? 'DHS protected areas policy' : 'ICE sensitive locations policy';
      court.setAttribute('opacity', m >= d.courtAt ? 1 : 0);
      if (m >= end && !asked) { asked = true; ask(); }
    }
    function ask() {
      qh.innerHTML = '<p class="pg-q" style="margin-top:16px">' + d.question + '</p>';
      choiceBlock(qh, d.options, function () {});
    }
    r.addEventListener('input', upd);
    play.onclick = function () {
      if (timer) { clearInterval(timer); timer = null; play.innerHTML = '&#9654; Play'; return; }
      if (+r.value >= end) r.value = 9;
      play.innerHTML = '&#10074;&#10074; Pause';
      timer = setInterval(function () { r.value = +r.value + 1; upd(); if (+r.value >= end) { clearInterval(timer); timer = null; play.innerHTML = '&#9654; Play'; } }, 70);
    };
    upd();
  }

  /* =========================================================
     2. DOCUMENT INSPECTOR (Module 2)
     ========================================================= */
  function docinspect(c, d) {
    css();
    var w = el('div', { class: 'pg-panel' }, '<div class="di-desk"></div><div class="pg-body"></div>');
    c.appendChild(w);
    var desk = w.querySelector('.di-desk'), body = w.querySelector('.pg-body'), i = -1, score = 0, paper = null;
    function next() {
      i++;
      if (paper) { var old = paper; old.classList.remove('in'); old.classList.add('out'); setTimeout(function () { old.remove(); }, 700); }
      if (i >= d.docs.length) return finish();
      var doc = d.docs[i];
      paper = el('div', { class: 'di-paper' },
        '<div class="di-wm">TRAINING SAMPLE</div><div class="di-lbl">TRAINING SAMPLE</div>' +
        '<div class="di-hdr"><span class="di-hot" data-k="hdr">' + doc.hdr + '</span></div>' +
        (doc.form ? '<p class="di-form">' + doc.form + '</p>' : '') +
        '<div class="di-ttl"><span class="di-hot" data-k="ttl">' + doc.title + '</span></div>' +
        '<p style="margin:0 0 8px">' + doc.body + '</p>' +
        '<div class="di-sig"><span class="di-hot" data-k="sig">' + doc.sig + '</span></div>');
      paper.style.position = 'relative';
      desk.appendChild(paper);
      setTimeout(function () { paper.classList.add('in'); }, 40);
      body.innerHTML = '<div class="pg-top"><span>Document ' + (i + 1) + ' of ' + d.docs.length + '</span><span>Score: ' + score + '</span></div>' +
        '<p class="pg-q">Step 1: Tap the part of the document that tells you <u>who signed it</u>.</p><div class="feedback"></div>';
      var fb = body.querySelector('.feedback'), first = true;
      paper.querySelectorAll('.di-hot').forEach(function (h) {
        h.onclick = function () {
          if (paper.querySelector('.di-hot.found')) return;
          if (h.dataset.k === 'sig') {
            h.classList.add('found'); fb.className = 'feedback show good';
            fb.innerHTML = 'Found it: <b>' + doc.sig + '</b>.';
            classify(doc, first);
          } else {
            first = false; h.classList.add('miss');
            fb.className = 'feedback show bad';
            fb.innerHTML = h.dataset.k === 'hdr' ? 'The heading shows which office the document comes from, which is a good clue. But the deciding question is <b>who signed it</b>. Look at the signature line.' : 'Titles can be misleading: an immigration form can be called a &ldquo;warrant.&rdquo; Look at the signature line.';
          }
        };
      });
    }
    function classify(doc, firstFind) {
      var q = el('div', null, '<p class="pg-q" style="margin-top:14px">Step 2: Is this a judicial warrant or court order, signed by a federal judge?</p>');
      body.appendChild(q);
      var row = el('div', { class: 'pg-btnrow' }), out = el('div', { class: 'feedback' });
      [[true, 'Yes: signed by a judge of a U.S. court'], [false, 'No: not signed by a judge of a U.S. court']].forEach(function (o) {
        var b = btn(o[1], 'choice'); b.style.flex = '1 1 240px';
        b.onclick = function () {
          if (row.dataset.done) return; row.dataset.done = 1;
          var ok = o[0] === doc.judicial; if (ok && firstFind) score++;
          b.classList.add(ok ? 'right' : 'wrong');
          out.className = 'feedback show ' + (ok ? 'good' : 'bad');
          out.innerHTML = '<b>' + (ok ? 'Correct.' : 'Not quite.') + '</b> ' + doc.why;
          var n = btn(i < d.docs.length - 1 ? 'Next document &rarr;' : 'See results &rarr;'); n.style.marginTop = '12px';
          n.onclick = next; out.appendChild(el('br')); out.appendChild(n);
          body.querySelector('.pg-top span:last-child').textContent = 'Score: ' + score;
        };
        row.appendChild(b);
      });
      q.appendChild(row); q.appendChild(out);
    }
    function finish() {
      body.innerHTML = '<div class="pg-top"><span>Inspection complete</span></div><p><span class="pg-big">' + score + ' / ' + d.docs.length + '</span> documents handled perfectly (signature found on the first tap and classified correctly).</p><p>' + (d.done || '') + '</p>';
      var again = btn('Inspect again', 'btn-paisa ghost'); again.onclick = function () { i = -1; score = 0; desk.innerHTML = ''; paper = null; next(); }; body.appendChild(again);
      desk.innerHTML = '<p style="color:#fff;text-align:center;margin:120px 0;font:600 18px Outfit,sans-serif">The desk is clear.</p>';
    }
    body.innerHTML = '<div class="pg-top"><span>Front desk inbox</span></div><p>Six documents will be handed across the counter. For each one, find who signed it, then decide what it is.</p>';
    desk.innerHTML = '<p style="color:#fff;text-align:center;margin:120px 0;font:600 18px Outfit,sans-serif">Your front desk</p>';
    var s = btn('Start &rarr;'); s.onclick = function () { desk.innerHTML = ''; next(); }; body.appendChild(s);
  }

  /* =========================================================
     3. PHI TAP (Module 3)
     ========================================================= */
  function phitap(c, d) {
    css();
    var w = el('div', { class: 'pg-panel' }, '<div class="pg-body"><p style="margin-top:0">' + d.setup + '</p><div class="pt-screen"><div class="pt-grid"><div class="pt-win chart"><h4>PATIENT CHART &middot; TRAINING SAMPLE</h4></div><div class="pt-win info"><h4>CLINIC INFORMATION</h4></div></div></div>' +
      '<div class="pg-btnrow"><button type="button" class="btn-paisa">Check my answers</button><button type="button" class="btn-paisa ghost">Reset</button></div><div class="pt-res"></div></div>');
    c.appendChild(w);
    var chart = w.querySelector('.chart'), info = w.querySelector('.info'), res = w.querySelector('.pt-res'), btns = [];
    d.fields.forEach(function (f) {
      var b = el('button', { type: 'button', class: 'pt-f' }, '<span>' + f.label + '</span><span>' + f.value + '</span>');
      b.onclick = function () { b.classList.toggle('on'); b.classList.remove('ok', 'bad'); };
      (f.panel === 'chart' ? chart : info).appendChild(b); btns.push(b);
    });
    var bb = w.querySelectorAll('.pg-btnrow button');
    bb[0].onclick = function () {
      var right = 0, notes = [];
      d.fields.forEach(function (f, i) {
        var on = btns[i].classList.contains('on'), ok = on === f.phi;
        btns[i].classList.remove('ok', 'bad'); btns[i].classList.add(ok ? 'ok' : 'bad');
        if (ok) right++; else notes.push('<li><b>' + f.label + ':</b> ' + f.why + '</li>');
      });
      res.innerHTML = '<p style="margin:14px 0 4px"><span class="pg-big">' + right + ' / ' + d.fields.length + '</span> marked correctly.</p>' +
        (notes.length ? '<p style="margin:4px 0">Look again at the fields outlined in yellow:</p><ul class="pt-why">' + notes.join('') + '</ul>' : '<p>' + d.done + '</p>');
    };
    bb[1].onclick = function () { btns.forEach(function (b) { b.classList.remove('on', 'ok', 'bad'); }); res.innerHTML = ''; };
  }

  /* =========================================================
     5. FRONT DESK SHIFT (Module 5)
     ========================================================= */
  var ICON = { phone: '&#9742;', fax: '&#128224;', email: '&#9993;', voicemail: '&#128264;' };
  function deskshift(c, d) {
    css();
    var w = el('div', { class: 'pg-panel' },
      '<div class="pg-body"><div class="pg-top"><span>Valle Verde front desk</span><span class="ds-clock">' + d.start + '</span></div>' +
      '<div class="ds-wrap"><div class="ds-phone"><span class="ic">&#9742;</span><div class="ds-pt" style="margin-top:8px;font-weight:600">Phone</div><small class="ds-ps">Quiet for now</small></div>' +
      '<div class="ds-inbox"><h4>INBOX &middot; FAX, EMAIL, VOICEMAIL</h4><div class="ds-list"><div class="ds-item" style="color:#999">Nothing yet.</div></div></div></div>' +
      '<div class="ds-stage" style="margin-top:14px"></div>' +
      '<h4 style="margin:18px 0 4px">Request log</h4><div style="overflow-x:auto"><table class="ds-log"><thead><tr><th>Time</th><th>From</th><th>Request</th><th>Sent to</th></tr></thead><tbody><tr class="empty"><td colspan="4" style="color:#999">No entries yet.</td></tr></tbody></table></div></div>');
    c.appendChild(w);
    var phone = w.querySelector('.ds-phone'), ps = w.querySelector('.ds-ps'), pt = w.querySelector('.ds-pt'), list = w.querySelector('.ds-list'),
      stage = w.querySelector('.ds-stage'), clock = w.querySelector('.ds-clock'), tbody = w.querySelector('tbody'), i = -1, score = 0, curItem = null;
    function next() {
      i++;
      phone.classList.remove('ring'); ps.textContent = 'Quiet for now'; pt.textContent = 'Phone';
      if (curItem) { curItem.classList.remove('active'); curItem.classList.add('done'); curItem = null; }
      if (i >= d.events.length) return finish();
      var ev = d.events[i];
      clock.textContent = ev.time;
      stage.innerHTML = '';
      if (ev.channel === 'phone') {
        phone.classList.add('ring'); pt.textContent = 'Incoming call'; ps.textContent = ev.from;
      } else {
        if (list.querySelector('[style]')) list.innerHTML = '';
        curItem = el('div', { class: 'ds-item active' }, '<span class="dot"></span><span class="k">' + ICON[ev.channel] + ' ' + ev.channel + '</span><span>' + ev.subject + '</span>');
        list.insertBefore(curItem, list.firstChild);
      }
      var h = '<div class="pg-top" style="margin-top:4px"><span>Request ' + (i + 1) + ' of ' + d.events.length + '</span><span>' + ICON[ev.channel] + ' ' + ev.channel + '</span></div>';
      if (ev.say) h += '<div class="pg-say"><b>' + ev.from + '</b>' + ev.say + '</div>';
      if (ev.doc) h += '<div style="background:#fff;border:1px solid #ddd;border-radius:6px;padding:10px 14px;font-family:Georgia,serif;font-size:15px;margin:8px 0 12px">' + ev.doc + '</div>';
      h += '<p class="pg-q">' + ev.question + '</p>';
      stage.innerHTML = h;
      choiceBlock(stage, ev.options, function (first, o) {
        if (first) score++;
        phone.classList.remove('ring');
        if (ev.log) {
          var em = tbody.querySelector('.empty'); if (em) em.remove();
          var tr = el('tr', { class: 'new' }, '<td>' + ev.time + '</td><td>' + ev.log[0] + '</td><td>' + ev.log[1] + '</td><td>' + ev.log[2] + '</td>');
          tbody.appendChild(tr);
        }
        next();
      }, i < d.events.length - 1 ? 'Next &rarr;' : 'End of shift &rarr;');
    }
    function finish() {
      clock.textContent = d.end;
      stage.innerHTML = '<div class="feedback show good"><p style="margin:0 0 6px"><span class="pg-big">' + score + ' / ' + d.events.length + '</span> handled correctly on the first try.</p>' + (d.done || '') + '</div>';
      var a = btn('Work the shift again', 'btn-paisa ghost'); a.style.marginTop = '10px';
      a.onclick = function () { i = -1; score = 0; list.innerHTML = '<div class="ds-item" style="color:#999">Nothing yet.</div>'; tbody.innerHTML = '<tr class="empty"><td colspan="4" style="color:#999">No entries yet.</td></tr>'; next(); };
      stage.appendChild(a);
    }
    stage.innerHTML = '<p style="margin:0 0 10px">It&rsquo;s Tuesday morning and you are covering the front desk. Requests will come in by phone, fax, email, and voicemail. Handle each one; the request log fills in as you go.</p>';
    var s = btn('Start the shift &rarr;'); s.onclick = next; stage.appendChild(s);
  }

  /* =========================================================
     6. ROSTER BUILDER (Module 6)
     ========================================================= */
  function roster(c, d) {
    css();
    var F = [
      ['clinic', 'Clinic name'],
      ['p_name', 'Name'], ['p_role', 'Job title'], ['p_reach', 'How to reach'],
      ['b1_name', 'Name'], ['b1_role', 'Job title'], ['b1_reach', 'How to reach'],
      ['b2_name', 'Name'], ['b2_role', 'Job title'], ['b2_reach', 'How to reach'],
      ['c_name', 'Legal counsel'], ['c_reach', 'Counsel phone'],
      ['l_name', 'Leadership to notify']
    ];
    function inp(k, label) { return '<label for="rs-' + k + '">' + label + '</label><input id="rs-' + k + '" data-k="' + k + '" autocomplete="off">'; }
    function person(prefix, legend) { return '<fieldset><legend>' + legend + '</legend>' + inp(prefix + '_name', 'Name') + '<div class="rs-row"><div>' + inp(prefix + '_role', 'Job title') + '</div><div>' + inp(prefix + '_reach', 'How to reach') + '</div></div></fieldset>'; }
    var w = el('div', { class: 'pg-panel' }, '<div class="pg-body">' + (d.setup ? '<p style="margin-top:0">' + d.setup + '</p>' : '') + '<div class="rs-grid"><div class="rs-form">' +
      inp('clinic', 'Clinic name') + '<div style="height:10px"></div>' +
      person('p', 'Point of contact') + person('b1', 'Backup 1') + person('b2', 'Backup 2') +
      '<fieldset><legend>Legal counsel &amp; leadership</legend>' + inp('c_name', 'Legal counsel (name or firm)') + inp('c_reach', 'Counsel phone') + inp('l_name', 'Leadership to notify') + '</fieldset>' +
      '<fieldset><legend>Alert method</legend><label for="rs-alert">How staff alert the point of contact</label><select id="rs-alert" data-k="alert"><option value="text">Group text</option><option value="call">Phone call</option><option value="code">Intercom code phrase</option></select>' +
      '<div class="rs-codew">' + inp('code', 'Code phrase (calm and ordinary-sounding)') + '</div></fieldset>' +
      '<div class="pg-btnrow"><button type="button" class="btn-paisa ghost rs-sample">Fill with Valle Verde sample</button><button type="button" class="btn-paisa ghost rs-clear">Clear</button></div>' +
      '</div><div class="rs-side"><div class="rs-card"></div><div class="pg-btnrow"><button type="button" class="btn-paisa rs-test">Test it: point of contact is out</button><button type="button" class="btn-paisa ghost rs-print">Print card</button></div><div class="rs-alert"></div>' +
      '<p class="note" style="font-size:14px;color:var(--muted);margin-top:10px">This card is saved only in this browser. Nothing you type is sent to PAISA.</p></div></div></div>');
    c.appendChild(w);
    var card = w.querySelector('.rs-card'), alertBox = w.querySelector('.rs-alert'), testOn = false, v = {};
    try { v = JSON.parse(store('paisaRoster') || '{}') || {}; } catch (e) { v = {}; }
    if (!v.alert) v.alert = 'text';
    if (!v.code) v.code = 'Dr. Paisa to the front desk, please';
    w.querySelectorAll('[data-k]').forEach(function (f) {
      f.value = v[f.dataset.k] || '';
      f.addEventListener('input', function () { v[f.dataset.k] = f.value; store('paisaRoster', JSON.stringify(v)); draw(); });
      f.addEventListener('change', function () { v[f.dataset.k] = f.value; store('paisaRoster', JSON.stringify(v)); draw(); });
    });
    function g(k, ph) { return v[k] ? esc(v[k]) : '<span style="color:#bbb">' + ph + '</span>'; }
    function methodText() { return v.alert === 'code' ? 'Intercom: &ldquo;' + g('code', 'code phrase') + '&rdquo;' : v.alert === 'call' ? 'Phone call' : 'Group text'; }
    function draw() {
      w.querySelector('.rs-codew').style.display = v.alert === 'code' ? 'block' : 'none';
      var rows = [['p', 'Point of contact'], ['b1', 'Backup 1'], ['b2', 'Backup 2']].map(function (r, k) {
        var cls = testOn && k === 0 ? 'out' : testOn && k === 1 ? 'up' : '';
        return '<tr class="' + cls + '"><td>' + r[1] + '</td><td>' + g(r[0] + '_name', 'Name') + '<br><small>' + g(r[0] + '_role', 'Job title') + ' &middot; ' + g(r[0] + '_reach', 'how to reach') + '</small></td></tr>';
      }).join('');
      card.innerHTML = '<h4>PAISA ROLE CARD</h4><div class="sub">' + g('clinic', 'Your clinic') + ' &middot; Staff only &middot; Updated ' + new Date().toLocaleDateString() + '</div>' +
        '<table>' + rows + '<tr><td>Alert method</td><td>' + methodText() + '</td></tr><tr><td>Legal counsel</td><td>' + g('c_name', 'Counsel') + '<br><small>' + g('c_reach', 'phone') + '</small></td></tr><tr><td>Notify</td><td>' + g('l_name', 'Leadership') + '</td></tr></table>' +
        '<div class="script">All staff: &ldquo;I&rsquo;m not authorized to answer questions or review documents. Let me get our designated contact.&rdquo;</div>' +
        '<div style="font-size:12px;color:#777">Do not block, lie, hide patients, or destroy records. PAISA does not provide legal advice.</div>';
      if (testOn) {
        var who = v.b1_name ? esc(v.b1_name) : 'Backup 1';
        alertBox.style.display = 'block';
        alertBox.innerHTML = v.alert === 'code' ? '<b>Intercom</b><br>&ldquo;' + g('code', 'code phrase') + '&rdquo; &rarr; ' + who + ' comes to the front desk.'
          : v.alert === 'call' ? '<b>Call ' + who + '</b>' + (v.b1_reach ? ' at ' + esc(v.b1_reach) : '') + ': &ldquo;Officers are at the front desk. Please come now.&rdquo;'
            : '<b>Group text to ' + who + '</b><br>&ldquo;Officers at the front desk. ' + who + ', please come to the lobby.&rdquo;';
      } else alertBox.style.display = 'none';
    }
    w.querySelector('.rs-sample').onclick = function () {
      Object.assign(v, d.sample); store('paisaRoster', JSON.stringify(v));
      w.querySelectorAll('[data-k]').forEach(function (f) { f.value = v[f.dataset.k] || ''; }); draw();
    };
    w.querySelector('.rs-clear').onclick = function () {
      v = { alert: 'text', code: 'Dr. Paisa to the front desk, please' }; store('paisaRoster', JSON.stringify(v));
      w.querySelectorAll('[data-k]').forEach(function (f) { f.value = v[f.dataset.k] || ''; }); draw();
    };
    var tb = w.querySelector('.rs-test');
    tb.onclick = function () { testOn = !testOn; tb.textContent = testOn ? 'Point of contact is back' : 'Test it: point of contact is out'; draw(); };
    w.querySelector('.rs-print').onclick = function () {
      var win = window.open('', '_blank'); if (!win) return;
      var styles = CSS.split('\n').filter(function (l) { return l.indexOf('.rs-card') === 0; }).join('\n');
      win.document.write('<!DOCTYPE html><html><head><title>PAISA role card</title><link href="https://fonts.googleapis.com/css2?family=Anton&family=Outfit:wght@400;600&display=swap" rel="stylesheet"><style>body{font-family:Outfit,Arial,sans-serif;margin:30px}' + styles + '.rs-card{position:static;max-width:520px}</style></head><body><div class="rs-card">' + card.innerHTML + '</div><script>setTimeout(function(){print()},600)<\/script></body></html>');
      win.document.close();
    };
    draw();
  }

  /* =========================================================
     7. TENSION METER (Module 7)
     ========================================================= */
  function tension(c, d) {
    css();
    var P = window.PAISA_CLINIC;
    function fig(id, x, y, body, skin, label, extra) {
      return '<g id="' + id + '" class="tn-fade" style="transform:translate(' + x + 'px,' + y + 'px)">' +
        '<ellipse cx="0" cy="26" rx="20" ry="6" fill="rgba(0,0,0,.12)"/><rect x="-15" y="-6" width="30" height="32" rx="11" fill="' + body + '"/><circle cx="0" cy="-20" r="13" fill="' + skin + '"/>' +
        (extra || '') + (label ? '<text x="0" y="-40" text-anchor="middle" class="cg-tag" fill="#5b5450">' + label + '</text>' : '') + '</g>';
    }
    function off(id, x, y) {
      return '<g id="' + id + '" class="tn-fade" style="transform:translate(' + x + 'px,' + y + 'px)">' +
        '<ellipse cx="0" cy="26" rx="20" ry="6" fill="rgba(0,0,0,.15)"/><rect x="-15" y="-6" width="30" height="32" rx="9" fill="#1F2A3D"/><rect x="-15" y="5" width="30" height="7" fill="#E9D46A"/>' +
        '<circle cx="0" cy="-20" r="13" fill="#C99A78"/><path d="M-13,-25 h26 v-5 a13,8 0 0 0 -26,0z" fill="#1F2A3D"/></g>';
    }
    var svg = '<svg viewBox="0 0 640 300" role="img" aria-label="The clinic lobby with officers, patients, and staff">' +
      '<rect x="0" y="0" width="640" height="190" fill="#EFE6DD"/><rect x="0" y="190" width="640" height="110" fill="#D8CBBE"/>' +
      '<rect x="20" y="60" width="70" height="130" fill="#C9B9AE"/><rect x="26" y="66" width="58" height="60" fill="#B7D0DE"/><text x="55" y="52" text-anchor="middle" class="cg-room">Entrance</text>' +
      '<rect x="560" y="70" width="60" height="120" fill="#C9B9AE"/><rect x="566" y="54" width="48" height="13" rx="2" fill="#B9312F"/><text x="590" y="64" text-anchor="middle" fill="#fff" style="font:700 8px Arial">PRIVATE</text>' +
      '<rect x="420" y="150" width="130" height="58" rx="5" fill="#9C7E68"/><text x="485" y="184" text-anchor="middle" fill="#fff" style="font:600 12px Outfit">FRONT DESK</text>' +
      [150, 200, 250, 300].map(function (x) { return '<rect x="' + (x - 20) + '" y="226" width="40" height="34" rx="6" fill="#B9A595"/>'; }).join('') +
      fig('tn-recep', 485, 130, '#4F6B69', '#A9714B', 'YOU') +
      fig('tn-mom', 150, 222, '#8E6BA8', '#7A4E31') + fig('tn-kid', 192, 232, '#E3A64A', '#7A4E31', '', '<g id="tn-cry" opacity="0"><path d="M10,-40 h46 a6,6 0 0 1 6,6 v16 a6,6 0 0 1 -6,6 h-30 l-10,8 v-8 h-6 a6,6 0 0 1 -6,-6 v-16 a6,6 0 0 1 6,-6z" fill="#fff" stroke="#999"/><text x="33" y="-24" text-anchor="middle" style="font:700 11px Arial" fill="#B9312F">WAAH</text></g>') +
      fig('tn-p2', 250, 222, '#5C8A5A', '#D4A27F') + fig('tn-p3', 300, 222, '#C1803F', '#8D5A3B') +
      fig('tn-poc', 600, 140, '#B9312F', '#9A6A47', 'MS. ORTIZ') +
      off('tn-o1', 110, 140) + off('tn-o2', 70, 150) +
      '<g id="tn-bang" opacity="0" class="tn-fade"><circle cx="0" cy="0" r="13" fill="#B9312F"/><text x="0" y="5" text-anchor="middle" fill="#fff" style="font:700 16px Arial">!</text></g></svg>';
    var w = el('div', { class: 'pg-panel tn' }, '<div class="tn-meter"><span class="lbl">Tension</span><div class="bar"><div class="pin"></div></div><span class="lbl tn-val" style="min-width:40px;text-align:right">0</span></div>' + svg + '<div class="pg-body"></div>');
    c.appendChild(w);
    var body = w.querySelector('.pg-body'), pin = w.querySelector('.pin'), val = w.querySelector('.tn-val'), $ = function (id) { return w.querySelector('#' + id); };
    var t = d.start, i = -1, best = 0;
    function mv(id, x, y) { $(id).style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
    function show() {
      pin.style.left = 'calc(' + t + '% - 3px)'; val.textContent = t;
      $('tn-cry').setAttribute('opacity', t >= 60 ? 1 : 0);
      $('tn-bang').setAttribute('opacity', t >= 70 ? 1 : 0);
      var oc = t >= 70; mv('tn-bang', oc ? 340 : 200, 92);
      // officers lean in when tense
      var st = d.steps[Math.max(i, 0)] || {};
      var ox = st.officersAt || 110;
      mv('tn-o1', ox + (oc ? 20 : 0), 140); mv('tn-o2', ox - 40 + (oc ? 20 : 0), 150);
      // patients react
      mv('tn-p3', t >= 75 ? 55 : 300, t >= 75 ? 150 : 222); $('tn-p3').style.opacity = t >= 75 ? 0.25 : 1;
      mv('tn-mom', t >= 65 ? 120 : 150, t >= 65 ? 200 : 222);
    }
    function state() { return t >= 75 ? 'A patient leaves without being seen. The officers are getting louder.' : t >= 60 ? 'A child is crying. A parent is gathering bags to leave.' : t >= 35 ? 'The room is tense, but people are staying put.' : 'The room has settled. Patients are waiting quietly.'; }
    function next() {
      i++;
      if (i >= d.steps.length) return finish();
      var st = d.steps[i];
      $('tn-poc').style.opacity = st.poc ? 1 : 0; if (st.poc) mv('tn-poc', st.poc[0], st.poc[1]);
      show();
      body.innerHTML = '<div class="pg-top"><span>Moment ' + (i + 1) + ' of ' + d.steps.length + '</span><span>' + (st.clock || '') + '</span></div><p class="tn-state">' + state() + '</p>' +
        (st.narration ? '<p style="margin:0 0 6px">' + st.narration + '</p>' : '') + (st.say ? '<div class="pg-say"><b>' + st.say[0] + '</b>' + st.say[1] + '</div>' : '') + '<p class="pg-q">' + st.question + '</p>';
      var ch = el('div', { class: 'choices' }), fb = el('div', { class: 'feedback' }), done = false;
      st.options.forEach(function (o) {
        var b = el('button', { type: 'button', class: 'choice' }, o.text); b._o = o;
        b.onclick = function () {
          if (done) return; done = true;
          t = Math.max(0, Math.min(100, t + o.delta)); if (o.good) best++;
          ch.querySelectorAll('.choice').forEach(function (x) { if (x._o.good) x.classList.add('right'); });
          if (!o.good) b.classList.add('wrong');
          fb.className = 'feedback show ' + (o.good ? 'good' : 'bad');
          fb.innerHTML = '<b>' + (o.good ? 'Good call.' : 'Not the best choice.') + '</b> ' + o.fb + ' <span style="color:var(--muted)">(Tension ' + (o.delta > 0 ? '+' : '') + o.delta + ')</span>';
          show(); body.querySelector('.tn-state').textContent = state();
          var n = btn(i < d.steps.length - 1 ? 'Next moment &rarr;' : 'See results &rarr;'); n.style.marginTop = '12px'; n.onclick = next;
          fb.appendChild(el('br')); fb.appendChild(n);
        };
        ch.appendChild(b);
      });
      body.appendChild(ch); body.appendChild(fb);
    }
    function finish() {
      body.innerHTML = '<div class="pg-top"><span>Encounter over</span></div><p><span class="pg-big">' + best + ' / ' + d.steps.length + '</span> best choices &middot; final tension <b>' + t + '</b>.</p><p>' + d.done + '</p>';
      var a = btn('Try again', 'btn-paisa ghost'); a.onclick = function () { t = d.start; i = -1; best = 0; next(); }; body.appendChild(a);
    }
    body.innerHTML = '<p style="margin:0 0 10px">' + d.setup + '</p>';
    var s = btn('Start &rarr;'); s.onclick = next; body.appendChild(s);
    $('tn-poc').style.opacity = 0; show();
  }

  /* =========================================================
     8. ROLE DRILL (Module 8)
     ========================================================= */
  function roles(c, d) {
    css();
    var P = window.PAISA_CLINIC;
    var w = el('div', { class: 'pg-panel rl' }, '<div class="rl-map">' + P.scene() + '</div><div class="pg-body"></div>');
    c.appendChild(w);
    var svg = w.querySelector('svg'), body = w.querySelector('.pg-body'), $ = function (id) { return svg.querySelector('#' + id); };
    ['p-poc', 'p-nurse', 'p-recep'].forEach(function (id) { var e = $(id); if (e) e.remove(); });
    var colors = ['#4F6B69', '#6E8FB8', '#B9312F', '#3E7D5A', '#9A6B3F'];
    d.staff.forEach(function (s, k) {
      svg.insertAdjacentHTML('beforeend', P.person('st-' + s.id, s.home[0], s.home[1], colors[k % colors.length], s.skin,
        '<text x="0" y="-22" text-anchor="middle" class="cg-tag" fill="#373636">' + s.short.toUpperCase() + '</text>', 'cg-mv'));
    });
    var assign = {}, sel = null;
    function staffById(id) { for (var k = 0; k < d.staff.length; k++) if (d.staff[k].id === id) return d.staff[k]; }
    function placeTokens() {
      d.staff.forEach(function (s) {
        var role = null; for (var r in assign) if (assign[r] === s.id) role = r;
        var pos = role ? d.roles.filter(function (x) { return x.id === role; })[0].pos : s.home;
        $('st-' + s.id).style.transform = 'translate(' + pos[0] + 'px,' + pos[1] + 'px)';
      });
    }
    function setup() {
      body.innerHTML = '<div class="rl-card">' + d.card + '</div><p style="margin:0 0 10px">' + d.instructions + '</p><div class="rl-cols"><div><div class="pg-top"><span>Staff on shift</span></div><div class="rl-staff"></div></div><div><div class="pg-top"><span>Roles</span></div><div class="rl-slots"></div></div></div>' +
        '<div class="pg-btnrow"><button type="button" class="btn-paisa rl-run" disabled>Run the drill &rarr;</button><button type="button" class="btn-paisa ghost rl-clear">Clear roles</button></div>';
      var staffBox = body.querySelector('.rl-staff'), slots = body.querySelector('.rl-slots'), run = body.querySelector('.rl-run');
      function draw() {
        staffBox.innerHTML = ''; slots.innerHTML = '';
        d.staff.forEach(function (s) {
          var used = false; for (var r in assign) if (assign[r] === s.id) used = true;
          var b = el('button', { type: 'button', class: 'rl-chip' + (sel === s.id ? ' sel' : '') + (used ? ' used' : '') }, '<span><b>' + s.name + '</b></span><small>' + s.job + '</small>');
          b.onclick = function () { sel = sel === s.id ? null : s.id; draw(); };
          staffBox.appendChild(b);
        });
        d.roles.forEach(function (r) {
          var who = assign[r.id] ? staffById(assign[r.id]) : null;
          var b = el('button', { type: 'button', class: 'rl-slot' + (who ? ' filled' : '') }, '<b>' + r.name + '</b>' + (who ? who.name + ' <small style="color:var(--muted)">(' + who.job + ')</small>' : '<span style="color:#aaa">' + (sel ? 'Tap to assign' : 'Select a person first') + '</span>') + '<div style="font-size:13px;color:var(--muted)">' + r.desc + '</div>');
          b.onclick = function () {
            if (sel) { for (var q in assign) if (assign[q] === sel) delete assign[q]; assign[r.id] = sel; sel = null; }
            else if (who) delete assign[r.id];
            draw(); placeTokens();
          };
          slots.appendChild(b);
        });
        run.disabled = Object.keys(assign).length < d.roles.length;
      }
      body.querySelector('.rl-clear').onclick = function () { assign = {}; sel = null; draw(); placeTokens(); };
      run.onclick = drill;
      draw();
    }
    function drill() {
      $('offs').style.opacity = 1;
      $('offs').style.transform = 'translate(300px,318px)';
      body.innerHTML = '<div class="pg-top"><span>Drill: Friday afternoon</span></div><div class="rl-evs"></div>';
      var box = body.querySelector('.rl-evs'), fails = 0;
      d.events.forEach(function (ev, k) {
        var who = assign[ev.role], res = ev.check(who), row = el('div', { class: 'rl-ev' },
          '<span class="t">' + ev.time + '</span><span class="m" style="color:' + (res[0] ? '#2E7D4F' : '#B9312F') + '">' + (res[0] ? '&#10003;' : '&#10007;') + '</span><span><b>' + ev.text + '</b><br>' + res[1] + '</span>');
        if (!res[0]) fails++;
        box.appendChild(row);
        setTimeout(function () { row.classList.add('show'); if (ev.move) $('offs').style.transform = 'translate(' + ev.move[0] + 'px,' + ev.move[1] + 'px)'; }, 900 + k * 900);
      });
      setTimeout(function () {
        var end = el('div', { class: 'feedback show ' + (fails ? 'bad' : 'good') }, fails ? '<b>' + fails + ' gap' + (fails > 1 ? 's' : '') + ' in coverage.</b> Adjust the roles and run the drill again.' : '<b>Every task was covered.</b> ' + d.done);
        var b = btn(fails ? '&larr; Adjust roles' : 'Run it again', 'btn-paisa ghost'); b.style.marginTop = '10px';
        b.onclick = function () { $('offs').style.opacity = 0; $('offs').style.transform = 'translate(140px,378px)'; if (!fails) { assign = {}; placeTokens(); } setup(); };
        end.appendChild(el('br')); end.appendChild(b); body.appendChild(end);
      }, 900 + d.events.length * 900);
    }
    setup();
  }

  window.PAISA_GAMES = { timeline: timeline, docinspect: docinspect, phitap: phitap, deskshift: deskshift, roster: roster, tension: tension, roles: roles };
  if (window.PAISA && PAISA.addActivity) {
    Object.keys(window.PAISA_GAMES).forEach(function (k) {
      PAISA.addActivity(k, function (a) {
        var box = el('div', { class: 'pm-act' }, '<h3>' + a.title + '</h3>' + (a.intro ? '<p>' + a.intro + '</p>' : ''));
        var inner = el('div'); box.appendChild(inner);
        window.PAISA_GAMES[k](inner, a);
        return box;
      });
    });
  }
})();
