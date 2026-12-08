/* Asher — the guide's hand-drawn helper (a cartoon of Asher, drawn from his own sketches).
   Black ink, scribbly curls, long nose hanging over a sideways smile, triangle shirt with 3 buttons,
   stick arms with loop hands, big feet. asherSVG(pose, size) returns an <svg> string.
   Poses: wave, present, point, think, cheer, phone, stand. */

function asherSVG(pose = 'stand', size = 140) {
  // Small seeded random so every drawing of a pose is identical (no flicker between pages)
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const j = (v, amt = 1) => v + (rnd() - 0.5) * 2 * amt;          // jitter
  const f = n => n.toFixed(1);
  const INK = '#1E1E1E';

  // Wobbly line from a to b (hand-drawn look)
  const line = (x1, y1, x2, y2, w = 2.3) => {
    const mx = (x1 + x2) / 2 + (rnd() - 0.5) * 2.2, my = (y1 + y2) / 2 + (rnd() - 0.5) * 2.2;
    return `<path d="M${f(x1)} ${f(y1)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}" stroke-width="${w}"/>`;
  };
  // Open loop hand (a circle that doesn't quite close, like the sketch)
  const hand = (x, y, r = 3.4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${INK}" stroke="none"/>`;

  // Messy scribble curls: one continuous pen line looping around an oval, with every loop a
  // different size, stretch, tilt and distance from the head, like the hand-drawn sketches.
  const curls = (cx, cy, rx, ry, a0, a1, n, passes = 2) => {
    let d = '';
    for (let p = 0; p < passes; p++) {
      let first = true;
      const count = p ? Math.round(n * 0.55) : n;   // second pass is lighter
      for (let i = 0; i < count; i++) {
        const ang = (a0 + (a1 - a0) * (i + rnd() * 0.8) / count) * Math.PI / 180;
        const out = (p ? 1 : 3) + rnd() * 3.5;                      // how far the loop sits from the head
        const c0 = cx + (rx + out) * Math.cos(ang), c1 = cy + (ry + out) * Math.sin(ang);
        const r = 2.6 + rnd() * 3.4, e = 0.6 + rnd() * 0.7, tilt = rnd() * Math.PI;
        const start = rnd() * Math.PI * 2, turns = 1.05 + rnd() * 0.6, steps = 16;
        for (let k = 0; k <= steps; k++) {
          const t = start + (k / steps) * turns * Math.PI * 2;
          const rr = r * (0.85 + rnd() * 0.3);
          const lx = rr * Math.cos(t), ly = rr * e * Math.sin(t);
          const x = c0 + lx * Math.cos(tilt) - ly * Math.sin(tilt), y = c1 + lx * Math.sin(tilt) + ly * Math.cos(tilt);
          d += (first ? 'M' : 'L') + f(x) + ' ' + f(y); first = false;
        }
      }
    }
    return `<path d="${d}" stroke-width="1.5"/>`;
  };

  // ── Body layout (viewBox 0 0 160 180) ──
  const cx = 80, hy = 52;                       // head center
  const shL = [67, 100], shR = [94, 100];          // shoulders
  const ARMS = {
    stand:   [[50, 112], [112, 114]],
    wave:    [[50, 112], [122, 66]],
    present: [[50, 112], [124, 92]],
    point:   [[50, 112], [130, 100]],
    think:   [[50, 112], [100, 80]],
    cheer:   [[48, 62], [114, 60]],
    phone:   [[50, 112], [106, 70]],
  };
  const [hl, hr] = ARMS[pose] || ARMS.stand;

  let s = '';
  // body first (so the head and nose sit on top), nudged down a little to leave a neck
  s += '<g transform="translate(0 5)">';
  // shirt (narrow at the neck, wide at the bottom) + 3 buttons
  s += `<path d="M${cx - 6} ${hy + 30} C${cx - 14} ${hy + 40} ${cx - 23} ${hy + 58} ${cx - 22} ${hy + 72} C${cx - 21} ${hy + 81} ${cx + 23} ${hy + 81} ${cx + 24} ${hy + 72} C${cx + 25} ${hy + 58} ${cx + 16} ${hy + 40} ${cx + 8} ${hy + 30}" class="fill" stroke-width="2.3"/>`;
  [44, 55, 66].forEach(dy => { s += `<circle cx="${cx + 1}" cy="${hy + dy}" r="1.4" fill="${INK}" stroke="none"/>`; });
  // arms + loop hands
  s += line(shL[0], shL[1], hl[0], hl[1]) + hand(hl[0] - 2, hl[1] + 1);
  s += line(shR[0], shR[1], hr[0], hr[1]) + hand(hr[0] + 2, hr[1]);
  // legs, one little square pant cuff (like the sketch), big feet
  s += line(cx - 8, hy + 80, cx - 10, hy + 98) + line(cx + 10, hy + 79, cx + 13, hy + 98);
  s += `<rect x="${cx - 16}" y="${hy + 91}" width="11" height="10" rx="1.5" class="fill" stroke-width="2"/>`;
  s += `<path d="M${cx - 25} ${hy + 107} L${cx - 24} ${hy + 117} L${cx - 15} ${hy + 117} L${cx - 15} ${hy + 105}" class="fill" stroke-width="2.1"/>`;   // left heel
  s += `<path d="M${cx + 11} ${hy + 106} L${cx + 11} ${hy + 118} L${cx + 20} ${hy + 118} L${cx + 21} ${hy + 109}" class="fill" stroke-width="2.1"/>`;  // right heel
  s += `<path d="M${cx - 16} ${hy + 98} C${cx - 44} ${hy + 80} ${cx - 66} ${hy + 96} ${cx - 56} ${hy + 112} C${cx - 46} ${hy + 124} ${cx - 18} ${hy + 114} ${cx - 12} ${hy + 102}" class="fill" stroke-width="2.3"/>`;
  s += `<path d="M${cx + 10} ${hy + 99} C${cx + 32} ${hy + 90} ${cx + 66} ${hy + 94} ${cx + 66} ${hy + 107} C${cx + 66} ${hy + 119} ${cx + 24} ${hy + 117} ${cx + 9} ${hy + 106} Z" class="fill" stroke-width="2.3"/>`;

  s += '</g>';
  // hair behind head (wraps down the sides, around where the ears are)
  s += curls(cx, hy + 2, 30, 24, 145, 395, 34, 2);
  // face: a wide oval
  s += `<ellipse cx="${cx}" cy="${hy + 2}" rx="30" ry="24" class="fill" stroke-width="2.3"/>`;
  // little round ears peeking out low on each side, with a few curls over and around them
  s += `<circle cx="${cx - 31}" cy="${hy + 10}" r="2.5" class="fill" stroke-width="1.9"/>`;           // small round ears,
  s += `<circle cx="${cx + 31}" cy="${hy + 11}" r="2.5" class="fill" stroke-width="1.9"/>`;           // tucked in the curls
  // a few curls spilling onto the forehead
  s += curls(cx + 4, hy - 4, 16, 18, 215, 330, 4, 1);
  // eyes + little brow ticks
  s += `<circle cx="${cx - 13}" cy="${hy - 3}" r="2.1" fill="${INK}" stroke="none"/><circle cx="${cx + 16}" cy="${hy - 1}" r="2.1" fill="${INK}" stroke="none"/>`;
  s += line(cx - 16, hy - 9, cx - 10, hy - 10, 1.8) + line(cx + 13, hy - 7, cx + 19, hy - 6, 1.8);
  // sideways smile (to the left of the nose) with a tiny tick at the end
  s += `<path d="M${cx - 19} ${hy + 9} Q${cx - 12} ${hy + 16} ${cx - 5} ${hy + 9}" stroke-width="2"/>` + line(cx - 20, hy + 7, cx - 18, hy + 10, 1.6);
  // the long nose, hanging down past the chin
  s += `<path d="M${cx + 1} ${hy - 2} C${cx - 6} ${hy + 10} ${cx - 10} ${hy + 24} ${cx - 4} ${hy + 33} C${cx + 2} ${hy + 39} ${cx + 13} ${hy + 35} ${cx + 13} ${hy + 25} C${cx + 13} ${hy + 14} ${cx + 8} ${hy + 5} ${cx + 4} ${hy - 2}" class="fill" stroke-width="2.3"/>`;
  // ── props and extras per pose ──
  if (pose === 'wave') s += line(132, 56, 138, 50, 1.6) + line(134, 66, 142, 64, 1.6);            // motion ticks
  if (pose === 'cheer') s += line(40, 50, 34, 42, 1.6) + line(120, 48, 126, 40, 1.6) + line(80, 8, 80, 2, 1.6) + line(62, 12, 58, 6, 1.6) + line(98, 12, 102, 6, 1.6);
  if (pose === 'think') s += `<circle cx="126" cy="34" r="3" class="fill" stroke-width="1.8"/><circle cx="136" cy="22" r="4.5" class="fill" stroke-width="1.8"/><text x="138" y="14" font-family="Fraunces, serif" font-size="16" font-weight="700" fill="${INK}" stroke="none">?</text>`;
  if (pose === 'phone') s += `<rect x="103" y="54" width="10" height="18" rx="2.5" class="fill" stroke-width="2" transform="rotate(-18 108 63)"/>`;
  if (pose === 'point' || pose === 'present') s += line(hr[0] + 9, hr[1], hr[0] + 16, hr[1] - 1, 2.2);  // pointing finger

  return `<svg class="asher-svg" viewBox="0 0 160 185" width="${size}" height="${Math.round(size * 1.156)}" role="img" aria-label="Asher, your helper" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
}

/* Asher with a speech bubble. side: 'left' (Asher on the left) or 'right'. */
function asherSays(pose, html, opts = {}) {
  const size = opts.size || 120;
  return `<div class="asher-scene ${opts.side === 'right' ? 'right' : ''} ${opts.cls || ''}">
    <div class="asher-fig">${asherSVG(pose, size)}</div>
    ${html ? `<div class="asher-bubble">${opts.label ? `<span class="ab-label">${opts.label}</span>` : ''}${html}</div>` : ''}
  </div>`;
}
