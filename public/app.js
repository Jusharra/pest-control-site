(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.DATA, P = window.PAGES;
  const href = (u) => (P ? '#' + u.replace(/^\/|\/$/g, '').replace(/\//g, '--') : u);
  let timer;

  function start() {
    clearInterval(timer);

    // House: tap a room, the light goes on and whatever was hiding makes a run for it.
    const house = $('.house');
    if (house) {
      const rooms = $$('.room', house), panel = $('.panel');
      let used = false, n = 0;
      const show = (g) => {
        const d = D[g.dataset.i];
        if (!used) rooms.forEach((r) => r.classList.remove('on'));
        g.classList.remove('on'); void g.getBoundingClientRect(); g.classList.add('on');
        $('h2', panel).textContent = `${d.where}: ${d.pest.toLowerCase()}`;
        $('.sign', panel).textContent = d.line;
        $('.go', panel).href = href(g.dataset.href);
      };
      panel.setAttribute('aria-live', 'off');
      const pick = (g) => { used = true; clearInterval(timer); panel.setAttribute('aria-live', 'polite'); show(g); };
      rooms.forEach((g) => {
        g.addEventListener('click', () => pick(g));
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } });
      });
      const order = [3, 0, 6, 2, 5, 1, 7, 4];
      show(rooms[order[0]]);
      if (!still) timer = setInterval(() => { if (!document.hidden) show(rooms[order[++n % order.length]]); }, 3400);
    }

    // Street: one house per neighborhood.
    const plots = $$('.plot');
    plots.forEach((b) => b.addEventListener('click', () => {
      plots.forEach((x) => x.setAttribute('aria-pressed', x === b));
      const p = $('.panel'), d = b.dataset;
      $('h2', p).textContent = `${d.name}: ${d.pest.toLowerCase()}`; $('.sign', p).textContent = d.note; $('.go', p).href = href(d.href);
    }));

    // "What are you noticing?"
    const chips = $$('.chips button'), ans = $('.answer');
    chips.forEach((b) => b.addEventListener('click', () => {
      chips.forEach((x) => x.setAttribute('aria-pressed', x === b));
      const d = D[b.dataset.s];
      ans.style.setProperty('--c', d.color); $('use', ans).setAttribute('href', '#b-' + d.art);
      $('h3', ans).textContent = d.pest; $('p', ans).textContent = d.where || b.dataset.s === 'bee-removal' ? 'Most likely' : 'Sounds like'; $('.line', ans).textContent = d.intro;
      const a = $('.go', ans); a.textContent = d.name; a.href = href(`/services/${b.dataset.s}/`);
      ans.classList.remove('in'); void ans.offsetWidth; ans.classList.add('in');
    }));

    // Sign checklist on service pages.
    const ticks = $$('.ticks input'), tally = $('.tally');
    const count = () => {
      const n = ticks.filter((t) => t.checked).length;
      $$('.meter .bug', tally).forEach((b, i) => b.classList.toggle('on', i < n));
      $('h3', tally).textContent = n ? `${n} ${n === 1 ? tally.dataset.one : tally.dataset.many}` : 'Nothing ticked yet';
      $('p', tally).textContent = n ? 'Read these out when you call, so we connect you with the right company.' : 'Even one is worth a call. Tick any that fit and read them out when you ring.';
    };
    ticks.forEach((t) => t.addEventListener('change', count));
    if (tally) count();

    // City finder: matches city or neighborhood names.
    const q = $('#cityq');
    if (q) q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase(), rows = $$('.cities li[data-q]');
      let hits = 0;
      rows.forEach((r) => { const ok = r.dataset.q.includes(v); r.hidden = !ok; hits += ok; });
      $('.cities .none').hidden = hits > 0;
    });

    const t = $('.trail'); if (t) ants(t);
    bar();
  }

  // A line of ants that breaks up around the pointer, then closes again.
  function ants(box) {
    const N = Math.max(8, Math.min(20, Math.round(box.clientWidth / 62)));
    box.innerHTML = '<svg viewBox="0 0 100 100" overflow="visible"><use href="#b-ant"/></svg>'.repeat(N);
    const els = [...box.children], off = els.map(() => [0, 0]);
    let mx = -999, my = -999, seen = true, last = 0, d = 0;
    const move = (e) => { const r = box.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
    box.addEventListener('pointerleave', () => { mx = my = -999; });
    const y = (x) => 46 + Math.sin(x / 90) * 17 + Math.sin(x / 37) * 5;
    const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }); io.observe(box);
    const frame = (now) => {
      if (!box.isConnected) { io.disconnect(); return; }
      if (seen) {
        d += Math.min(now - last, 50) * .055;
        const W = box.clientWidth + 80, gap = W / N;
        els.forEach((el, i) => {
          const x = ((d + i * gap + (i % 3) * 9) % W) - 40, by = y(x), o = off[i];
          const dx = x + o[0] - mx, dy = by + o[1] - my, near = Math.hypot(dx, dy);
          if (near < 80) { const k = (80 - near) / 80 * 9; o[0] += dx / (near || 1) * k; o[1] += dy / (near || 1) * k; }
          o[0] *= .94; o[1] *= .94;
          const a = Math.atan2(y(x + 4) - by, 4) * 57.3 + 90 + o[1] * 1.6;
          el.style.transform = `translate(${x + o[0] - 15}px,${by + o[1] - 15}px) rotate(${a}deg)`;
        });
      }
      last = now;
      if (!still) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // The big bug on a service page leans toward the pointer.
  if (!still) addEventListener('pointermove', (e) => {
    const b = $('.big'); if (b) b.style.transform = `translate(${(e.clientX / innerWidth - .5) * 26}px,${(e.clientY / innerHeight - .5) * 20}px)`;
  }, { passive: true });

  // Phone call bar shows once the first call button has scrolled away.
  const bar = () => { const b = $('.bar'), c = $('main .call'); if (b && c) b.classList.toggle('up', c.getBoundingClientRect().bottom < 60); };
  addEventListener('scroll', bar, { passive: true });

  // Section links inside a page, and the single-file preview's page switching.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (P && P[id]) {
      e.preventDefault();
      if (id !== now) { try { history.pushState(null, '', '#' + id); } catch { /* frame may refuse */ } }
      open(id, a.dataset.at); return;
    }
    const to = document.getElementById(id);
    if (to && P) { e.preventDefault(); to.scrollIntoView(); }
  });
  let now = 'home';
  function open(id, at) {
    const swap = id !== now; now = id;
    const go = () => {
      if (swap) { $('#app').innerHTML = P[id].h; start(); }
      const to = at && document.getElementById(at);
      if (to) to.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
    };
    if (swap && document.startViewTransition && !still) document.startViewTransition(go).ready.catch(() => {}); else go();
  }
  if (P) {
    const route = () => { const id = location.hash.slice(1) || 'home'; if (P[id] && id !== now) open(id); };
    addEventListener('hashchange', route); addEventListener('popstate', route); route();
  }
  start();
})();
