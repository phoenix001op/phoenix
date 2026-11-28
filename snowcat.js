// Snow cat: walks slowly around the screen edges. Drag it and drop it near any corner.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    .snowcat { position: fixed; left: 0; top: 0; width: 62px; height: 46px; z-index: 9999;
      cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,.5)); will-change: transform; }
    .snowcat.held { cursor: grabbing; }
    @media (max-width: 600px) { .snowcat { width: 50px; height: 37px; } }
    .snowcat svg { display: block; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
    .snowcat .leg { transform-box: view-box; animation: cat-step 1.2s ease-in-out infinite; }
    .snowcat .l1 { transform-origin: 28px 48px; }
    .snowcat .l2 { transform-origin: 36px 48px; animation-delay: -.6s; }
    .snowcat .l3 { transform-origin: 60px 48px; animation-delay: -.9s; }
    .snowcat .l4 { transform-origin: 68px 48px; animation-delay: -.3s; }
    .snowcat .body { animation: cat-bob .6s ease-in-out infinite; }
    .snowcat .tail { transform-origin: 22px 42px; animation: cat-tail 2.4s ease-in-out infinite alternate; }
    .snowcat .head { transform-origin: 70px 40px; animation: cat-head 1.2s ease-in-out infinite; }
    .snowcat .eye { transform-box: fill-box; transform-origin: center; animation: cat-blink 4s infinite; }
    .snowcat.resting .leg, .snowcat.resting .body, .snowcat.resting .head { animation-play-state: paused; }
    .snowcat.held .leg { animation: cat-dangle .45s ease-in-out infinite alternate; }
    @keyframes cat-step {
      0% { transform: rotate(22deg); }
      50% { transform: rotate(-22deg); }
      75% { transform: translateY(-5px) rotate(0); }
      100% { transform: rotate(22deg); }
    }
    @keyframes cat-bob { 50% { transform: translateY(-2px); } }
    @keyframes cat-tail { from { transform: rotate(-14deg); } to { transform: rotate(16deg); } }
    @keyframes cat-head { 50% { transform: translateY(1.5px) rotate(3deg); } }
    @keyframes cat-blink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(.1); } }
    @keyframes cat-dangle { from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }`;

  const leg = (cls, x, fill) =>
    `<path class="leg ${cls}" d="M${x} 48V66h6" fill="none" stroke="${fill}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cat = document.createElement('div');
  cat.className = 'snowcat';
  cat.title = 'Drag me to a corner';
  cat.setAttribute('aria-hidden', 'true');
  cat.innerHTML = `<svg viewBox="0 0 100 74">
    ${leg('l2', 36, '#c5dbec')}${leg('l4', 68, '#c5dbec')}
    <g class="body">
      <path class="tail" d="M24 43C4 40 3 22 14 13" fill="none" stroke="#f6fbff" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="47" cy="45" rx="28" ry="15" fill="#f6fbff"/>
    </g>
    ${leg('l1', 28, '#f6fbff')}${leg('l3', 60, '#f6fbff')}
    <g class="body"><g class="head">
      <path d="M62 24L63 5L76 17ZM80 17L93 6L93 26Z" fill="#f6fbff"/>
      <path d="M65 19L66 11L72 17ZM83 17L90 12L90 21Z" fill="#f5b5c4"/>
      <circle cx="77" cy="31" r="18" fill="#f6fbff"/>
      <ellipse class="eye" cx="73" cy="29" rx="2.6" ry="3.6" fill="#1d4e73"/><ellipse class="eye" cx="86" cy="29" rx="2.6" ry="3.6" fill="#1d4e73"/>
      <path d="M78 35h5l-2.500 3Z" fill="#e8839b"/>
      <path d="M76 39q2.500 3 4.500 0q2 3 4.500 0M70 36l-12-2M70 39l-11 3M91 36l9-2M91 39l9 3" fill="none" stroke="#6f93ad" stroke-width="1.200" stroke-linecap="round"/>
      <path d="M64 43Q76 53 90 43" fill="none" stroke="#d63e4b" stroke-width="5" stroke-linecap="round"/>
    </g></g>
  </svg>`;
  document.head.append(style);
  document.body.append(cat);

  const SPEED = 28; // pixels per second: change this to walk faster or slower
  const GAP = 2;

  // The path: bottom edge, right wall, ceiling, left wall, with a smooth turn at each corner.
  // The cat's feet always face the edge it is walking on. Points are the cat's centre.
  function path() {
    const W = document.documentElement.clientWidth, H = window.innerHeight;
    const w = cat.offsetWidth, h = cat.offsetHeight;
    const along = w / 2 + GAP, off = h / 2 + GAP;
    const line = (x1, y1, x2, y2, a1, a2) =>
      ({ x1, y1, x2, y2, a1, a2, len: Math.max(1, Math.hypot(x2 - x1, y2 - y1)) });
    return [
      line(along, H - off, W - along, H - off, 0, 0),
      line(W - along, H - off, W - off, H - along, 0, -90),
      line(W - off, H - along, W - off, along, -90, -90),
      line(W - off, along, W - along, off, -90, -180),
      line(W - along, off, along, off, -180, -180),
      line(along, off, off, along, -180, -270),
      line(off, along, off, H - along, -270, -270),
      line(off, H - along, along, H - off, -270, -360)
    ];
  }

  let segment = 0, done = 0;          // where the cat is on the path
  let pos = { x: 0, y: 0, a: 0 };
  let drag = null, glide = null, restUntil = 0, last = 0;

  function place(p) {
    pos = p;
    cat.style.transform =
      `translate(${p.x - cat.offsetWidth / 2}px, ${p.y - cat.offsetHeight / 2}px) rotate(${p.a}deg)`;
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000 || 0, 0.05);
    last = now;
    if (!drag) {
      if (glide) {                    // slide into the chosen corner after a drop
        const k = Math.min(1, (now - glide.start) / 500), e = 1 - (1 - k) ** 3;
        const mix = (a, b) => a + (b - a) * e;
        place({ x: mix(glide.from.x, glide.to.x), y: mix(glide.from.y, glide.to.y), a: mix(glide.from.a, glide.to.a) });
        if (k === 1) { glide = null; restUntil = now + 1200; }
      } else if (now >= restUntil) {
        cat.classList.remove('resting');
        const p = path();
        done += SPEED * dt;
        while (done >= p[segment].len) { done -= p[segment].len; segment = (segment + 1) % p.length; }
        const s = p[segment], k = done / s.len;
        place({ x: s.x1 + (s.x2 - s.x1) * k, y: s.y1 + (s.y2 - s.y1) * k, a: s.a1 + (s.a2 - s.a1) * k });
      }
    }
    requestAnimationFrame(frame);
  }

  cat.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    cat.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    glide = null;
    cat.classList.remove('resting');
    cat.classList.add('held');
    place({ x: pos.x, y: pos.y, a: 0 });
  });
  cat.addEventListener('pointermove', e => {
    if (drag && e.pointerId === drag.id) place({ x: e.clientX - drag.dx, y: e.clientY - drag.dy, a: 0 });
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    cat.classList.remove('held');
    cat.classList.add('resting');
    // Each of segments 0, 2, 4, 6 starts at a corner. Pick the nearest one.
    const p = path();
    const distance = i => Math.hypot(p[i].x1 - pos.x, p[i].y1 - pos.y);
    segment = [0, 2, 4, 6].reduce((best, i) => (distance(i) < distance(best) ? i : best));
    done = 0;
    let angle = p[segment].a1;
    if (angle < -180) angle += 360;   // turn the short way
    glide = { start: performance.now(), from: pos, to: { x: p[segment].x1, y: p[segment].y1, a: angle } };
  }
  cat.addEventListener('pointerup', drop);
  cat.addEventListener('pointercancel', drop);
  cat.addEventListener('lostpointercapture', drop);

  requestAnimationFrame(frame);
})();
