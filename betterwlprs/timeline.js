/* BetterWLPRS — timeline. GSAP core only (single viewport, nothing scrolls).
 *
 * Barba.js: remove nothing, auto-init is skipped when window.barba exists. Use:
 *   barba.init({ views: [{ namespace: 'timeline',
 *     afterEnter: ({ next }) => BetterWLPRSTimeline.init(next.container),
 *     beforeLeave: () => BetterWLPRSTimeline.destroy() }] });
 *
 * Data:
 *   data-source="gallery" → loadWallpapers() from netlify-wallpapers.js
 *   data-json="wlprs.json" → fetch URL
 *   else → <script id="wlprs-data"> JSON
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = d => (RM ? 0.01 : d);
  const LABEL = { static: 'Static', video: 'Video', movie: 'Movie' };
  const MAX_PER_GAME = 10;
  const isVid = it => it.type === 'video' || /\.(mp4|webm)(\?|$)/i.test(it.src || it.master || '');
  let inst = null;

  function slugify(s) {
    return String(s || 'unknown').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'unknown';
  }

  /* Parse dates from capture filenames: 2025.10.02 / 2025-11-27 / 20251002 */
  function parseDateFromName(raw) {
    const s = decodeURIComponent(String(raw || ''));
    let m = s.match(/(20\d{2})[.\-_/](\d{2})[.\-_/](\d{2})(?:[ T_\-](\d{2})[.\-:](\d{2})[.\-:]?(\d{2})?)?/);
    if (m) {
      const iso = `${m[1]}-${m[2]}-${m[3]}T${m[4] || '12'}:${m[5] || '00'}:${m[6] || '00'}Z`;
      const d = new Date(iso);
      if (!isNaN(d)) return d.toISOString();
    }
    m = s.match(/(20\d{2})(\d{2})(\d{2})/);
    if (m) {
      const d = new Date(`${m[1]}-${m[2]}-${m[3]}T12:00:00Z`);
      if (!isNaN(d)) return d.toISOString();
    }
    return null;
  }

  function displaySrc(master, type) {
    if (type === 'video' || /\.(mp4|webm|gif)(\?|$)/i.test(master)) return master;
    if (window.BetterMedia && typeof BetterMedia.attrs === 'function') {
      try {
        const a = BetterMedia.attrs(master, 'view');
        if (a && a.src) return a.src;
      } catch (e) {}
    }
    return master;
  }

  /** Map gallery catalog item → timeline item */
  function fromGallery(item, i) {
    const master = item.src || '';
    const file = decodeURIComponent((master.split('/').pop() || '').split('?')[0]);
    const gameDisplay = item.game || item.title || 'Unknown';
    const gameKey = slugify(gameDisplay);
    let type = 'static';
    if (item.media === 'movie') type = 'movie';
    else if (item.type === 'video' || /\.(mp4|webm)(\?|$)/i.test(master)) type = 'video';
    const createdAt = parseDateFromName(file)
      || parseDateFromName(item.title)
      || new Date(Date.now() - i * 36e5).toISOString();
    return {
      id: `${gameKey}-${i}-${file.slice(0, 48)}`,
      title: item.title || gameDisplay,
      gameKey,
      gameDisplay,
      type,
      master,
      src: displaySrc(master, type),
      createdAt,
      moods: item.moods || [],
    };
  }

  /* ——— Demo placeholder (only used when a file fails to load) ——— */
  function placeholder(it) {
    let h = 0, n = 0;
    for (const c of it.gameKey) h = (h * 31 + c.charCodeAt(0)) % 360;
    for (const c of it.id) n = (n * 17 + c.charCodeAt(0)) % 97;
    const hue = Math.round((h + n * 0.6) % 360), x = (20 + (n % 60)) * 16;
    const move = isVid(it) ? `<animate attributeName="cx" values="${x};${x + 160};${x}" dur="9s" repeatCount="indefinite"/>` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="hsl(${hue},22%,13%)"/><circle cx="${x}" cy="${260 + (n % 120)}" r="${130 + (n % 60)}" fill="hsl(${hue},40%,62%)" opacity=".85">${move}</circle><path d="M0 640L300 470 560 600 880 400 1200 590 1600 440V900H0Z" fill="hsl(${hue},20%,9%)"/><path d="M0 760L420 620 800 740 1160 640 1600 760V900H0Z" fill="hsl(${hue},18%,6%)"/><text x="80" y="840" fill="#fff" fill-opacity=".5" font-family="sans-serif" font-size="34">${esc(it.gameDisplay)} / ${esc(it.title)}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* Sequence = type filter, then newest max-10 per gameKey (data is already sorted DESC) */
  function buildSeq(all, filter) {
    const per = {};
    return all
      .filter(it => filter === 'all' || it.type === filter)
      .filter(it => (per[it.gameKey] = (per[it.gameKey] || 0) + 1) <= MAX_PER_GAME);
  }

  async function loadData(sec, root) {
    if (sec.dataset.source === 'gallery') {
      if (typeof loadWallpapers !== 'function') throw new Error('loadWallpapers() missing — include netlify-wallpapers.js');
      const catalog = await loadWallpapers();
      return catalog.map(fromGallery);
    }
    if (sec.dataset.json) return await (await fetch(sec.dataset.json)).json();
    const el = $('#wlprs-data', root);
    if (!el) throw new Error('no timeline data source');
    return JSON.parse(el.textContent);
  }

  /* Prefer a Kingdom Come II videowlpr as first paint (trimmed cut if present). */
  const OPENER_HINTS = [
    /trimmed-107/i,
    /17\.02\.17\.01\s*trimmed/i,
    /Kingdom Come.*17\.02\.17\.01/i,
    /Kingdom Come.*Deliverance/i,
  ];
  function promoteOpener(data) {
    const score = (it) => {
      if (it.type !== 'video') return 0;
      const hay = `${it.title || ''} ${it.master || ''} ${it.src || ''} ${it.gameDisplay || ''}`;
      if (!/kingdom\s*come/i.test(hay)) return 0;
      for (let i = 0; i < OPENER_HINTS.length; i++) if (OPENER_HINTS[i].test(hay)) return 100 - i;
      return 10;
    };
    let best = -1, bestScore = 0;
    for (let i = 0; i < data.length; i++) {
      const s = score(data[i]);
      if (s > bestScore) { bestScore = s; best = i; }
    }
    if (best <= 0) return data;
    const out = data.slice();
    out.unshift(out.splice(best, 1)[0]);
    return out;
  }

  async function init(root = document) {
    destroy();
    const sec = $('[data-timeline]', root);
    if (!sec) return;
    let data;
    try {
      data = await loadData(sec, root);
    } catch (e) { return console.warn('[timeline] could not read data', e); }
    data = promoteOpener(data.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    inst = create(sec, data);
  }
  function destroy() { inst && inst.destroy(); inst = null; }

  function create(sec, all) {
    const ac = new AbortController();
    const on = (t, ev, fn, o = {}) => t.addEventListener(ev, fn, { ...o, signal: ac.signal });
    const stage = $('.tl__stage', sec), ambient = $('.tl__ambient', sec), track = $('.tl__track', sec),
      ruler = $('.tl__ruler', sec), head = $('.tl__head', sec), label = $('.tl__label', sec), lb = $('.tl__lightbox', sec);
    const nav = $('.filters'), bar = nav && $('.filters__bar', nav), btns = nav ? [...nav.querySelectorAll('[data-filter]')] : [];

    let seq = [], ticks = [], fx = [], layers = [], cur = null;
    let active = -1, tok = 0, timer, wt, filter = 'all', busy = false;
    let step = 0, x0 = 0, target = 0, hover = null, dragging = false, dirty = true;
    const cache = new Map();                                   // id → built slot (reuse on scrub-back)
    const inflight = new Map();
    const st = { pos: 0 };                                   // float index; 0 = newest
    const setHead = gsap.quickSetter(head, 'x', 'px');
    const goPos = gsap.quickTo(st, 'pos', { duration: T(0.22), ease: 'power3.out', onUpdate: onPos });

    /* ——— Media + ambient ——— */
    function paint(s) {                                      // cover-fit the media into the tiny canvas
      const m = s.m, mw = s.vid ? m.videoWidth : m.naturalWidth, mh = s.vid ? m.videoHeight : m.naturalHeight;
      if (!mw) return;
      const c = s.amb, car = c.width / c.height;
      let sw = mw, sh = mh;
      if (mw / mh > car) sw = mh * car; else sh = mw / car;
      try { c.getContext('2d').drawImage(m, (mw - sw) / 2, (mh - sh) / 2, sw, sh, 0, 0, c.width, c.height); } catch (e) {}
    }

    function loadMedia(vid, src) {
      return new Promise(res => {
        const m = document.createElement(vid ? 'video' : 'img');
        m.className = 'media';
        if (vid) {
          m.muted = m.loop = m.playsInline = true;
          m.setAttribute('playsinline', '');
          m.preload = 'auto';
        } else {
          m.decoding = 'async';
          m.loading = 'eager';
        }
        const done = () => res(m);
        m.addEventListener(vid ? 'loadeddata' : 'load', done, { once: true });
        m.addEventListener('error', () => res(null), { once: true });
        setTimeout(() => res(m.src ? m : null), vid ? 5000 : 3500);
        m.src = src;
      });
    }

    async function build(it) {
      if (cache.has(it.id)) return cache.get(it.id);
      if (inflight.has(it.id)) return inflight.get(it.id);
      const job = (async () => {
        const s = { item: it, frame: document.createElement('div'), amb: document.createElement('canvas') };
        s.frame.className = 'frame'; s.amb.className = 'amb';
        s.amb.width = 64; s.amb.height = Math.max(24, Math.round(64 * innerHeight / innerWidth));
        const primary = it.src || it.master;
        const m = (await loadMedia(isVid(it), primary))
          || (it.master && it.master !== primary ? await loadMedia(isVid(it), it.master) : null)
          || (await loadMedia(false, placeholder(it)));
        if (!m) return null;
        m.alt = it.title;
        s.m = m; s.vid = m.tagName === 'VIDEO';
        s.ar = (s.vid ? m.videoWidth / m.videoHeight : m.naturalWidth / m.naturalHeight) || 16 / 9;
        s.frame.style.setProperty('--ar', s.ar);
        s.frame.append(m);
        gsap.set([s.frame, s.amb], { autoAlpha: 0 });
        cache.set(it.id, s);
        inflight.delete(it.id);
        return s;
      })();
      inflight.set(it.id, job);
      return job;
    }

    function prefetchAround(i) {
      for (let j = i - 2; j <= i + 2; j++) {
        const n = seq[j];
        if (!n || cache.has(n.id) || inflight.has(n.id)) continue;
        if (isVid(n)) {
          // warm HTTP cache without attaching to DOM
          fetch(n.src, { mode: 'no-cors', credentials: 'omit' }).catch(() => {});
        } else if (window.BetterMedia && n.master) {
          BetterMedia.prefetch(n.master, 'view');
        } else {
          const img = new Image(); img.decoding = 'async'; img.src = n.src;
        }
      }
    }

    /* ——— Activate / crossfade (hero + ambient together) ——— */
    function setLabel(it, i) {
      label.innerHTML = `<span>${esc(it.gameDisplay)}</span><i></i><span>${LABEL[it.type] || esc(it.type)}</span><i></i><span class="num">${i + 1}/${seq.length}</span>`;
      track.setAttribute('aria-valuenow', i + 1); track.setAttribute('aria-valuetext', `${it.gameDisplay}, ${i + 1} of ${seq.length}`);
    }
    function activate(i) {
      const dir = active < 0 ? 0 : Math.sign(i - active);
      active = i;
      const it = seq[i];
      setLabel(it, i);
      prefetchAround(i);
      clearTimeout(timer);
      // shorter settle while scrubbing; instant on first paint
      timer = setTimeout(() => show(it, dir), dir ? 28 : 0);
    }
    async function show(it, dir) {
      const my = ++tok, s = await build(it);
      if (my !== tok || !s) return;                            // superseded while loading
      const old = layers; layers = [s]; cur = s;
      if (!s.frame.isConnected) stage.append(s.frame);
      if (!s.amb.isConnected) ambient.append(s.amb);
      paint(s);
      const dx = dir * 22;
      const inD = T(dir ? 0.28 : 0.55);
      gsap.killTweensOf([s.frame, s.amb]);
      gsap.fromTo(s.frame, { autoAlpha: 0, x: RM ? 0 : dx, scale: RM ? 1 : dir ? 1.008 : 1.02 }, { autoAlpha: 1, x: 0, scale: 1, duration: inD, ease: 'power3.out' });
      gsap.fromTo(s.amb, { opacity: 0 }, { opacity: 1, duration: T(dir ? 0.35 : 0.7), ease: 'power2.out' });
      if (s.vid && !RM) { s.m.currentTime = 0; s.m.play().catch(() => {}); }
      old.forEach(o => {
        if (o === s) return;
        o.vid && o.m.pause();
        gsap.killTweensOf([o.frame, o.amb]);
        gsap.to(o.frame, { autoAlpha: 0, x: -dx * 0.5, scale: 0.995, duration: T(0.22), ease: 'power2.inOut', onComplete: () => { if (o.frame.parentNode && o !== cur) o.frame.remove(); } });
        gsap.to(o.amb, { opacity: 0, duration: T(0.28), ease: 'power2.out', onComplete: () => { if (o.amb.parentNode && o !== cur) o.amb.remove(); } });
      });
      prefetchAround(active);
    }

    /* ——— Ruler ——— */
    function renderTicks() {
      const k = d => d.slice(0, 7);
      ruler.replaceChildren();
      ticks = seq.map((it, i) => {
        const t = document.createElement('i'); t.className = 'tick';
        if (!seq[i - 1] || k(seq[i - 1].createdAt) !== k(it.createdAt)) t.classList.add('tick--m');   // month boundary
        ruler.append(t); return t;
      });
      fx = ticks.map(t => ({ s: gsap.quickSetter(t, 'scaleY'), o: gsap.quickSetter(t, 'opacity') }));
      track.setAttribute('aria-valuemax', seq.length);
    }
    function layout() {
      const n = seq.length, w = track.clientWidth;
      step = n > 1 ? clamp((w - 48) / (n - 1), 5, 40) : 0;
      x0 = (w - step * (n - 1)) / 2;
      ticks.forEach((t, i) => (t.style.left = x0 + i * step + 'px'));
      dirty = true;
    }
    const f = d => Math.exp(-d * d / 1.6);
    function updateTicks() {                                   // magnetic emphasis around playhead + cursor
      dirty = false;
      ticks.forEach((_, i) => {
        const e = Math.min(1, f(i - st.pos) + (hover == null ? 0 : 0.5 * f(i - hover)));
        fx[i].s(1 + 1.1 * e); fx[i].o(0.28 + 0.72 * e);
      });
      setHead(x0 + st.pos * step);
    }
    function onPos() {
      dirty = true;
      const i = Math.round(st.pos);
      if (seq.length && i !== active) activate(i);
    }
    const goTo = i => { target = clamp(i, 0, seq.length - 1); goPos(target); };
    const snap = () => { target = Math.round(target); goPos(target); };   // soft snap

    let last = 0;
    const tick = time => {
      if (cur && cur.vid && time - last > 0.1) { last = time; paint(cur); }   // keep ambient in sync with video
      if (dirty) updateTicks();
    };
    gsap.ticker.add(tick);

    /* ——— Input: drag / click / wheel / keys ——— */
    const idxAt = e => step ? clamp((e.clientX - track.getBoundingClientRect().left - x0) / step, 0, seq.length - 1) : 0;
    const move = e => { target = idxAt(e); goPos(target); };
    const end = () => { if (!dragging) return; dragging = false; track.classList.remove('is-drag'); snap(); };
    on(track, 'pointerdown', e => { if (busy) return; dragging = true; track.setPointerCapture(e.pointerId); track.classList.add('is-drag'); move(e); });
    on(track, 'pointermove', e => { hover = idxAt(e); dirty = true; if (dragging) move(e); });
    on(track, 'pointerup', end); on(track, 'pointercancel', end);
    on(track, 'pointerleave', () => { if (!dragging) { hover = null; dirty = true; } });
    on(sec, 'wheel', e => {
      e.preventDefault();
      if (busy || lb.hidden === false) return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      target = clamp(target + d * 0.012, 0, seq.length - 1); goPos(target);
      clearTimeout(wt); wt = setTimeout(snap, 140);
    }, { passive: false });
    on(document, 'keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') return closeLB();
      if (e.key === 'Enter' && document.activeElement === stage) return openLB();
      const k = { ArrowLeft: () => goTo(active - 1), ArrowRight: () => goTo(active + 1), Home: () => goTo(0), End: () => goTo(seq.length - 1) }[e.key];
      if (k && lb.hidden && !busy) { e.preventDefault(); k(); }
    });
    on(track, 'focus', () => { hover = st.pos; dirty = true; });
    on(track, 'blur', () => { hover = null; dirty = true; });
    const ro = new ResizeObserver(() => { layout(); const b = btns.find(x => x.dataset.filter === filter); b && moveBar(b, false); });
    ro.observe(track);

    /* ——— Filters ——— */
    function moveBar(b, anim = true) { bar && gsap.to(bar, { x: b.offsetLeft, width: b.offsetWidth, duration: anim ? T(0.5) : 0, ease: 'power3.out' }); }
    async function setFilter(fl, btn) {
      if (fl === filter || busy) return;
      filter = fl; busy = true;
      btns.forEach(b => b.setAttribute('aria-pressed', b === btn)); moveBar(btn);
      const keep = seq[active];
      await new Promise(r => gsap.to(ruler, { opacity: 0, y: 8, duration: T(0.22), ease: 'power2.in', onComplete: r }));
      seq = buildSeq(all, fl);
      renderTicks(); layout();
      if (!seq.length) {
        tok++; label.textContent = 'Nothing here yet'; active = -1;
        layers.forEach(l => { l.vid && l.m.pause(); gsap.to([l.frame, l.amb], { autoAlpha: 0, duration: T(0.4), onComplete: () => { l.frame.remove(); l.amb.remove(); } }); });
        layers = []; cur = null;
      } else {
        const ni = seq.findIndex(x => keep && x.id === keep.id), same = ni >= 0, at = same ? ni : 0;
        st.pos = target = at; goPos(at); dirty = true;
        if (same) { active = at; setLabel(seq[at], at); } else { active = -1; activate(0); }
      }
      gsap.fromTo(ruler, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: T(0.45), ease: 'power3.out' });
      busy = false;
    }
    btns.forEach(b => on(b, 'click', () => setFilter(b.dataset.filter, b)));

    /* ——— Lightbox ——— */
    function openLB() {
      if (!cur) return;
      const c = cur.m.cloneNode(); c.className = 'lb__media';
      if (cur.vid) { c.muted = c.loop = c.playsInline = true; c.play().catch(() => {}); cur.m.pause(); }
      const cap = document.createElement('p'); cap.className = 'lb__cap';
      cap.textContent = cur.item.title;
      if ((cur.item.moods || []).length) { const m = document.createElement('span'); m.textContent = cur.item.moods.join(', '); cap.append(m); }
      lb.replaceChildren(c, cap); lb.hidden = false;
      gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: T(0.35) });
    }
    function closeLB() {
      if (lb.hidden) return;
      gsap.to(lb, { opacity: 0, duration: T(0.25), onComplete: () => { lb.hidden = true; lb.replaceChildren(); cur && cur.vid && !RM && cur.m.play().catch(() => {}); } });
    }
    on(stage, 'click', openLB); on(lb, 'click', closeLB);

    /* ——— Start ——— */
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === 'all'));
    btns[0] && document.fonts && document.fonts.ready.then(() => moveBar(btns[0], false));
    btns[0] && moveBar(btns[0], false);
    seq = buildSeq(all, 'all');
    renderTicks(); layout();
    if (seq.length) activate(0);
    gsap.from(ruler, { opacity: 0, y: 10, duration: T(0.9), delay: 0.25, ease: 'power3.out' });

    return {
      destroy() {
        ac.abort(); ro.disconnect(); gsap.ticker.remove(tick); clearTimeout(timer); clearTimeout(wt);
        gsap.killTweensOf([st, ruler, bar, lb, ...layers.flatMap(l => [l.frame, l.amb])]);
        layers.forEach(l => l.vid && l.m.pause());
        cache.forEach(s => { s.vid && s.m.pause(); s.frame.remove(); s.amb.remove(); });
        cache.clear(); inflight.clear();
      },
    };
  }

  window.BetterWLPRSTimeline = { init, destroy };
  if (!window.barba) {
    if (document.readyState !== 'loading') init();
    else document.addEventListener('DOMContentLoaded', () => init());
  }
})();
