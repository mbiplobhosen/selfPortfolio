/* ==========================================================================
   pages2.js — Research, Projects, Project detail পেজ। এখানে সাধারণত হাত দেওয়ার দরকার নেই।
   ========================================================================== */
(function () {
  'use strict';
  var U = window.UI, S = U.S, $ = U.$, $$ = U.$$, esc = U.esc, ic = U.ic, ib = U.ib, cont = U.cont, pic = U.pic, artTile = U.artTile, param = U.param;
  var sh = U.sh, phead = U.phead, btn = U.btn, bindCards = U.bindCards;
  var tags = function (a) { return (a || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join(''); };
  var more = function (t) { return '<span class="more">' + (t || 'Details') + ' ' + ic('arrow') + '</span>'; };

  /* ---------- Research ---------- */
  function areaCard(a) {
    var o = { images: a.images, art: a.art, tone: a.tone, kicker: 'Research area', kickerIcon: 'flask', title: a.title, text: a.more, blocks: [{ h: 'Questions and work', list: a.points }, { h: 'Methods', chips: a.tags }], pubs: a.pubs };
    return '<article class="card ifc area2 lift rv"' + btn(o) + '><div class="aw">' + artTile(a.art, a.tone) + '</div><div class="cb"><h3>' + esc(a.title) + '</h3><p>' + esc(a.text) + '</p><div class="tags">' + tags(a.tags) + '</div>' + more('Explore') + '</div></article>';
  }
  function research() {
    var R = S.research, T = S.thesis, pubs = S.publications, cf = S.conferences;
    var cnt = function (st) { return pubs.filter(function (p) { return p.status === st; }).length; };
    var years = []; cf.forEach(function (c) { if (years.indexOf(c.year) < 0) years.push(c.year); });
    var rs = '<div class="rstats">' + [[cnt('published'), 'journal articles', 'book'], [cnt('review') + cnt('prep'), 'under review or in progress', 'clock'], [cf.length, 'conference papers', 'mic'], [S.confList.length, 'conferences, each with a participation award', 'award']].map(function (x) { return '<span>' + ic(x[2]) + '<b>' + x[0] + '</b> ' + x[1] + '</span>'; }).join('') + '</div>';
    $('#app').innerHTML = phead('flask', R.kicker, R.headline, R.statement, rs, '', ['drop', 'chart']) +
      '<section><div class="wrap">' + sh('Research areas', 'What I <em>explore</em>', 'Four broad areas of work. Open a card to see the questions and the studies behind it.') + '<div class="cards c4">' + S.areas.map(areaCard).join('') + '</div>' +
      '<h3 class="subh rv"><i></i><span>Topics I keep coming back to</span><i></i></h3><div class="cards c4 sm-2">' + S.interests.map(function (it) { return U.pages._interestCard(it, true); }).join('') + '</div></div></section>' +
      '<section class="tint"><div class="wrap">' + sh('MSc thesis', 'Thesis <em>work</em>', '') +
      '<article class="card thesis rv"><div class="thesis-copy"><span class="chip">' + ic('clock') + esc(T.status) + '</span><h3>' + esc(T.title) + '</h3><dl>' +
      [['Supervisor', T.supervisor], ['Where', T.where], ['Question', T.question], ['Study area', T.area], ['Methods', T.methods], ['Progress', T.progress]].filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl></div><figure class="thesis-map"><button type="button" data-visual="maps/sangu-basin.png" data-title="Sangu River basin" aria-label="Enlarge Sangu River basin map"><img src="maps/sangu-basin.png" width="2067" height="2541" loading="lazy" alt="Published map of the Sangu River basin, main river and tributaries"></button><figcaption><a href="https://piahs.copernicus.org/articles/386/109/2024/" target="_blank" rel="noopener">Rahman et al. (2024)</a> · CC BY 4.0</figcaption></figure></article>' + U.visualFigure(T.visual, 'Land use, climate and streamflow', '') + '</div></section>' +
      '<section id="pubs"><div class="wrap">' + sh('Journal articles', 'Peer-reviewed <em>publications</em>', 'Open any card for the study area, method, key findings and a ready citation.') +
      '<div class="tabs" id="ptabs"><button class="on" data-f="all">All <small>' + pubs.length + '</small></button><button data-f="published">Published <small>' + cnt('published') + '</small></button><button data-f="review">Under review <small>' + cnt('review') + '</small></button><button data-f="prep">In progress <small>' + cnt('prep') + '</small></button></div>' +
      '<div class="cards c3" id="pg"></div></div></section>' +
      '<section class="tint" id="conferences"><div class="wrap">' + sh('Conferences', 'Conferences I have <em>presented at</em>', 'Open a conference to see the paper or papers I presented there.') +
      '<div class="cards c3" id="cg">' + S.confList.map(function (g) { return U.confGroupCard(g).replace(' rv"', ' rv in"'); }).join('') + '</div></div></section>' +
      U.band('Read more of my work', 'Full lists are on my academic profiles.', ['scholar', 'researchgate', 'orcid'].filter(function (k) { return S.links[k]; }).map(function (k, i) { return '<a class="btn ' + (i ? '' : 'pri') + '" target="_blank" rel="noopener" href="' + esc(S.links[k]) + '">' + ic(k === 'scholar' ? 'grad' : k === 'orcid' ? 'orcid' : 'rg') + ' ' + { scholar: 'Google Scholar', researchgate: 'ResearchGate', orcid: 'ORCID' }[k] + '</a>'; }).join(''));
    function drawP(f) { $('#pg').innerHTML = pubs.map(function (p, i) { return (f === 'all' || p.status === f) ? U.pubCard(p, i).replace(' rv"', ' rv in"') : ''; }).join(''); bindCards($('#pg')); }
    drawP('all'); bindCards($('#cg'));
    [['#ptabs', drawP]].forEach(function (x) { $$(x[0] + ' button').forEach(function (b) { b.addEventListener('click', function () { $$(x[0] + ' button').forEach(function (y) { y.classList.toggle('on', y === b); }); x[1](b.dataset.f); }); }); });
  }

  /* ---------- Projects ---------- */
  /* ক্রম: চলমান আগে, তারপর সময় অনুযায়ী (সাম্প্রতিক আগে); sort = YYYYMM */
  function ordered(list) {
    return list.map(function (p, i) { return [p, i]; }).sort(function (a, b) {
      var x = a[0], y = b[0];
      if (!!x.ongoing !== !!y.ongoing) return y.ongoing ? 1 : -1;
      if ((y.sort || 0) !== (x.sort || 0)) return (y.sort || 0) - (x.sort || 0);
      return a[1] - b[1];
    }).map(function (a) { return a[0]; });
  }
  function projects() {
    var P = S.projects, K = S.projectKinds || [], c = param('c');
    var kind = K.filter(function (k) { return k.id === c; })[0];
    var inKind = function (id) { return ordered(P.filter(function (p) { return p.kind === id; })); };
    var card = function (p) { return U.projectCard(p).replace(' rv"', ' rv in"'); };
    if (c === 'all' || kind) {
      var list = kind ? inKind(kind.id) : ordered(P);
      var chips = '<a class="kchip' + (kind ? '' : ' on') + '" href="projects.html?c=all">' + ic('folder') + 'All <small>' + P.length + '</small></a>' + K.map(function (k) {
        var n = P.filter(function (p) { return p.kind === k.id; }).length;
        return n ? '<a class="kchip' + (kind && kind.id === k.id ? ' on' : '') + '" href="projects.html?c=' + esc(k.id) + '">' + ic(k.icon) + esc(k.label) + ' <small>' + n + '</small></a>' : '';
      }).join('');
      document.title = (kind ? kind.label : 'All projects') + ' — ' + S.name;
      $('#app').innerHTML = phead(kind ? kind.icon : 'folder', 'Projects', kind ? kind.label : 'All projects', kind ? kind.line + '. Ongoing work comes first, then the rest from the most recent.' : 'Everything in one place. Ongoing work comes first, then the rest from the most recent.', '', '<a class="crumb" href="projects.html">' + ic('back') + ' Projects</a><br>', ['bolt', 'leaf']) +
        '<section><div class="wrap"><div class="kchips">' + chips + '</div><div class="cards c3 kl">' + list.map(card).join('') + '</div></div></section>' + U.ctaBand();
      return;
    }
    var on = ordered(P.filter(function (p) { return p.ongoing; }));
    var kcard = function (k) {
      var l = inKind(k.id); if (!l.length) return '';
      var top = l.slice(0, 3).map(function (p) { return '<li>' + esc(p.title) + '</li>'; }).join('');
      return '<a class="kc lift rv in t-' + (k.tone || 'teal') + '" href="projects.html?c=' + esc(k.id) + '"><div class="kt">' + ib(k.icon, k.tone, 'lg') + '<b class="kn">' + l.length + '</b></div><h3>' + esc(k.label) + '</h3><p>' + esc(k.line) + '</p><ul>' + top + (l.length > 3 ? '<li class="mo">+ ' + (l.length - 3) + ' more</li>' : '') + '</ul><span class="more">Browse ' + ic('arrow') + '</span></a>';
    };
    $('#app').innerHTML = phead('folder', 'Projects', 'Projects, studies and software', 'What I am working on now, and everything I have built, grouped by type. Journal articles live on the Research page.', '', '', ['bolt', 'leaf']) +
      '<section><div class="wrap">' + sh('Now', 'What I am <em>working on</em>', 'Ongoing projects and software in active development.') +
      '<div class="cards c4">' + on.map(card).join('') + '</div></div></section>' +
      '<section class="tint"><div class="wrap">' + sh('By type', 'Browse by <em>type</em>', 'Open a type to see every project in it, with the latest first.') +
      '<div class="kgrid">' + K.map(kcard).join('') + '</div><p class="kall"><a class="btn" href="projects.html?c=all">' + ic('folder') + ' See all ' + P.length + ' projects</a></p></div></section>' + U.ctaBand();
  }
  function projectDetail() {
    var p = S.projects.filter(function (x) { return x.id === param('p'); })[0];
    if (!p) { $('#app').innerHTML = phead('folder', 'Projects', 'Project not found', 'Please go back to the project list.', '<p style="margin-top:20px"><a class="btn pri" href="projects.html">All projects</a></p>'); return; }
    document.title = p.title + ' — ' + S.name;
    var sec = function (h, t, i) { return t ? '<div class="ps rv">' + ib(i, '', '') + '<div><h3>' + h + '</h3><p>' + esc(t) + '</p></div></div>' : ''; };
    var fullT = p.fullTitle ? '<div class="ps rv">' + ib('file', 'gold', '') + '<div><h3>Project title</h3><p>' + esc(p.fullTitle) + '</p></div></div>' : '';
    var finds = (p.findings && p.findings.length) ? '<div class="ps rv">' + ib('star', 'gold', '') + '<div><h3>Key findings</h3>' + U.listHTML(p.findings) + '</div></div>' : '';
    var toolz = (p.tools && p.tools.length) ? '<div class="ps rv">' + ib('tools', 'sky', '') + '<div><h3>' + (p.kind === 'software' ? 'Built with' : 'Tools and methods') + '</h3><div class="tags">' + tags(p.tools) + '</div></div></div>' : '';
    var ack = p.ack ? '<div class="note rv" style="margin-top:22px">' + ic('award') + ' ' + esc(p.ack) + '</div>' : '';
    var rel = (p.related || []).map(function (id) { return S.projects.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
    var relH = rel.length ? '<div class="ps rv">' + ib('folder', '', '') + '<div><h3>Related projects</h3><div class="mats">' + rel.map(function (r) { return '<a href="project.html?p=' + esc(r.id) + '">' + ic('arrow') + esc(r.title) + '</a>'; }).join('') + '</div></div></div>' : '';
    var mats = (p.materials && p.materials.length) ? '<div class="ps rv">' + ib('ext', 'sky', '') + '<div><h3>Materials</h3><div class="mats">' + p.materials.map(function (m) { return '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">' + ic('ext') + esc(m.label) + '</a>'; }).join('') + '</div></div></div>' : '';
    var vid = p.video ? '<div class="ps rv">' + ib('video', 'rose', '') + '<div><h3>Watch</h3><div class="mats"><a href="' + esc(p.video) + '" target="_blank" rel="noopener">' + ic('video') + ' Watch the video</a></div></div></div>' : '';
    var rows = [['Status', p.statusLabel, 'check'], ['Period', p.period, 'cal'], ['My role', p.role, 'user'], ['Lead', p.lead, 'users'], ['Institution', p.org, 'pin']].filter(function (r) { return r[1]; });
    var sw = p.kind === 'software';
    var feats = (p.features && p.features.length) ? '<div class="ps rv">' + ib('bolt', 'gold', '') + '<div><h3>What it does</h3>' + U.listHTML(p.features) + '</div></div>' : '';
    var shots = sw ? [p.photo].concat(p.gallery || []).filter(Boolean) : [];
    var sgal = shots.length ? '<div class="sgal n' + shots.length + '">' + shots.map(function (f, i) { return '<button type="button" class="sg" data-i="' + i + '" aria-label="Enlarge screenshot ' + (i + 1) + '">' + pic(f, p.title + ' screenshot ' + (i + 1), 'camera') + '</button>'; }).join('') + '</div>' : '';
    var swA = '', swB = '';
    if (sw) {
      var ul = function (a) { return '<ul>' + (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
      if (p.about && p.about.length) swA += '<div class="ps rv">' + ib('code', '', '') + '<div><h3>What it is</h3>' + p.about.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div></div>';
      if ((p.inputs && p.inputs.length) || (p.outputs && p.outputs.length)) swA += '<div class="flow rv" aria-label="Inputs and outputs"><div class="fc"><h4>' + ic('dl') + ' Goes in</h4>' + ul(p.inputs) + '</div><div class="fa">' + ic('arrow') + '</div><div class="fm">' + ib('code', 'gold', '') + '<strong>' + esc(p.title) + '</strong><small>' + esc(p.statusLabel || '') + '</small></div><div class="fa">' + ic('arrow') + '</div><div class="fc out"><h4>' + ic('file') + ' Comes out</h4>' + ul(p.outputs) + '</div></div>';
      if (p.steps && p.steps.length) swB += '<div class="ps rv">' + ib('layers', '', '') + '<div class="grow"><h3>How it works</h3><ol class="wf n' + p.steps.length + '">' + p.steps.map(function (st, i) { return '<li><b>' + (i + 1) + '</b><strong>' + esc(st[0]) + '</strong><span>' + esc(st[1]) + '</span></li>'; }).join('') + '</ol></div></div>';
      if (p.uses && p.uses.length) swB += '<div class="ps rv">' + ib('target', 'gold', '') + '<div class="grow"><h3>Where it can be applied</h3><div class="ug">' + p.uses.map(function (u) { return '<div class="ui">' + ib(u[0], '', '') + '<div><h4>' + esc(u[1]) + '</h4><p>' + esc(u[2]) + '</p></div></div>'; }).join('') + '</div></div></div>';
    }
    var kindObj = (S.projectKinds || []).filter(function (k) { return k.id === p.kind; })[0];
    var others = ordered(S.projects.filter(function (x) { return x.id !== p.id && x.kind === p.kind; })).concat(ordered(S.projects.filter(function (x) { return x.id !== p.id && x.kind !== p.kind; }))).slice(0, 3);
    $('#app').innerHTML = phead('folder', 'Project', p.title, p.summary, '<div class="tags" style="margin-top:20px">' + tags(p.tags) + '</div>', '<a class="crumb" href="projects.html' + (kindObj ? '?c=' + esc(kindObj.id) : '') + '">' + ic('back') + ' ' + (kindObj ? esc(kindObj.label) : 'All projects') + '</a><br>', ['bolt', 'leaf']) +
      '<section><div class="wrap pd"><div>' + (sw ? '' : '<div class="figure">' + pic(p.photo || p.map, p.title, p.art || 'folder', '', U.KT[p.kind] || '') + '</div>') + (p.photoNote ? '<p class="visual-note">' + esc(p.photoNote) + '</p>' : '') + (!sw && p.gallery && p.gallery.length ? '<div class="imgs shots">' + p.gallery.map(function (f) { return '<div>' + pic(f, p.title, 'camera') + '</div>'; }).join('') + '</div>' : '') +
      swA + fullT + feats + swB + sec('The problem', p.problem, 'target') + sec('Approach', p.method, 'layers') + (p.workflow ? U.visualFigure(p.workflow, p.title + ' workflow', 'Method overview based on the project description.') : '') + toolz + sec('Results', p.results, 'chart') + finds + vid +
      mats + relH + ack + '</div>' +
      '<aside class="side' + (sw ? ' swd' : '') + '">' + (sw && sgal ? '<div class="sgh">' + ic('camera') + ' Screenshots <small>click to enlarge</small></div>' + sgal : '') + rows.map(function (r) { return '<div>' + ib(r[2]) + '<span><small>' + r[0] + '</small>' + esc(r[1]) + '</span></div>'; }).join('') + '</aside></div></section>' +
      '<section class="tint"><div class="wrap">' + sh('More', 'Other <em>projects</em>', '') + '<div class="cards c3">' + others.map(U.projectCard).join('') + '</div></div></section>' + U.ctaBand();
    if (shots.length) {
      var open = function (i) {
        var o = document.createElement('div'); o.className = 'lbx'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Screenshot');
        var show = function () { o.innerHTML = '<button class="x" type="button" aria-label="Close">×</button><img src="' + esc(shots[i]) + '" alt="' + esc(p.title) + ' screenshot ' + (i + 1) + '">' + (shots.length > 1 ? '<button class="pv" type="button" aria-label="Previous">‹</button><button class="nx" type="button" aria-label="Next">›</button>' : ''); };
        var close = function () { o.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key); };
        var step = function (d) { i = (i + d + shots.length) % shots.length; show(); };
        var key = function (e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); };
        show(); document.body.appendChild(o); document.body.style.overflow = 'hidden'; document.addEventListener('keydown', key);
        o.addEventListener('click', function (e) { var t = e.target; if (t === o || t.classList.contains('x')) close(); else if (t.classList.contains('pv')) step(-1); else if (t.classList.contains('nx')) step(1); });
      };
      $$('.sgal .sg').forEach(function (b) { b.addEventListener('click', function () { open(+b.dataset.i); }); });
    }
  }

  U.pages.research = research; U.pages.projects = projects; U.pages.project = projectDetail;
  U.pages._interestCard = function (it, c) { return '<article class="card ifc lift rv sm"' + btn(U.interestInfo(it)) + '><div class="aw">' + artTile(it.art, it.tone) + '</div><div class="cb"><h3>' + esc(it.title) + '</h3><p>' + esc(it.short) + '</p>' + more('Explore') + '</div></article>'; };
})();
