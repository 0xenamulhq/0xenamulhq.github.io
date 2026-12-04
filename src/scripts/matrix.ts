// Matrix theme effects: digital rain in the background and glitching headings.
// Bundled as an external module, so the Content Security Policy can still forbid inline scripts.
// Both effects are off for visitors who ask for reduced motion.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- glitch headings ----------
// The CSS draws two offset copies of the text from data-text; this copies the heading text there.
function addGlitch() {
  document.querySelectorAll<HTMLElement>('main h1, main h2[data-glitch]').forEach((h) => {
    const text = h.textContent?.trim();
    if (!text || h.querySelector('*:not(span), .block, .glitch')) return; // leave headings with links or icons alone
    h.dataset.text = text;
    h.classList.add('glitch');
  });
}

// ---------- digital rain ----------
function startRain() {
  const canvas = document.querySelector<HTMLCanvasElement>('canvas.matrix-rain');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const glyphs = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789$#<>/{}=*+-'.split('');
  const size = 16;
  let cols = 0;
  let drops: number[] = [];
  let ratio = 1;

  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.floor(window.innerWidth * ratio);
    canvas!.height = Math.floor(window.innerHeight * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    cols = Math.ceil(window.innerWidth / size);
    drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -50));
    ctx!.fillStyle = '#010603';
    ctx!.fillRect(0, 0, window.innerWidth, window.innerHeight);
  }

  function frame() {
    ctx!.fillStyle = 'rgba(1, 6, 3, 0.09)'; // fade the previous frame to leave trails
    ctx!.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx!.font = `${size}px "JetBrains Mono Variable", monospace`;
    for (let i = 0; i < cols; i++) {
      const y = drops[i] * size;
      if (y > 0) {
        const head = Math.random() < 0.08;
        ctx!.fillStyle = head ? '#d6ffe0' : '#00ff41';
        ctx!.fillText(glyphs[(Math.random() * glyphs.length) | 0], i * size, y);
      }
      if (y > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  resize();
  window.addEventListener('resize', resize);

  // About 20 frames per second, paused while the tab is hidden.
  let last = 0;
  function loop(t: number) {
    if (!document.hidden && t - last > 50) {
      frame();
      last = t;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

addGlitch();
if (!reduce) startRain();
