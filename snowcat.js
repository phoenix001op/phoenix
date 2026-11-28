// Snow cat: walks slowly around the screen edges.
// Rub its head to pet it. Drag its body to carry it.
// Upside down, it loses its grip, falls and lands on its feet.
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
    .snowcat .pet { pointer-events: all; fill: transparent; cursor: pointer; }
    .snowcat .smile, .snowcat .heart { opacity: 0; }
    .snowcat.happy .eye { visibility: hidden; }
    .snowcat.happy .smile { opacity: 1; }
    .snowcat.happy .leg, .snowcat.happy .body { animation-play-state: paused; }
    .snowcat.happy .head { animation: cat-nuzzle .8s ease-in-out infinite alternate; }
    .snowcat.happy .tail { animation-duration: .7s; }
    .snowcat.happy .purr { animation: cat-purr .09s linear infinite alternate; }
    .snowcat.happy .heart { animation: cat-heart 1.5s ease-out infinite; }
    .snowcat.falling .leg { animation: none; }
    .snowcat.falling .l1, .snowcat.falling .l2 { transform: rotate(40deg); }
    .snowcat.falling .l3, .snowcat.falling .l4 { transform: rotate(-40deg); }
    .snowcat.falling .tail { animation-duration: .25s; }
    .snowcat.landed svg { transform-origin: 50% 90%; animation: cat-land .45s ease-out; }
    .snowcat.landed .leg { animation-play-state: paused; }
    @keyframes cat-nuzzle { from { transform: translateY(1px) rotate(-6deg); } to { transform: translateY(3px) rotate(11deg); } }
    @keyframes cat-purr { to { transform: translateY(.8px); } }
    @keyframes cat-heart { 0% { opacity: 0; transform: translateY(6px); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-24px); } }
    @keyframes cat-land { 0% { transform: scale(1.18, .7); } 55% { transform: scale(.94, 1.08); } 100% { transform: scale(1); } }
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
  cat.title = 'Rub my head, or drag my body';
  cat.setAttribute('aria-hidden', 'true');
  cat.innerHTML = `<svg viewBox="0 0 100 74"><g class="purr">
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
      <path class="smile" d="M69.500 30q3.500-5 7 0M82.500 30q3.500-5 7 0" fill="none" stroke="#1d4e73" stroke-width="2" stroke-linecap="round"/>
      <path d="M78 35h5l-2.500 3Z" fill="#e8839b"/>
      <path d="M76 39q2.500 3 4.500 0q2 3 4.500 0M70 36l-12-2M70 39l-11 3M91 36l9-2M91 39l9 3" fill="none" stroke="#6f93ad" stroke-width="1.200" stroke-linecap="round"/>
      <path d="M64 43Q76 53 90 43" fill="none" stroke="#d63e4b" stroke-width="5" stroke-linecap="round"/>
      <circle class="pet" cx="77" cy="24" r="24"/>
    </g></g></g>
    <g fill="#ff7f9f">
      <path class="heart" d="M62 4c-7-5-6-11-2-11 1 0 2 1 2 3 0-2 1-3 2-3 4 0 5 6-2 11Z"/>
      <path class="heart" style="animation-delay:.5s" d="M94 2c-7-5-6-11-2-11 1 0 2 1 2 3 0-2 1-3 2-3 4 0 5 6-2 11Z"/>
      <path class="heart" style="animation-delay:1s" d="M78 -2c-5-4-5-8-1-8 0 0 1 1 1 2 0-1 1-2 1-2 4 0 4 4-1 8Z"/>
    </g>
  </svg>`;
  document.head.append(style);
  document.body.append(cat);

  const SPEED = 28; // pixels per second: change this to walk faster or slower
  const GAP = 2;
  const GRAVITY = 1500;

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
  let dir = 1;                        // 1 = normal way round, -1 = mirrored
  let fall = null, landedUntil = 0, grip = 0;
  let happyUntil = 0, stroke = 0, lastStroke = null, petting = null;
  let drag = null, glide = null, restUntil = 0, last = 0;

  function place(p) {
    pos = p;
    cat.style.transform =
      `translate(${p.x - cat.offsetWidth / 2}px, ${p.y - cat.offsetHeight / 2}px) rotate(${p.a}deg) scaleX(${dir})`;
  }

  // Positions on the path are worked out one way round, then mirrored when dir is -1.
  const mirror = p => dir === 1 ? p : { x: document.documentElement.clientWidth - p.x, y: p.y, a: -p.a };

  function startFall(now) {
    let angle = pos.a % 360;          // turn upright the short way
    if (angle > 180) angle -= 360;
    if (angle < -180) angle += 360;
    fall = { start: now, speed: 0, angle };
    grip = 0;
    glide = null;
    happyUntil = 0;
    cat.classList.remove('resting', 'happy', 'landed');
    cat.classList.add('falling');
  }

  function dropping(now, dt) {
    const W = document.documentElement.clientWidth;
    const along = cat.offsetWidth / 2 + GAP;
    const floor = window.innerHeight - cat.offsetHeight / 2 - GAP;
    fall.speed += GRAVITY * dt;
    const x = Math.min(W - along, Math.max(along, pos.x));
    const y = Math.min(floor, pos.y + fall.speed * dt);
    const turn = Math.min(1, (now - fall.start) / 300);
    place({ x, y, a: fall.angle * (1 - turn) });
    if (y < floor) return;
    fall = null;
    dir = Math.random() < 0.5 ? 1 : -1;   // walk off left or right
    segment = 0;
    const forward = dir === 1 ? x : W - x;
    done = Math.min(path()[0].len - 1, Math.max(0, forward - along));
    place({ x, y: floor, a: 0 });
    cat.classList.remove('falling');
    cat.classList.add('landed');
    landedUntil = now + 450;
    restUntil = now + 1100;
  }

  // Petting: a little back-and-forth movement over the head makes the cat happy.
  function rub(e) {
    if (drag || fall) return;
    const now = performance.now();
    if (lastStroke && now - lastStroke.t < 500) stroke += Math.hypot(e.clientX - lastStroke.x, e.clientY - lastStroke.y);
    else stroke = 0;
    lastStroke = { x: e.clientX, y: e.clientY, t: now };
    if (stroke > 30) {
      happyUntil = now + 1500;
      cat.classList.remove('landed');
      cat.classList.add('happy');
    }
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000 || 0, 0.05);
    last = now;
    if (now >= happyUntil) cat.classList.remove('happy');
    if (now >= landedUntil) cat.classList.remove('landed');
    if (!drag) {
      if (fall) {
        dropping(now, dt);
      } else if (now < happyUntil) {
        // enjoying the head rub: stay still
      } else if (glide) {             // slide into the chosen corner after a drop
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
        place(mirror({ x: s.x1 + (s.x2 - s.x1) * k, y: s.y1 + (s.y2 - s.y1) * k, a: s.a1 + (s.a2 - s.a1) * k }));
        if (segment === 4) {          // upside down: a few steps, then gravity wins
          grip += dt;
          if (grip > 3) startFall(now);
        }
      }
    }
    requestAnimationFrame(frame);
  }

  cat.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault();
    cat.setPointerCapture(e.pointerId);
    if (e.target.classList.contains('pet')) {   // touching the head pets instead of picking up
      petting = e.pointerId;
      lastStroke = null;
      rub(e);
      return;
    }
    fall = null;
    happyUntil = 0;
    cat.classList.remove('happy', 'falling', 'landed');
    drag = { id: e.pointerId, dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    glide = null;
    cat.classList.remove('resting');
    cat.classList.add('held');
    place({ x: pos.x, y: pos.y, a: 0 });
  });
  cat.addEventListener('pointermove', e => {
    if (petting === e.pointerId || (petting === null && !drag && e.target.classList.contains('pet'))) { rub(e); return; }
    if (drag && e.pointerId === drag.id) place({ x: e.clientX - drag.dx, y: e.clientY - drag.dy, a: 0 });
  });
  function drop(e) {
    if (petting === e.pointerId) { petting = null; return; }
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    cat.classList.remove('held');
    cat.classList.add('resting');
    // Let go high up and gravity pulls it down. Lower down, it goes to the nearer bottom corner.
    if (pos.y < window.innerHeight / 2) {
      startFall(performance.now());
      return;
    }
    cat.classList.add('resting');
    dir = 1;
    const p = path();                 // segments 0 and 2 start at the bottom corners
    segment = Math.hypot(p[0].x1 - pos.x, p[0].y1 - pos.y) < Math.hypot(p[2].x1 - pos.x, p[2].y1 - pos.y) ? 0 : 2;
    done = 0;
    glide = { start: performance.now(), from: pos, to: { x: p[segment].x1, y: p[segment].y1, a: p[segment].a1 } };
  }
  cat.addEventListener('pointerup', drop);
  cat.addEventListener('pointercancel', drop);
  cat.addEventListener('lostpointercapture', drop);

  requestAnimationFrame(frame);
})();
