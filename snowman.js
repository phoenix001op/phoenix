// Snowman that glides around the four corners of the screen.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    .snowman {
      --size: clamp(48px, 9vw, 76px);
      --gap: 8px;
      --right: calc(100vw - var(--size) - var(--gap) - 12px);
      --bottom: calc(100vh - var(--size) * 1.25 - var(--gap));
      position: fixed; top: 0; left: 0; width: var(--size);
      z-index: 9999; pointer-events: none;
      filter: drop-shadow(0 3px 5px rgba(0,0,0,.45));
      animation: snowman-path 32s linear infinite;
    }
    @supports (height: 100dvh) { .snowman { --bottom: calc(100dvh - var(--size) * 1.25 - var(--gap)); } }
    .snowman svg { display: block; width: 100%; animation: snowman-wobble 1s ease-in-out infinite alternate; transform-origin: 50% 90%; }
    @keyframes snowman-path {
      0%, 100% { transform: translate(var(--gap), var(--bottom)); }
      25% { transform: translate(var(--right), var(--bottom)); }
      50% { transform: translate(var(--right), var(--gap)); }
      75% { transform: translate(var(--gap), var(--gap)); }
    }
    @keyframes snowman-wobble { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }`;
  const box = document.createElement('div');
  box.className = 'snowman';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<svg viewBox="0 0 100 125">
    <path d="M27 76L6 59M12 64L5 68M73 76L94 59M88 64L95 68" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="92" r="29" fill="#f7fbff" stroke="#b9d6ec" stroke-width="2"/>
    <circle cx="50" cy="49" r="22" fill="#f7fbff" stroke="#b9d6ec" stroke-width="2"/>
    <rect x="34" y="7" width="32" height="23" rx="2" fill="#243447"/><rect x="34" y="22" width="32" height="6" fill="#d63e4b"/><rect x="25" y="28" width="50" height="6" rx="3" fill="#243447"/>
    <circle cx="42" cy="45" r="3" fill="#1c2733"/><circle cx="58" cy="45" r="3" fill="#1c2733"/>
    <path d="M49 51L72 56L49 58Z" fill="#f28c28"/>
    <path d="M32 65Q50 75 68 65L66 73Q50 82 34 73Z" fill="#d63e4b"/><path d="M59 73L70 94L61 97L53 76Z" fill="#d63e4b"/>
    <circle cx="46" cy="87" r="3" fill="#1c2733"/><circle cx="46" cy="99" r="3" fill="#1c2733"/>
  </svg>`;
  document.head.append(style);
  document.body.append(box);
})();
