/* PAISA clinic walkthrough game
   Registers activity type "clinicgame" with the module engine.
   Load after module-engine.js and before PAISA.render(). */
(function () {
  'use strict';

  var CSS = [
    '.cg{border:1px solid var(--line);border-radius:10px;background:var(--paper);overflow:hidden}',
    '.cg svg{display:block;width:100%;height:auto;background:#E9ECE3}',
    '.cg-mv{transition:transform 1.4s ease-in-out,opacity .6s}',
    '.cg-fade{transition:opacity .6s}',
    '.cg-zone{transition:fill .6s}',
    '.cg-hl{animation:cgPulse 1.1s ease-in-out infinite}',
    '@keyframes cgPulse{0%,100%{stroke:#B9312F;stroke-width:3}50%{stroke:#F0B429;stroke-width:6}}',
    '.cg-tag{font:700 11px Outfit,Arial,sans-serif;letter-spacing:1px}',
    '.cg-room{font:600 14px Outfit,Arial,sans-serif;fill:#5b5450}',
    '.cg-panel{padding:18px 20px;border-top:1px solid var(--line)}',
    '.cg-top{display:flex;justify-content:space-between;align-items:center;font:600 13px Outfit,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:8px}',
    '.cg-say{border-left:4px solid var(--slate);background:#F4F6F5;padding:10px 14px;border-radius:0 8px 8px 0;margin:8px 0 12px;font-size:17px}',
    '.cg-say b{display:block;font:600 13px Outfit,Arial,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:var(--slate);margin-bottom:2px}',
    '.cg-q{font-weight:600;font-size:18px;margin:6px 0 10px}',
    '.cg-legend{display:flex;gap:16px;flex-wrap:wrap;font-size:14px;color:var(--muted)}',
    '.cg-legend span:before{content:"";display:inline-block;width:14px;height:14px;border-radius:3px;margin-right:6px;vertical-align:-2px;background:var(--c)}',
    '@media (max-width:600px){.cg-panel{padding:14px}.cg-say{font-size:16px}.cg-q{font-size:17px}}'
  ].join('\n');

  var PUB = '#D6E3E1', PRIV = '#F2D6D2';

  function person(id, x, y, body, skin, extra, cls) {
    return '<g id="' + id + '" class="' + (cls || 'cg-mv') + '" style="transform:translate(' + x + 'px,' + y + 'px)' + (id === 'p-poc' ? ';opacity:0' : '') + '">' +
      '<ellipse cx="0" cy="13" rx="11" ry="4" fill="rgba(0,0,0,.12)"/>' +
      '<rect x="-8" y="-4" width="16" height="17" rx="6" fill="' + body + '"/>' +
      '<circle cx="0" cy="-10" r="7" fill="' + skin + '"/>' + (extra || '') + '</g>';
  }
  function officer(dx, dy) {
    return '<g transform="translate(' + dx + ',' + dy + ')">' +
      '<ellipse cx="0" cy="13" rx="11" ry="4" fill="rgba(0,0,0,.15)"/>' +
      '<rect x="-8" y="-4" width="16" height="17" rx="5" fill="#1F2A3D"/>' +
      '<rect x="-8" y="2" width="16" height="4" fill="#E9D46A"/>' +
      '<circle cx="0" cy="-10" r="7" fill="#C99A78"/>' +
      '<path d="M-7,-13 h14 v-3 a7,4 0 0 0 -14,0z" fill="#1F2A3D"/></g>';
  }
  function car(x, y, body, id, cls) {
    return '<g' + (id ? ' id="' + id + '"' : '') + ' class="' + (cls || '') + '" style="transform:translate(' + x + 'px,' + y + 'px)">' +
      '<rect x="-38" y="-17" width="76" height="34" rx="8" fill="' + body + '"/>' +
      '<rect x="-33" y="-19" width="10" height="4" rx="1" fill="#111"/><rect x="22" y="-19" width="10" height="4" rx="1" fill="#111"/>' +
      '<rect x="-33" y="15" width="10" height="4" rx="1" fill="#111"/><rect x="22" y="15" width="10" height="4" rx="1" fill="#111"/>' +
      '<rect x="-20" y="-13" width="30" height="26" rx="4" fill="rgba(255,255,255,.12)"/>' +
      '<rect x="10" y="-13" width="12" height="26" rx="3" fill="#9FB3C8"/>' +
      '<rect x="-30" y="-12" width="8" height="24" rx="2" fill="#9FB3C8"/></g>';
  }

  function scene() {
    var s = '<svg viewBox="0 0 820 470" role="img" aria-label="Floor plan of the Valle Verde Community Clinic with its parking lot">';
    // road
    s += '<rect x="0" y="418" width="820" height="52" fill="#5E5E5E"/><path d="M0,444 H820" stroke="#E8E2C8" stroke-width="3" stroke-dasharray="22 16"/>';
    // parking lot
    s += '<rect id="z-parking" class="cg-zone" x="18" y="28" width="214" height="390" fill="#CFCFCB" stroke="#9c9c96" stroke-width="2"/>';
    for (var y = 50; y <= 350; y += 60) s += '<path d="M118,' + y + ' H230" stroke="#fff" stroke-width="3"/>';
    s += car(175, 80, '#7A8B99') + car(175, 200, '#A0522D');
    s += '<text class="cg-room" x="30" y="52">Parking lot</text>';
    // building
    s += '<rect x="250" y="28" width="552" height="390" fill="#FBF7F3"/>';
    var rooms = [
      ['restroom', 250, 28, 110, 102, 'Restroom'],
      ['records', 360, 28, 120, 102, 'Records'],
      ['break', 250, 130, 230, 90, 'Staff break room'],
      ['lobby', 250, 220, 230, 198, ''],
      ['hall', 480, 28, 70, 390, ''],
      ['exam1', 550, 28, 252, 126, 'Exam 1'],
      ['exam2', 550, 154, 252, 126, 'Exam 2'],
      ['lab', 550, 280, 252, 138, 'Lab']
    ];
    rooms.forEach(function (r) {
      s += '<rect id="z-' + r[0] + '" class="cg-zone" x="' + r[1] + '" y="' + r[2] + '" width="' + r[3] + '" height="' + r[4] + '" fill="#FBF7F3" stroke="#8A807A" stroke-width="3"/>';
      if (r[5]) s += '<text class="cg-room" x="' + (r[1] + 10) + '" y="' + (r[2] + 22) + '">' + r[5] + '</text>';
    });
    s += '<text class="cg-room" transform="translate(522,250) rotate(-90)">Hallway</text>';
    s += '<text class="cg-room" x="392" y="364">Lobby</text>';
    // doors (gaps)
    s += '<rect x="246" y="335" width="8" height="48" fill="#FBF7F3"/><path d="M250,335 l26,10" stroke="#8A807A" stroke-width="2"/>'; // entrance
    s += '<rect x="476" y="335" width="8" height="46" fill="#C9B9AE"/>'; // hall door (closed)
    s += '<rect x="300" y="216" width="44" height="8" fill="#C9B9AE"/>'; // break door
    s += '<rect x="420" y="126" width="40" height="8" fill="#C9B9AE"/>'; // records door from break? decorative
    [70, 200, 330].forEach(function (y) { s += '<rect x="546" y="' + (y + 10) + '" width="8" height="34" fill="#C9B9AE"/>'; });
    // signs
    s += '<g><rect x="440" y="316" width="34" height="13" rx="2" fill="#B9312F"/><text x="457" y="326" text-anchor="middle" fill="#fff" style="font:700 8px Arial">PRIVATE</text></g>';
    s += '<g><rect x="348" y="226" width="34" height="13" rx="2" fill="#B9312F"/><text x="365" y="236" text-anchor="middle" fill="#fff" style="font:700 8px Arial">PRIVATE</text></g>';
    // lobby furniture
    [[270, 360], [298, 360], [326, 360], [270, 392], [298, 392], [326, 392]].forEach(function (c) { s += '<rect x="' + c[0] + '" y="' + c[1] + '" width="22" height="18" rx="4" fill="#C7B7AA"/>'; });
    s += '<rect x="388" y="262" width="86" height="22" rx="4" fill="#9C7E68"/>';
    s += '<g id="clip" class="cg-fade"><rect x="444" y="265" width="13" height="16" fill="#fff" stroke="#555"/><path d="M447,270h7M447,274h7M447,278h5" stroke="#999"/><circle id="clipring" cx="450" cy="273" r="14" fill="none" stroke="#F0B429" stroke-width="3" opacity="0"/></g>';
    // other rooms furniture
    s += '<circle cx="365" cy="175" r="18" fill="#C7B7AA"/><rect x="420" y="160" width="40" height="18" rx="3" fill="#C7B7AA"/>';
    for (var k = 0; k < 4; k++) s += '<rect x="372" y="' + (60 + k * 14) + '" width="96" height="6" fill="#C7B7AA"/>';
    s += '<rect x="620" y="200" width="70" height="30" rx="5" fill="#E2D6CC"/><rect x="620" y="70" width="70" height="30" rx="5" fill="#E2D6CC"/>';
    s += '<rect x="580" y="380" width="200" height="16" fill="#C7B7AA"/>';
    // people
    s += person('p-recep', 430, 248, '#4F6B69', '#A9714B', '', '');
    s += person('p-wait1', 281, 356, '#8E6BA8', '#7A4E31', '', '') + person('p-wait2', 337, 356, '#C1803F', '#D4A27F', '', '') + person('p-wait3', 309, 388, '#5C8A5A', '#8D5A3B', '', '');
    s += person('p-ana', 655, 208, '#D98B8B', '#B07A55', '<text x="0" y="-22" text-anchor="middle" class="cg-tag" fill="#5b5450">ANA</text>', '');
    s += person('p-nurse', 712, 220, '#6E8FB8', '#E0B48F', '', '');
    s += person('p-poc', 515, 300, '#B9312F', '#9A6A47', '<text x="0" y="-22" text-anchor="middle" class="cg-tag" fill="#B9312F">MS. ORTIZ</text>', 'cg-mv');
    // officers + car
    s += car(-90, 444, '#23272E', 'ucar', 'cg-mv');
    s += '<g id="offs" class="cg-mv" style="transform:translate(140px,378px);opacity:0">' + officer(-11, 0) + officer(11, 4) +
      '</g>';
    // zone labels layer
    s += '<g id="zlabels"></g></svg>';
    return s;
  }

  var LABEL_POS = { parking: [68, 236], lobby: [432, 392], 'break': [430, 205], hall: [515, 395], records: [420, 118], exam1: [740, 140], exam2: [740, 266], lab: [740, 300], restroom: [305, 118] };

  function render(a) {
    if (!document.getElementById('cg-css')) { var st = document.createElement('style'); st.id = 'cg-css'; st.textContent = CSS; document.head.appendChild(st); }
    var box = document.createElement('div'); box.className = 'pm-act';
    box.innerHTML = '<h3>' + a.title + '</h3>' + (a.intro ? '<p>' + a.intro + '</p>' : '') +
      '<div class="cg"><div class="cg-stage">' + scene() + '</div><div class="cg-panel"></div></div>' +
      '<div class="cg-legend" style="margin-top:10px"><span style="--c:' + PUB + '">Public area</span><span style="--c:' + PRIV + '">Private area</span><span style="--c:#F0B429">Where the action is</span><span style="--c:#1F2A3D">Officers</span><span style="--c:#B9312F;">Ms. Ortiz (point of contact)</span></div>';
    var svg = box.querySelector('svg'), panel = box.querySelector('.cg-panel');
    var $ = function (id) { return svg.querySelector('#' + id); };
    var idx = -1, firstTry = 0, tried = false;

    function mv(id, x, y, extra) { var g = $(id); g.style.transform = 'translate(' + x + 'px,' + y + 'px)' + (extra || ''); }
    function hl(zones) {
      svg.querySelectorAll('.cg-hl').forEach(function (z) { z.classList.remove('cg-hl'); });
      (zones || []).forEach(function (z) { var r = $('z-' + z); if (r) r.classList.add('cg-hl'); });
    }
    function reveal(zones, kind) {
      (zones || []).forEach(function (z) {
        var r = $('z-' + z); if (!r || r.getAttribute('data-k')) return;
        r.setAttribute('data-k', kind); r.style.fill = kind === 'pub' ? PUB : PRIV;
        var p = LABEL_POS[z], t = kind === 'pub' ? 'PUBLIC' : 'PRIVATE', w = t.length * 8 + 14;
        $('zlabels').insertAdjacentHTML('beforeend', '<g transform="translate(' + p[0] + ',' + p[1] + ')"><rect x="' + (-w / 2) + '" y="-11" width="' + w + '" height="17" rx="8" fill="' + (kind === 'pub' ? '#4F6B69' : '#B9312F') + '"/><text x="0" y="2" text-anchor="middle" class="cg-tag" fill="#fff">' + t + '</text></g>');
      });
    }
    function reset() {
      svg.parentNode.innerHTML = scene(); svg = box.querySelector('svg');
      idx = -1; firstTry = 0; start();
    }
    function start() {
      panel.innerHTML = '<div class="cg-top"><span>Valle Verde Community Clinic</span><span>Monday, 10:40 AM</span></div><p style="margin:0 0 12px">You work at the front desk. Watch what happens, and choose the best response at each stop.</p><button type="button" class="btn-paisa">Start &rarr;</button>';
      panel.querySelector('button').onclick = function () { next(); };
    }
    function next() {
      idx++; tried = false;
      if (idx >= a.stops.length) return finish();
      var st = a.stops[idx];
      panel.innerHTML = '<div class="cg-top"><span>Stop ' + (idx + 1) + ' of ' + a.stops.length + '</span><span>' + (st.clock || '') + '</span></div><p class="cg-wait" style="color:var(--muted);margin:0">&hellip;</p>';
      var delay = act(st.move) ;
      setTimeout(function () { ask(st); }, delay);
    }
    function act(m) {
      if (!m) return 150;
      if (m === 'arrive') {
        var c = $('ucar');
        setTimeout(function () { c.style.transform = 'translate(70px,444px)'; }, 60);
        setTimeout(function () { c.style.transform = 'translate(70px,320px) rotate(-90deg)'; }, 1500);
        setTimeout(function () { c.style.transform = 'translate(175px,320px) rotate(0deg)'; }, 2950);
        setTimeout(function () { $('offs').style.opacity = 1; }, 4300);
        return 4800;
      }
      var steps = m.split(' '), t = 0;
      steps.forEach(function (s) {
        var parts = s.split(':'), id = parts[0], xy = parts[1].split(',');
        setTimeout(function () {
          if (id === 'show') { $(xy[0]).style.opacity = 1; return; }
          if (id === 'hide') { $(xy[0]).style.opacity = 0; return; }
          mv(id, +xy[0], +xy[1]);
        }, t);
        t += (id === 'show' || id === 'hide') ? 300 : 1450;
      });
      return t + 100;
    }
    function ask(st) {
      hl(st.highlight);
      if (st.ring) $('clipring').setAttribute('opacity', 1);
      var h = '<div class="cg-top"><span>Stop ' + (idx + 1) + ' of ' + a.stops.length + '</span><span>' + (st.clock || '') + '</span></div>';
      if (st.narration) h += '<p style="margin:0 0 6px">' + st.narration + '</p>';
      if (st.say) h += '<div class="cg-say"><b>' + st.say[0] + '</b>' + st.say[1] + '</div>';
      h += '<p class="cg-q">' + st.question + '</p><div class="choices"></div><div class="feedback"></div>';
      panel.innerHTML = h;
      var ch = panel.querySelector('.choices'), fb = panel.querySelector('.feedback');
      st.options.forEach(function (o) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'choice'; b.innerHTML = o.text;
        b.onclick = function () {
          if (panel.querySelector('.choice.right')) return;
          b.classList.add(o.good ? 'right' : 'wrong');
          if (!tried && o.good) firstTry++;
          tried = true;
          fb.className = 'feedback show ' + (o.good ? 'good' : 'bad');
          fb.innerHTML = (o.good ? '' : '<b>Try again.</b> ') + o.fb;
          if (o.good) {
            hl([]);
            if (st.ring) { $('clipring').setAttribute('opacity', 0); $('clip').style.opacity = 0; }
            if (st.reveal) reveal(st.reveal[1], st.reveal[0]);
            var nb = document.createElement('button'); nb.type = 'button'; nb.className = 'btn-paisa'; nb.style.marginTop = '12px';
            nb.innerHTML = idx < a.stops.length - 1 ? 'Continue &rarr;' : 'See results &rarr;';
            nb.onclick = next; fb.appendChild(document.createElement('br')); fb.appendChild(nb);
          }
        };
        ch.appendChild(b);
      });
    }
    function finish() {
      reveal(['restroom'], 'pub');
      hl([]);
      panel.innerHTML = '<div class="cg-top"><span>Walkthrough complete</span><span></span></div>' +
        '<p style="margin:0 0 8px"><span class="pm-score">' + firstTry + ' / ' + a.stops.length + '</span> correct on the first try.</p>' +
        (a.done ? '<p>' + a.done + '</p>' : '') +
        '<button type="button" class="btn-paisa ghost">Play again</button>';
      panel.querySelector('button').onclick = reset;
    }
    start();
    return box;
  }

  window.PAISA_CLINIC = { scene: scene, person: person, officer: officer, LABEL_POS: LABEL_POS, PUB: PUB, PRIV: PRIV };
  if (window.PAISA && PAISA.addActivity) PAISA.addActivity('clinicgame', render);
})();
