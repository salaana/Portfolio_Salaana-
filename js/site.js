(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Data ---------- */
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var PROJECTS = [
    { id: 'grips', title: 'Nitrogen emissions from food losses in South Asia', tag: 'Research · GRIPS 2025', cats: ['data'],
      sum: 'Scenario modelling of food supply chain losses and nitrogen emissions across eight countries, at Zhejiang University.',
      stat: '<b>~25%</b> of regional nitrogen emissions from consumer-level food waste', img: 'images/grips-poster.jpg', alt: 'Research poster on food supply chain losses and nitrogen impacts in South Asia' },
    { id: 'karnali', title: 'Decentralised water infrastructure in Karnali, Nepal', tag: 'GIS · Thesis', cats: ['gis', 'water'],
      sum: 'A province-wide suitability model that matches each location to a preliminary water supply option.',
      stat: '<b>30 m</b> resolution · AHP consistency ratio <b>0.4%</b>', img: 'images/karnali-poster.jpg', alt: 'Research poster on water supply siting in Karnali Province' },
    { id: 'coffee-mfa', title: 'Material flow analysis of spent coffee grounds', tag: 'Circular economy · Seoul', cats: ['circular', 'data'],
      sum: 'Tracing coffee grounds from cafés in Gangnam to final disposal, and testing what higher recycling participation would change.',
      stat: 'Circularity <b>25.3% → 73.9%</b> at 80% participation', img: 'images/coffee-sankey.jpg', alt: 'Material flow diagram of spent coffee grounds', pos: 'center' },
    { id: 'bagmati', title: 'Water quality of the Bagmati River Basin', tag: 'Water resources · Nepal', cats: ['gis', 'water'],
      sum: 'Water Quality Index and interpolated pollution maps that show where the river degrades downstream.',
      stat: '<b>8</b> parameters · WQI · IDW maps', img: 'images/bagmati-maps.jpg', alt: 'Interpolated water quality maps of the Kathmandu Valley' },
    { id: 'tea-lead', title: 'Lead in commercial tea bags by ICP-MS', tag: 'Laboratory · Food safety', cats: ['lab'],
      sum: 'Calibrated Pb analysis of four tea bags and their leaves, and the effect of steeping time.',
      stat: 'Calibration R² up to <b>0.9990</b>', tile: 'Pb' }
  ];
  var FILTERS = [['all', 'All'], ['gis', 'GIS & spatial'], ['data', 'Data & modelling'], ['water', 'Water'], ['circular', 'Circular economy'], ['lab', 'Laboratory']];
  var ORDER = ['grips', 'karnali', 'coffee-mfa', 'bagmati', 'tea-lead'];
  var NAMES = { grips: 'Nitrogen emissions', karnali: 'Karnali water infrastructure', bagmati: 'Bagmati water quality', 'coffee-mfa': 'Coffee grounds material flow', 'tea-lead': 'Lead in tea bags' };

  var SKILLS = [
    { g: 'Data analysis', items: [
      { n: 'Python', t: 'Pandas and Matplotlib for cleaning, integrating and visualising multi-source datasets.', p: ['grips', 'bagmati'] },
      { n: 'Excel', t: 'Data processing and statistical analysis alongside Python.', p: ['grips', 'bagmati'] },
      { n: 'Power BI', t: 'Dashboards and data visualisation.', p: [] },
      { n: 'Scenario modelling', t: 'Business-as-usual, policy and SDG pathways to 2030, and participation scenarios for recycling.', p: ['grips', 'coffee-mfa'] },
      { n: 'Sensitivity analysis', t: 'Testing how uncertain inputs change a result.', p: ['coffee-mfa'] } ] },
    { g: 'GIS and spatial analysis', items: [
      { n: 'QGIS', t: 'Suitability modelling, raster analysis and pollution mapping.', p: ['karnali', 'bagmati'] },
      { n: 'ArcGIS Pro', t: 'Pollution maps using IDW interpolation.', p: ['bagmati'] },
      { n: 'GRASS & SAGA GIS', t: 'Watershed delineation and terrain conditioning.', p: ['karnali'] },
      { n: 'AHP', t: 'Weighting four criteria with a consistency ratio of 0.4%.', p: ['karnali'] },
      { n: 'IDW interpolation', t: 'Mapping pollution hotspots between monitoring stations.', p: ['bagmati'] } ] },
    { g: 'Modelling', items: [
      { n: 'Material flow analysis', t: 'A STAN-based Sankey model that keeps the mass balance.', p: ['coffee-mfa'] },
      { n: 'Water Quality Index', t: 'Weighted Arithmetic Method across monitoring stations.', p: ['bagmati'] },
      { n: 'CHANS framework', t: 'Coupled Human and Natural Systems analysis of nitrogen losses.', p: ['grips'] } ] },
    { g: 'Laboratory', items: [
      { n: 'ICP-MS', t: 'Quantifying lead in tea bags and leaves.', p: ['tea-lead'] },
      { n: 'Calibration and QA/QC', t: 'Calibration curves with R² up to 0.9990 and triplicate measurements.', p: ['tea-lead'] } ] },
    { g: 'Reporting and collaboration', items: [
      { n: 'Research posters', t: 'Technical findings presented as posters.', p: ['karnali', 'grips'] },
      { n: 'Technical reports', t: 'Findings and policy recommendations written up for readers outside the lab.', p: ['grips', 'karnali'] },
      { n: 'Facilitation', t: 'Co-chairing a conference of 300+ young participants.', p: [], exp: true },
      { n: 'Stakeholder engagement', t: 'Working with government, development professionals and youth participants.', p: [], exp: true } ] }
  ];

  /* ---------- Rendering ---------- */
  function card(p) {
    var thumb = p.tile
      ? '<div class="pthumb tile" aria-hidden="true">' + p.tile + '<span class="go">' + ARROW + '</span></div>'
      : '<div class="pthumb"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"' + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '><span class="go">' + ARROW + '</span></div>';
    return '<a class="pcard" href="#' + p.id + '" data-cats="' + p.cats.join(' ') + '">' + thumb +
      '<div class="pbody"><div class="tag">' + p.tag + '</div><h3>' + p.title + '</h3><p>' + p.sum + '</p><div class="pstat">' + p.stat + '</div></div></a>';
  }
  var rail = $('#rail');
  rail.innerHTML = ORDER.map(function (id) { return card(PROJECTS.filter(function (p) { return p.id === id; })[0]); }).join('');

  var workGrid = $('#work-grid'), filterBar = $('#filters'), countEl = $('#count');
  filterBar.innerHTML = FILTERS.map(function (f, i) {
    return '<button type="button" class="chip-btn" data-f="' + f[0] + '" aria-pressed="' + (i === 0) + '">' + f[1] + '</button>';
  }).join('');
  function renderWork(f) {
    var list = PROJECTS.filter(function (p) { return f === 'all' || p.cats.indexOf(f) > -1; });
    workGrid.innerHTML = list.map(card).join('');
    countEl.textContent = list.length + (list.length === 1 ? ' project' : ' projects');
    tilt();
  }
  filterBar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    $$('[data-f]', filterBar).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    renderWork(b.getAttribute('data-f'));
  });
  renderWork('all');

  /* Carousel */
  function scrollRail(dir) {
    var first = rail.firstElementChild; var step = first ? first.getBoundingClientRect().width + 20 : 300;
    rail.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' });
  }
  $('#rail-prev').addEventListener('click', function () { scrollRail(-1); });
  $('#rail-next').addEventListener('click', function () { scrollRail(1); });
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { scrollRail(1); } else if (e.key === 'ArrowLeft') { scrollRail(-1); }
  });

  /* Skills explorer */
  var skillRoot = $('#skill-groups'), panel = $('#skill-panel');
  skillRoot.innerHTML = SKILLS.map(function (g, gi) {
    return '<div class="skillgroup"><h3>' + g.g + '</h3><div class="skillbtns">' + g.items.map(function (s, si) {
      return '<button type="button" class="chip-btn" data-s="' + gi + '-' + si + '" aria-pressed="false">' + s.n + '</button>';
    }).join('') + '</div></div>';
  }).join('');
  function showSkill(key) {
    var a = key.split('-'), s = SKILLS[+a[0]].items[+a[1]];
    $$('[data-s]', skillRoot).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === key); });
    var links = s.p.map(function (id) { return '<a href="#' + id + '">' + NAMES[id] + ' &rarr;</a>'; }).join('');
    if (s.exp) links = '<a href="#experience">See experience &rarr;</a>';
    panel.innerHTML = '<h3>' + s.n + '</h3><p>' + s.t + '</p>' + (links ? '<div>' + links + '</div>' : '');
  }
  skillRoot.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) showSkill(b.getAttribute('data-s')); });
  showSkill('1-0');

  /* ---------- Router ---------- */
  var views = $$('.view');
  var ids = views.map(function (v) { return v.id.replace('v-', ''); });
  var navLinks = $$('.nav a');
  var TITLES = { home: 'Salaana Singh Sampang', about: 'About', work: 'Research and projects', experience: 'Experience and engagement', skills: 'Skills and tools', contact: 'Contact',
    karnali: 'Karnali water infrastructure', bagmati: 'Bagmati water quality', grips: 'South Asia nitrogen emissions', 'coffee-mfa': 'Coffee grounds material flow', 'tea-lead': 'Lead in tea bags' };
  var built = {};
  function current() { var h = (location.hash || '').replace('#', ''); return ids.indexOf(h) > -1 ? h : 'home'; }
  function show() {
    var id = current();
    views.forEach(function (v) { v.classList.toggle('on', v.id === 'v-' + id); });
    var navId = ORDER.indexOf(id) > -1 ? 'work' : id;
    navLinks.forEach(function (a) { if (a.getAttribute('href') === '#' + navId) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.title = id === 'home' ? TITLES.home : TITLES[id] + ' | Salaana Singh Sampang';
    window.scrollTo(0, 0);
    if (ORDER.indexOf(id) > -1 && !built[id]) buildJump(id);
    if (id === 'home') { hero.start(); runCounters(); } else { hero.stop(); }
    resetWidgets(id);
    updateProgress();
  }
  window.addEventListener('hashchange', show);

  /* Jump pills + scrollspy for project pages */
  var spy = null;
  function buildJump(id) {
    built[id] = true;
    var v = $('#v-' + id), blocks = $$('.block', v), bar = $('.jump', v);
    if (!bar) return;
    bar.innerHTML = blocks.map(function (b, i) { b.id = id + '-b' + i; return '<button type="button" data-t="' + b.id + '">' + $('h2', b).textContent + '</button>'; }).join('');
    bar.addEventListener('click', function (e) {
      var t = e.target.closest('[data-t]'); if (!t) return;
      document.getElementById(t.getAttribute('data-t')).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { $$('button', bar).forEach(function (b) { b.classList.toggle('act', b.getAttribute('data-t') === en.target.id); }); }
        });
      }, { rootMargin: '-25% 0px -65% 0px' });
      blocks.forEach(function (b) { io.observe(b); });
    }
  }

  /* Keyboard: left and right between projects */
  document.addEventListener('keydown', function (e) {
    var id = current(), i = ORDER.indexOf(id);
    if (i < 0 || e.metaKey || e.ctrlKey || e.altKey) return;
    if ($('#lb').classList.contains('on')) return;
    var tg = e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' && i < ORDER.length - 1) location.hash = ORDER[i + 1];
    if (e.key === 'ArrowLeft' && i > 0) location.hash = ORDER[i - 1];
  });

  /* Progress bar */
  var bar = $('.progress');
  function updateProgress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* Theme toggle */
  var themeBtn = $('#theme');
  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  try { var saved = localStorage.getItem('theme'); if (saved) document.documentElement.setAttribute('data-theme', saved); } catch (e) {}
  function syncTheme() { themeBtn.setAttribute('aria-pressed', isDark()); themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme'); }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  /* Rotating focus words */
  var words = ['nitrogen flows', 'water supply options', 'river water quality', 'resource circulation'], wi = 0, wEl = $('#now-word');
  if (!reduce) {
    setInterval(function () {
      wEl.classList.add('swap');
      setTimeout(function () { wi = (wi + 1) % words.length; wEl.textContent = words[wi]; wEl.classList.remove('swap'); }, 350);
    }, 2800);
  }

  /* Counters */
  function runCounters() {
    $$('[data-count]').forEach(function (el) {
      var to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '';
      el.textContent = to + suf;
      if (reduce || !('IntersectionObserver' in window)) return;
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; io.disconnect();
        var t0 = performance.now();
        (function tick(t) {
          var k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(to * e) + suf;
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      }, { threshold: 0.6 });
      io.observe(el);
    });
  }

  /* Card tilt */
  function tilt() {
    if (reduce || !window.matchMedia('(hover: hover)').matches) return;
    $$('.pcard').forEach(function (c) {
      if (c._t) return; c._t = true;
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = 'perspective(900px) rotateY(' + (x * 5).toFixed(2) + 'deg) rotateX(' + (-y * 5).toFixed(2) + 'deg) translateY(-3px)';
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }
  tilt();

  /* ---------- Widgets ---------- */
  function tween(el, to, dec, suffix) {
    var from = parseFloat(el.getAttribute('data-v') || '0'); el.setAttribute('data-v', to);
    if (reduce) { el.textContent = to.toFixed(dec) + suffix; return; }
    var t0 = performance.now();
    (function tick(t) {
      var k = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (from + (to - from) * e).toFixed(dec) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function setSeg(seg, btn) { $$('button', seg).forEach(function (b) { b.setAttribute('aria-pressed', b === btn); }); }

  // Coffee scenarios
  var coffee = $('#w-coffee');
  function coffeeSet(btn) {
    setSeg($('.seg', coffee), btn);
    var part = +btn.getAttribute('data-part'), circ = +btn.getAttribute('data-circ');
    $('#c-part').style.width = part + '%'; $('#c-circ').style.width = circ + '%';
    tween($('#c-part-n'), part, 1, '%'); tween($('#c-circ-n'), circ, 1, '%');
  }
  $('.seg', coffee).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) coffeeSet(b); });

  // Tea steeping
  var tea = $('#w-tea');
  function teaSet(btn) {
    setSeg($('.seg', tea), btn);
    $('#t-bar').style.width = btn.getAttribute('data-w') + '%';
    $('#t-label').textContent = btn.getAttribute('data-label');
  }
  $('.seg', tea).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) teaSet(b); });

  // Bagmati maps
  var mapSeg = $('#map-seg'), mapFrame = $('#mapframe'), mapTxt = $('#map-text');
  var MAPS = { ph: [0, 0, 'pH: acidity and alkalinity of the river water, interpolated between stations.'], ec: [50, 0, 'Electrical conductivity (EC): a proxy for dissolved ions.'], tds: [100, 0, 'Total dissolved solids (TDS).'],
    toc: [0, 100, 'Total organic carbon (TOC).'], no3: [50, 100, 'Nitrate levels (NH₄-N parameter set).'], cod: [100, 100, 'Chemical oxygen demand (COD): a measure of oxidisable pollutants.'] };
  function mapSet(btn) {
    setSeg(mapSeg, btn); var m = MAPS[btn.getAttribute('data-m')];
    mapFrame.style.backgroundPosition = m[0] + '% ' + m[1] + '%'; mapTxt.textContent = m[2];
    mapFrame.setAttribute('aria-label', btn.textContent + ' map');
  }
  mapSeg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) mapSet(b); });

  // GRIPS scenarios
  var scen = $('#scen-seg'), scenTxt = $('#scen-text');
  var SCEN = { bau: 'Business-as-Usual: food loss and nitrogen emissions follow current trends through 2030, which gives the baseline to compare against.',
    policy: 'Policy Intervention: policy measures are applied along the supply chain to test how much food loss and nitrogen emission could fall.',
    sdg: 'SDG 12.3: food loss is reduced in line with the Sustainable Development Goal 12.3 target, the most ambitious pathway of the three.' };
  scen.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; setSeg(scen, b); scenTxt.textContent = SCEN[b.getAttribute('data-s')]; });

  // Karnali bars
  function resetWidgets(id) {
    if (id === 'coffee-mfa') { var b = $('.seg button', coffee); $('#c-part-n').setAttribute('data-v', 0); $('#c-circ-n').setAttribute('data-v', 0); coffeeSet(b); }
    if (id === 'tea-lead') { teaSet($('.seg button', tea)); }
    if (id === 'bagmati') { mapSet($('button', mapSeg)); }
    if (id === 'karnali') { setTimeout(function () { $('#k-grav').style.width = '13.35%'; $('#k-solar').style.width = '29.06%'; }, 60); }
    if (id !== 'karnali') { $('#k-grav').style.width = '0'; $('#k-solar').style.width = '0'; }
  }

  /* Experience accordion + filter */
  var xp = $('#xp');
  xp.addEventListener('click', function (e) {
    var h = e.target.closest('.head'); if (!h) return;
    var li = h.parentNode, open = li.classList.toggle('open'); h.setAttribute('aria-expanded', open);
  });
  var xpF = $('#xp-filters');
  xpF.addEventListener('click', function (e) {
    var b = e.target.closest('[data-x]'); if (!b) return;
    $$('[data-x]', xpF).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var f = b.getAttribute('data-x');
    $$('li', xp).forEach(function (li) { li.hidden = !(f === 'all' || li.getAttribute('data-cat') === f); });
  });
  $('#xp-open').addEventListener('click', function () {
    var all = $$('li:not([hidden])', xp), anyClosed = all.some(function (l) { return !l.classList.contains('open'); });
    all.forEach(function (l) { l.classList.toggle('open', anyClosed); $('.head', l).setAttribute('aria-expanded', anyClosed); });
    this.textContent = anyClosed ? 'Collapse all' : 'Expand all';
  });

  /* Back to top */
  $('#top').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  $('#scroll-down').addEventListener('click', function () { $('#selected').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });

  /* ---------- Lightbox ---------- */
  var lb = $('#lb'), lbImg = $('#lb-img'), lbClose = $('#lb-close'), lastFocus = null;
  function openLb(src, alt) { lastFocus = document.activeElement; lbImg.src = src; lbImg.alt = alt || ''; lb.classList.add('on'); lb.scrollTop = 0; lbClose.focus(); }
  function closeLb() { lb.classList.remove('on'); lbImg.removeAttribute('src'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-zoom]');
    if (b) { var img = $('img', b); openLb(b.getAttribute('data-zoom'), img ? img.alt : ''); }
  });
  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('on')) closeLb(); });

  /* ---------- Hero: generated terrain, contour lines, flowing water ---------- */
  var hero = (function () {
    var host = $('.hero'), base = $('#terrain'), flow = $('#flow');
    var bctx = base.getContext('2d'), fctx = flow.getContext('2d');
    var W = 0, H = 0, dpr = 1, cols = 0, rows = 0, CELL = 8, field = null, parts = [], raf = 0, running = false, visible = true, MAX = 650;
    var seed = 7;

    function hash(x, y) { var n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n); }
    function smooth(t) { return t * t * (3 - 2 * t); }
    function vnoise(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
      var u = smooth(xf), v = smooth(yf);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
    function fbm(x, y) { var s = 0, a = 0.5, f = 1; for (var o = 0; o < 4; o++) { s += a * vnoise(x * f, y * f); a *= 0.5; f *= 2; } return s; }

    function build() {
      var r = host.getBoundingClientRect(); W = Math.max(320, Math.round(r.width)); H = Math.max(300, Math.round(r.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      [base, flow].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px'; });
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CELL) + 1; rows = Math.ceil(H / CELL) + 1;
      field = new Float32Array(cols * rows);
      var sx = 0.0042 * CELL, sy = 0.0042 * CELL * 1.15;
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
        var nx = i * sx, ny = j * sy;
        var warp = vnoise(nx * 0.6 + 9, ny * 0.6 + 3) * 0.9;
        field[j * cols + i] = fbm(nx + warp, ny + warp * 0.7) + 0.18 * (i / cols);
      }
      drawContours();
      fctx.clearRect(0, 0, W, H);
      MAX = W < 600 ? 330 : 650;
      parts = []; for (var k = 0; k < MAX; k++) parts.push(spawn(true));
    }

    function drawContours() {
      bctx.clearRect(0, 0, W, H);
      var min = 9, max = -9, i;
      for (i = 0; i < field.length; i++) { if (field[i] < min) min = field[i]; if (field[i] > max) max = field[i]; }
      var N = 26;
      for (var l = 1; l < N; l++) {
        var L = min + (max - min) * l / N, idx = l % 5 === 0;
        bctx.beginPath();
        bctx.strokeStyle = idx ? 'rgba(170, 220, 188, 0.42)' : 'rgba(150, 205, 170, 0.18)';
        bctx.lineWidth = idx ? 1.3 : 0.8;
        for (var j = 0; j < rows - 1; j++) for (i = 0; i < cols - 1; i++) {
          var tl = field[j * cols + i], tr = field[j * cols + i + 1], br = field[(j + 1) * cols + i + 1], bl = field[(j + 1) * cols + i];
          var c = (tl > L ? 8 : 0) | (tr > L ? 4 : 0) | (br > L ? 2 : 0) | (bl > L ? 1 : 0);
          if (c === 0 || c === 15) continue;
          var x0 = i * CELL, y0 = j * CELL;
          var T = [x0 + CELL * (L - tl) / (tr - tl), y0], R = [x0 + CELL, y0 + CELL * (L - tr) / (br - tr)],
              B = [x0 + CELL * (L - bl) / (br - bl), y0 + CELL], Lf = [x0, y0 + CELL * (L - tl) / (bl - tl)];
          var segs = { 1: [Lf, B], 2: [B, R], 3: [Lf, R], 4: [T, R], 5: [T, Lf, B, R], 6: [T, B], 7: [T, Lf], 8: [T, Lf], 9: [T, B], 10: [T, R, Lf, B], 11: [T, R], 12: [Lf, R], 13: [B, R], 14: [Lf, B] }[c];
          for (var s = 0; s < segs.length; s += 2) { bctx.moveTo(segs[s][0], segs[s][1]); bctx.lineTo(segs[s + 1][0], segs[s + 1][1]); }
        }
        bctx.stroke();
      }
    }

    function h(x, y) {
      var gx = Math.max(0, Math.min(cols - 1.001, x / CELL)), gy = Math.max(0, Math.min(rows - 1.001, y / CELL));
      var i = Math.floor(gx), j = Math.floor(gy), fx = gx - i, fy = gy - j;
      var a = field[j * cols + i], b = field[j * cols + i + 1], c = field[(j + 1) * cols + i], d = field[(j + 1) * cols + i + 1];
      return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    }
    function spawn(initial, x, y) {
      return { x: x !== undefined ? x : Math.random() * W, y: y !== undefined ? y : Math.random() * H, px: 0, py: 0, life: 120 + Math.random() * 260, age: initial ? Math.random() * 100 : 0 };
    }
    function step(p) {
      var d = 6, gx = h(p.x + d, p.y) - h(p.x - d, p.y), gy = h(p.x, p.y + d) - h(p.x, p.y - d), m = Math.sqrt(gx * gx + gy * gy);
      p.px = p.x; p.py = p.y;
      if (m < 0.0008) { p.age = p.life; return; }
      var sp = Math.min(2.4, 0.5 + m * 55);
      p.x -= gx / m * sp; p.y -= gy / m * sp; p.age++;
      if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) p.age = p.life;
    }
    function frame() {
      if (!running) return;
      fctx.globalCompositeOperation = 'destination-out'; fctx.fillStyle = 'rgba(0,0,0,0.05)'; fctx.fillRect(0, 0, W, H);
      fctx.globalCompositeOperation = 'source-over'; fctx.lineWidth = 1.4; fctx.lineCap = 'round';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i]; step(p);
        var fade = Math.min(1, p.age / 12) * Math.min(1, (p.life - p.age) / 20);
        fctx.strokeStyle = 'rgba(190, 240, 210,' + (0.75 * fade).toFixed(3) + ')';
        fctx.beginPath(); fctx.moveTo(p.px, p.py); fctx.lineTo(p.x, p.y); fctx.stroke();
        if (p.age >= p.life) { if (parts.length > MAX) { parts.splice(i, 1); i--; } else parts[i] = spawn(false); }
      }
      raf = requestAnimationFrame(frame);
    }
    function still() {
      var save = parts.length;
      for (var k = 0; k < parts.length; k++) {
        var p = parts[k]; p.px = p.x; p.py = p.y; fctx.strokeStyle = 'rgba(190, 240, 210, 0.35)'; fctx.lineWidth = 1.2; fctx.beginPath(); fctx.moveTo(p.x, p.y);
        for (var s = 0; s < 90; s++) { step(p); fctx.lineTo(p.x, p.y); if (p.age >= p.life) break; }
        fctx.stroke();
      }
    }
    function pointer(e, burst) {
      var r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, n = burst ? 36 : 3;
      for (var i = 0; i < n; i++) parts.push(spawn(false, x + (Math.random() - 0.5) * (burst ? 40 : 12), y + (Math.random() - 0.5) * (burst ? 40 : 12)));
      if (parts.length > MAX + 160) parts.splice(0, parts.length - MAX - 160);
    }
    host.addEventListener('pointermove', function (e) { if (running) pointer(e, false); });
    host.addEventListener('pointerdown', function (e) { if (running && !e.target.closest('a,button')) pointer(e, true); });
    var rt = 0;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (host.offsetParent) { build(); if (reduce) still(); } }, 200); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible && running && !raf) raf = requestAnimationFrame(frame); }, { threshold: 0 }).observe(host);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (running && !reduce) { raf = requestAnimationFrame(frame); } });

    return {
      start: function () {
        if (!host.offsetParent) return;
        if (!field || Math.abs(host.getBoundingClientRect().width - W) > 2) build();
        if (reduce) { fctx.clearRect(0, 0, W, H); still(); return; }
        running = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
      },
      stop: function () { running = false; cancelAnimationFrame(raf); raf = 0; }
    };
  })();

  show();
})();
