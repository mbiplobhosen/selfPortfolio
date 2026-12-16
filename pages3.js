/* ==========================================================================
   pages3.js — Photography, Travel blog, Contact পেজ। এখানে সাধারণত হাত দেওয়ার দরকার নেই।
   ========================================================================== */
(function () {
  'use strict';
  var U = window.UI, S = U.S, $ = U.$, $$ = U.$$, esc = U.esc, ic = U.ic, ib = U.ib, cont = U.cont, pic = U.pic, artTile = U.artTile, param = U.param;
  var sh = U.sh, phead = U.phead;
  var tags = function (a) { return (a || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join(''); };

  /* ---------- Lightbox (Photography page and Home gallery) ---------- */
  function makeLightbox() {
    var opener, list = [], cur = 0, lb = document.createElement('div'); lb.className = 'lb';
    function cap(p) { return (p.place ? esc(p.place) + ' · ' : '') + esc(p.album || ''); }
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<button class="x" aria-label="Close">' + ic('close') + '</button><button class="pv" aria-label="Previous">' + ic('back') + '</button><div class="stage"></div><div class="lc"></div><button class="nx" aria-label="Next">' + ic('arrow') + '</button>';
    document.body.appendChild(lb);
    function show() { var p = list[cur]; $('.stage', lb).innerHTML = pic(p.file, p.title, 'camera'); $('.lc', lb).innerHTML = '<b>' + esc(p.title) + '</b><div>' + cap(p) + '</div>' + (p.note ? '<p class="ln">' + esc(p.note) + '</p>' : '') + '<a class="original-image" href="' + esc(p.file) + '" target="_blank" rel="noopener">Open full-resolution image</a>'; }
    function open(arr, i) { opener = document.activeElement; list = arr; cur = i; show(); lb.classList.add('on'); $('.x', lb).focus(); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('on'); document.body.style.overflow = document.querySelector('.mo.on') ? 'hidden' : ''; if (opener && opener.isConnected) opener.focus(); }
    function step(d) { cur = (cur + d + list.length) % list.length; show(); }
    $('.x', lb).onclick = close; $('.pv', lb).onclick = function () { step(-1); }; $('.nx', lb).onclick = function () { step(1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
    return { open: open };
  }
  U.makeLightbox = makeLightbox;

  /* ---------- Photography + lightbox ---------- */
  function photography() {
    var P = S.photography, info = P.albumInfo || P.albums.map(function (n) { var f = P.photos.filter(function (p) { return p.album === n; })[0]; return { name: n, cover: f && f.file, desc: '' }; });
    var me = P.photos.filter(function (p) { return p.title === 'Colour-fest photographer'; })[0];
    var chips = '<div class="photo-themes"><span>' + ic('drop') + ' Rivers & landscapes</span><span>' + ic('camera') + ' Life through my lens</span></div>';
    $('#app').innerHTML = phead('camera', '', P.headline, P.intro, chips, U.lensSwitch('photography'), ['drone', 'sun'], ['camera', '']) +
      '<section id="albums"><div class="wrap">' + sh('Gallery', 'Photo <em>albums</em>', 'Pick an album to open it, then tap any photograph to see it large.') +
      '<div class="afolders" id="afolders">' + info.map(function (a, i) {
        var n = P.photos.filter(function (p) { return p.album === a.name; }).length;
        return '<a class="afold lift rv in" href="#album-' + i + '" data-ai="' + i + '"><span class="afc">' + pic(a.cover, a.name, 'camera') + '</span><span class="afb"><span class="afi">' + ic(a.icon || 'camera') + '</span><b>' + esc(a.name) + '</b><small>' + n + (n === 1 ? ' photo' : ' photos') + '</small><em>' + esc(a.desc || '') + '</em></span></a>';
      }).join('') + '</div><div id="aview" hidden></div></div></section>' +
      '<section class="tint"><div class="wrap">' + sh('Behind the lens', 'Camera in <em>hand</em>', 'The gear I shoot with and the photographic societies I belong to.') +
      '<div class="behind"><div class="vf rv"><span class="plate p1"></span><span class="plate p2"></span>' + cont('', 6) + '<div class="vfimg land">' + pic(me ? me.file : 'photos/photo-21.jpg', 'Md. Biplob Hosen with a camera', 'camera') + '</div><i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i></div>' +
      '<div class="rv"><div class="gears">' + S.gear.slice(0, 2).map(function (g) { return '<div class="gearm"><div class="gthumb">' + U.artTile(g.icon === 'drone' ? 'drone' : 'camera', g.tone) + '</div><div><h4>' + esc(g.name) + '</h4><p>' + esc(g.note) + '</p></div></div>'; }).join('') + '</div>' +
      '<h4 class="bh" style="margin-top:26px">Photographic societies</h4><div class="roles big">' + P.roles.map(function (r, i) { return '<div class="role t' + (i % 3) + '"><span class="rb">' + ic('camera') + '</span><span><b>' + esc(r.role) + '</b><em>' + esc(r.org) + '</em></span>' + (r.years ? '<small>' + esc(r.years) + '</small>' : '') + '</div>'; }).join('') + '</div></div></div></div></section>';
    var LB = makeLightbox(), list = [];
    function showAlbum(i) {
      var a = info[i]; if (!a) return showFolders();
      list = P.photos.filter(function (p) { return p.album === a.name; });
      $('#afolders').hidden = true;
      var v = $('#aview'); v.hidden = false;
      v.innerHTML = '<a class="btn sm aback" href="#albums">' + ic('back') + ' All albums</a><h3 class="atitle">' + esc(a.name) + '</h3><p class="adesc">' + esc(a.desc || '') + ' <span class="acount">' + list.length + (list.length === 1 ? ' photo' : ' photos') + '</span></p>' +
        '<div class="agrid">' + list.map(function (p, k) {
          return '<figure class="aph rv in"><button class="gi" type="button" style="aspect-ratio:' + esc(p.r || '3/2') + '" data-i="' + k + '" aria-label="' + esc(p.title) + '">' + pic(p.file, p.title, 'camera') + '</button><figcaption><b>' + esc(p.title) + '</b>' + (p.note ? '<span>' + esc(p.note) + '</span>' : '') + '</figcaption></figure>';
        }).join('') + '</div>';
      $$('#aview .gi').forEach(function (b) { b.addEventListener('click', function () { LB.open(list, +b.dataset.i); }); });
      var sec = $('#albums'); if (sec && sec.scrollIntoView) sec.scrollIntoView();
    }
    function showFolders() { $('#aview').hidden = true; $('#aview').innerHTML = ''; $('#afolders').hidden = false; }
    function route() { var m = /^#album-(\d+)$/.exec(location.hash); if (m) showAlbum(+m[1]); else { showFolders(); if (location.hash === '#albums') { var sec = $('#albums'); if (sec && sec.scrollIntoView) sec.scrollIntoView(); } } }
    window.addEventListener('hashchange', route); route();
  }

  /* ---------- Travel blog ---------- */
  function travel() {
    var T = S.travel, lang = param('lang') === 'bn' ? 'bn' : 'en', id = param('p') || param('t');
    var L = function (o) { return o ? (o[lang] || o.en || o.bn || '') : ''; };
    var LA = function (o) { return o ? ((o[lang] && o[lang].length) ? o[lang] : (o.en && o.en.length ? o.en : (o.bn || []))) : []; };
    var cls = lang === 'bn' ? ' bn' : '';
    document.body.classList.toggle('bn-on', lang === 'bn');
    var langSw = '<div class="lang" id="lang"><button data-l="en"' + (lang === 'en' ? ' class="on"' : '') + '>English</button><button data-l="bn"' + (lang === 'bn' ? ' class="on"' : '') + '>বাংলা</button></div>';
    function fdate(d) {
      if (!d) return ''; var dt = new Date(d + (d.length === 7 ? '-01' : '') + 'T00:00:00');
      if (isNaN(dt)) return d;
      try { return dt.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: d.length > 7 ? 'numeric' : undefined, month: 'long', year: 'numeric' }); } catch (e) { return d; }
    }
    function mins(t) { var w = LA(t.body).join(' ').split(/\s+/).length; return Math.max(1, Math.round(w / 200)); }
    function readTxt(t) { return t.soon ? '' : (lang === 'bn' ? mins(t) + ' মিনিটের পাঠ' : mins(t) + ' min read'); }
    function card(t) {
      return '<a class="card tcard lift rv' + (t.soon ? ' soon' : '') + '" href="travel.html?p=' + esc(t.id) + '&lang=' + lang + '"><div class="tw"><div class="thumb">' + pic(t.cover, L(t.title), t.art || 'compass', '', t.tone === undefined ? 'sky' : t.tone) + '</div><span class="chip">' + ic('pin') + esc(t.place || L(t.region)) + '</span>' + (t.soon ? '<span class="ribbon cur">' + ic('clock') + (lang === 'bn' ? 'শিগগিরই আসছে' : 'Story coming soon') + '</span>' : '') + '</div>' +
        '<div class="cb' + cls + '"><span class="meta">' + [fdate(t.date) || t.when, L(t.region), readTxt(t)].filter(Boolean).map(esc).join(' · ') + '</span><h3>' + esc(L(t.title)) + '</h3><p class="clamp">' + esc(L(t.summary)) + '</p><div class="tags">' + tags(t.tags) + '</div><span class="more">' + (lang === 'bn' ? 'গল্পটি পড়ুন' : 'Read story') + ' ' + ic('arrow') + '</span></div></a>';
    }
    function travelMap() {
      var M = T.map, G = window.BDMAP;
      if (!M || !G) return '<div class="tags places rv">' + T.posts.map(function (p) { return '<span class="chip">' + ic('pin') + esc(p.place) + '</span>'; }).join('') + '</div>';
      var byName = {}; G.d.forEach(function (d) { byName[d.n] = d; });
      var hit = {}; M.groups.forEach(function (g, gi) { g.districts.forEach(function (n) { hit[n] = gi; }); });
      var base = G.d.filter(function (d) { return hit[d.n] === undefined; }).map(function (d) { return '<path class="bd" d="' + d.p + '"><title>' + esc(d.n) + '</title></path>'; }).join('');
      var lbls = '';
      var shapes = M.groups.map(function (g, gi) {
        var inner = g.districts.map(function (n) { return byName[n] ? '<path class="bd on ' + g.tone + '" d="' + byName[n].p + '"/>' : ''; }).join('');
        var ds = g.districts.map(function (n) { return byName[n]; }).filter(Boolean), cx = 0, cy = 0;
        ds.forEach(function (d) { cx += d.c[0]; cy += d.c[1]; }); cx = cx / ds.length; cy = cy / ds.length;
        var anchor = 'middle';
        if (g.lx !== undefined) { cx = g.lx; cy = g.ly; anchor = g.anchor || 'start'; }
        else { cx += g.dx || 0; cy += g.dy || 0; cx = Math.max(110, Math.min(G.w - 110, cx)); }
        var plain = g.soon || g.nopost;
        if (!g.nopost) lbls += '<text class="bl" x="' + cx.toFixed(0) + '" y="' + cy.toFixed(0) + '" text-anchor="' + anchor + '">' + esc(L(g.short || g.label)) + '</text>';
        var open = plain ? '<g class="bg ' + g.tone + '" data-g="' + gi + '" tabindex="0" aria-label="' + esc(L(g.label)) + '">' : '<a class="bg ' + g.tone + '" data-g="' + gi + '" href="travel.html?p=' + esc(g.post) + '&lang=' + lang + '" aria-label="' + esc(L(g.label)) + '">';
        return open + '<title>' + esc(L(g.label)) + '</title>' + inner + (plain ? '</g>' : '</a>');
      }).join('') + lbls;
      var nDist = 0, divs = {}; M.groups.forEach(function (g) { g.districts.forEach(function (n) { if (byName[n]) { nDist++; divs[byName[n].v] = 1; } }); });
      var nDiv = Object.keys(divs).length, nPost = T.posts.filter(function (p) { return !p.soon; }).length, total = G.d.length, bn = lang === 'bn';
      var num = function (n) { return bn ? String(n).replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'.charAt(d); }) : String(n); };
      var IN = M.intro || {};
      var chips = M.groups.map(function (g, gi) {
        var inner = '<i class="sw ' + (g.tone === 'soon' ? 'pend' : g.tone) + '"></i>' + esc(L(g.label));
        return (g.soon || g.nopost) ? '<span class="bc' + (g.soon ? ' pend' : '') + '" data-g="' + gi + '" tabindex="0">' + inner + '</span>' : '<a class="bc lift" data-g="' + gi + '" href="travel.html?p=' + esc(g.post) + '&lang=' + lang + '">' + inner + ic('arrow') + '</a>';
      }).join('');
      var stat = function (ico, n, of, lab, pct) { return '<div class="bst">' + ic(ico) + '<b>' + num(n) + (of ? '<small>/' + num(of) + '</small>' : '') + '</b><span>' + lab + '</span>' + (pct !== undefined ? '<em style="--w:' + pct + '%"></em>' : '') + '</div>'; };
      return '<div class="bdm rv" id="map"><div class="bdmap"><svg viewBox="0 0 ' + G.w + ' ' + G.h + '" role="img" aria-label="' + esc(L(M.title)) + '"><g class="base">' + base + '</g>' + shapes + '</svg><p class="bcap" id="bcap" aria-live="polite">' + esc(L(M.note)) + '</p></div>' +
        '<div class="bdside"><h3 class="bq">' + esc(L(IN.quote || M.title)) + '</h3>' + (IN.sub ? '<p class="bsub">' + esc(L(IN.sub)) + '</p>' : '') +
        '<div class="bstats">' + stat('map', nDist, total, bn ? 'জেলা ঘোরা' : 'districts visited', Math.round(nDist / total * 100)) + stat('compass', nDiv, 8, bn ? 'বিভাগ' : 'divisions') + stat('book', nPost, 0, bn ? 'ভ্রমণ-গল্প' : 'travel stories') + '</div>' +
        '<div class="bchips">' + chips + '</div><small class="src">' + (bn ? 'জেলার সীমানা: বিবিএস (২০২০)' : 'District boundaries: BBS, 2020') + '</small></div></div>';
    }
    function bindMap() {
      var M = T.map; if (!M) return;
      var cap = $('#bcap'), base = cap ? cap.textContent : '';
      function on(gi, yes) {
        $$('#map [data-g="' + gi + '"]').forEach(function (el) { el.classList.toggle('hl', yes); });
        if (cap) cap.textContent = yes ? L(M.groups[gi].label) : base;
      }
      $$('#map [data-g]').forEach(function (el) {
        var gi = +el.getAttribute('data-g');
        ['mouseenter', 'focus'].forEach(function (ev) { el.addEventListener(ev, function () { on(gi, true); }); });
        ['mouseleave', 'blur'].forEach(function (ev) { el.addEventListener(ev, function () { on(gi, false); }); });
        el.addEventListener('touchstart', function () { $$('#map .hl').forEach(function (x) { x.classList.remove('hl'); }); on(gi, true); }, { passive: true });
      });
    }
    var tr = T.posts.filter(function (x) { return x.id === id && !x.soon; })[0];
    if (tr) {
      document.title = L(tr.title) + ' — ' + S.name;
      var meta = '<div class="pmeta">' + [['cal', fdate(tr.date) || tr.when], ['pin', tr.place], ['clock', readTxt(tr)]].filter(function (m) { return m[1]; }).map(function (m) { return '<span>' + ic(m[0]) + esc(m[1]) + '</span>'; }).join('') + '</div>';
      var figN = 0;
      var body = LA(tr.body).map(function (s) {
        s = String(s);
        if (s.indexOf('## ') === 0) return '<h2>' + esc(s.slice(3)) + '</h2>';
        if (s.indexOf('> ') === 0) return '<blockquote>' + ic('quote') + '<p>' + esc(s.slice(2)) + '</p></blockquote>';
        if (s.indexOf('img:') === 0) { var a = s.slice(4).split('|'); figN++; return '<figure class="pfig ' + (figN % 2 ? 'fr' : 'fl') + '">' + pic(a[0], a[1] || '', 'compass', '', 'sky') + (a[1] ? '<figcaption>' + esc(a[1]) + '</figcaption>' : '') + '</figure>'; }
        return '<p>' + esc(s) + '</p>';
      }).join('');
      var idx = T.posts.indexOf(tr), prev = T.posts[idx - 1], next = T.posts[idx + 1];
      var pn = function (t, dir) { return t ? '<a class="pn ' + dir + '" href="travel.html?p=' + esc(t.id) + '&lang=' + lang + '">' + (dir === 'p' ? ic('back') : '') + '<span><small>' + (dir === 'p' ? (lang === 'bn' ? 'আগের গল্প' : 'Previous story') : (lang === 'bn' ? 'পরের গল্প' : 'Next story')) + '</small>' + esc(L(t.title)) + '</span>' + (dir === 'n' ? ic('arrow') : '') + '</a>' : '<span></span>'; };
      var nPh = LA(tr.body).filter(function (x) { return String(x).indexOf('img:') === 0; }).length + (tr.photos ? tr.photos.length : 0);
      var grows = [[lang === 'bn' ? 'জায়গা' : 'Place', tr.place, 'pin'], [lang === 'bn' ? 'অঞ্চল' : 'Region', L(tr.region), 'compass'], [lang === 'bn' ? 'কখন' : 'When', fdate(tr.date) || tr.when, 'cal'], [lang === 'bn' ? 'পাঠের সময়' : 'Reading time', readTxt(tr), 'clock'], [lang === 'bn' ? 'ছবি' : 'Photos', nPh ? String(nPh) : '', 'camera']].filter(function (r) { return r[1]; });
      var glance = '<aside class="side tside"><div class="sgh">' + ic('compass') + ' ' + (lang === 'bn' ? 'এক নজরে' : 'At a glance') + '</div>' + grows.map(function (r) { return '<div>' + ib(r[2]) + '<span><small>' + esc(r[0]) + '</small>' + esc(r[1]) + '</span></div>'; }).join('') +
        '<div class="tmap"><a href="travel.html?lang=' + lang + '#map">' + ic('map') + '<span>' + (lang === 'bn' ? 'ভ্রমণের মানচিত্রে দেখুন' : 'See it on the travel map') + '</span>' + ic('arrow') + '</a></div></aside>';
      var others = T.posts.filter(function (x) { return x !== tr && !x.soon; });
      var rot = others.filter(function (x) { return T.posts.indexOf(x) > idx; }).concat(others.filter(function (x) { return T.posts.indexOf(x) < idx; })).slice(0, 3);
      var moreH = rot.length ? '<section class="tint"><div class="wrap">' + sh(lang === 'bn' ? 'আরও' : 'More', lang === 'bn' ? 'আরও <em>গল্প</em>' : 'More <em>stories</em>', '') + '<div class="cards c3">' + rot.map(card).join('') + '</div></div></section>' : '';
      $('#app').innerHTML = phead('compass', (lang === 'bn' ? 'ভ্রমণ · ' : 'Travel · ') + L(tr.region), L(tr.title), L(tr.summary), meta + '<div style="margin-top:18px">' + langSw + '</div>', '<a class="crumb" href="travel.html?lang=' + lang + '">' + ic('back') + ' ' + (lang === 'bn' ? 'সব গল্প' : 'All stories') + '</a>' + U.lensSwitch('travel'), ['pin', 'mountain']) +
        '<section><div class="wrap tpd"><article class="post' + cls + '"><div class="figure">' + pic(tr.cover, L(tr.title), tr.art || 'compass', '', tr.tone === undefined ? 'sky' : tr.tone) + '</div>' + body +
        (tr.photos && tr.photos.length ? '<div class="masonry pgal">' + tr.photos.map(function (f) { return '<div class="gi">' + pic(f, L(tr.title), 'camera') + '</div>'; }).join('') + '</div>' : '') +
        (tr.tags && tr.tags.length ? '<div class="tags" style="margin-top:30px">' + tags(tr.tags) + '</div>' : '') +
        ((tr.related && tr.related.length) ? '<div class="row" style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">' + tr.related.map(function (r) { return '<a class="btn pri sm" href="' + esc(r.href) + '">' + ic('flask') + ' ' + esc(L(r.label)) + '</a>'; }).join('') + '</div>' : '') +
        '<div class="bdnote">' + (lang === 'bn' ? 'ভ্রমণের মানচিত্র দেখুন' : 'See the travel map') + ': <a href="travel.html?lang=' + lang + '#map">' + (lang === 'bn' ? 'যেসব জায়গায় গিয়েছি' : 'Places I have been') + '</a></div>' +
        '<div class="pns">' + pn(prev, 'p') + pn(next, 'n') + '</div></article>' + glance + '</div></section>' + moreH;
    } else {
      document.body.classList.add('travel-index');
      var posts = T.posts, real = posts.filter(function (p) { return !p.soon; }), feat = real[0] || posts[0], rest = real.filter(function (p) { return p !== feat; });
      var places = []; posts.forEach(function (p) { if (p.place && places.indexOf(p.place) < 0) places.push(p.place); });
      $('#app').innerHTML = phead('compass', '', T.headline, L(T.intro), '<div style="margin-top:20px">' + langSw + '</div>', U.lensSwitch('travel'), ['pin', 'mountain'], ['compass', 'sky']) +
        '<section><div class="wrap">' + sh(lang === 'bn' ? 'সাম্প্রতিক' : 'Latest', lang === 'bn' ? 'সবচেয়ে নতুন <em>গল্প</em>' : 'The newest <em>story</em>', '') +
        '<a class="feat card lift rv" href="travel.html?p=' + esc(feat.id) + '&lang=' + lang + '"><div class="tw"><div class="thumb">' + pic(feat.cover, L(feat.title), feat.art || 'compass', '', feat.tone === undefined ? 'sky' : feat.tone) + '</div>' + (feat.soon ? '<span class="ribbon cur">' + ic('clock') + (lang === 'bn' ? 'শিগগিরই আসছে' : 'Story coming soon') + '</span>' : '') + '</div><div class="cb' + cls + '"><span class="chip">' + ic('pin') + esc(feat.place || L(feat.region)) + '</span><span class="meta">' + [fdate(feat.date) || feat.when, L(feat.region), readTxt(feat)].filter(Boolean).map(esc).join(' · ') + '</span><h3>' + esc(L(feat.title)) + '</h3><p>' + esc(L(feat.summary)) + '</p><div class="tags">' + tags(feat.tags) + '</div><span class="btn pri sm">' + (lang === 'bn' ? 'গল্পটি পড়ুন' : 'Read the story') + ' ' + ic('arrow') + '</span></div></a>' +
        (rest.length ? '<div class="cards c3" style="margin-top:34px">' + rest.map(card).join('') + '</div>' : '') + '</div></section>' +
        '<section class="tint"><div class="wrap">' + sh(lang === 'bn' ? 'পথচলা' : 'Journeys', lang === 'bn' ? 'যেসব জায়গায় <em>গিয়েছি</em>' : 'Places I have <em>been</em>', '') +
        travelMap() + '</div></section>' +
        U.band('New stories are on the way', 'I add a post after every trip, in English and in Bangla. In the meantime, the photography gallery has frames from many of these places.', '<a class="btn pri" href="photography.html">' + ic('camera') + ' Open the gallery</a>' + (S.links.instagram ? '<a class="btn" target="_blank" rel="noopener" href="' + esc(S.links.instagram) + '">' + ic('insta') + ' Instagram</a>' : ''));
    }
    if (document.body.classList.contains('travel-index')) bindMap();
    $$('#lang button').forEach(function (b) { b.addEventListener('click', function () { var u = new URL(location.href); u.searchParams.set('lang', b.dataset.l); location.href = u.toString(); }); });
  }

  /* ---------- Contact ---------- */
  function contact() {
    var C = S.contact;
    $('#app').innerHTML = phead('mail', C.kicker, C.headline, C.text, '', '', ['send', 'pin']) +
      '<section class="csec"><div class="wrap ct"><div class="ccol">' +
      '<div class="ccard rv">' + cont('', 4) + '<h3>Say hello</h3><div class="crow"><a class="cm" href="mailto:' + esc(S.email) + '">' + ib('mail', '', '') + '<span><small>Email</small>' + esc(S.email) + '</span></a><button class="cp" id="cpm" type="button" aria-label="Copy email">' + ic('copy') + '</button></div>' +
      '<div class="crow">' + ib('pin', 'gold', '') + '<span><small>Based in</small>' + esc(S.location) + '</span></div>' +
      '<div class="crow">' + ib('clock', 'sky', '') + '<span><small>Reply time</small>Usually within a few days</span></div></div>' +
      '<h4 class="bh rv" style="margin-top:28px">What would you like to talk about?</h4><div class="topics rv">' + C.topics.map(function (t, i) { return '<button type="button" class="tp' + (i ? '' : ' on') + '" data-k="' + esc(t.key) + '">' + ib(t.icon, ['', 'gold', 'sky'][i % 3], '') + '<span><b>' + esc(t.key) + '</b><small>' + esc(t.text) + '</small></span></button>'; }).join('') + '</div>' +
      '<h4 class="bh rv" style="margin-top:28px">Find me elsewhere</h4><div class="sl rv">' + U.SOC.filter(function (s) { return S.links[s[0]]; }).map(function (s) { return '<a href="' + esc(S.links[s[0]]) + '" target="_blank" rel="noopener">' + ic(s[2]) + s[1] + '</a>'; }).join('') + '</div>' + (S.cv ? '<div class="rv" style="margin-top:20px">' + U.cvBtn('pri') + '</div>' : '') + '</div>' +
      '<form class="f rv" id="cf"><div class="fplane">' + pic('assets/visuals/contact-paper-plane.webp', '', 'plane') + '</div><h3>Send a message</h3><p class="fs">' + (S.formKey ? 'Write your message below and it will reach my inbox directly. I usually reply within a few days.' : 'Fill in the form and your email app will open with the message ready to send.') + '</p>' +
      '<label>Your name<span class="fi">' + ic('user') + '<input name="name" required autocomplete="name" placeholder="Your full name"></span></label>' +
      '<label>Your email<span class="fi">' + ic('mail') + '<input name="email" type="email" required autocomplete="email" placeholder="you@example.com"></span></label>' +
      '<label>What is this about?<span class="fi">' + ic('target') + '<select name="category" id="cat">' + C.topics.map(function (t) { return '<option>' + esc(t.key) + '</option>'; }).join('') + '</select></span></label>' +
      '<label>Message<span class="fi ta">' + ic('news') + '<textarea name="message" required placeholder="Write your message here"></textarea></span></label><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0" aria-hidden="true"><button class="btn pri" type="submit">' + ic('send') + ' Send message</button><div class="fm" id="fm"></div></form></div></section>';
    $$('.tp').forEach(function (b) { b.addEventListener('click', function () { $$('.tp').forEach(function (x) { x.classList.toggle('on', x === b); }); $('#cat').value = b.dataset.k; }); });
    $('#cat').addEventListener('change', function () { var v = this.value; $$('.tp').forEach(function (x) { x.classList.toggle('on', x.dataset.k === v); }); });
    $('#cpm').addEventListener('click', function () { var b = this; (navigator.clipboard ? navigator.clipboard.writeText(S.email) : Promise.reject()).then(function () { b.innerHTML = ic('check'); b.classList.add('ok'); setTimeout(function () { b.innerHTML = ic('copy'); b.classList.remove('ok'); }, 1800); }, function () { location.href = 'mailto:' + S.email; }); });
    $('#cf').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; });
      var fm = $('#fm');
      if (S.formKey) {
        if (d.botcheck) return;
        var bt = f.querySelector('button[type=submit]'); bt.disabled = true;
        fm.className = 'fm'; fm.textContent = 'Sending…';
        var payload = { access_key: S.formKey, subject: '[Portfolio] ' + d.category + ' — from ' + d.name, from_name: 'Portfolio website', name: d.name, email: d.email, category: d.category, message: d.message, botcheck: '' };
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (!j || !j.success) throw 0; fm.className = 'fm ok'; fm.textContent = 'Thank you, your message has been sent. I will reply soon.'; f.reset(); $('#cat').value = $$('.tp.on')[0] ? $$('.tp.on')[0].dataset.k : $('#cat').value; })
          .catch(function () { fm.className = 'fm er'; fm.innerHTML = 'Sorry, the message could not be sent. Please email me directly at <a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>.'; })
          .then(function () { bt.disabled = false; });
      } else {
        location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('[' + d.category + '] from ' + d.name) + '&body=' + encodeURIComponent(d.message + '\n\n— ' + d.name + ' (' + d.email + ')');
        fm.className = 'fm ok'; fm.textContent = 'Opening your email app…';
      }
    });
  }

  U.pages.photography = photography; U.pages.travel = travel; U.pages.contact = contact;
})();

