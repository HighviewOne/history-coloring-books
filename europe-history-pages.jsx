// =================================================================
// More European history coloring pages — 4 additions filling gaps:
// Ancient Rome, the Middle Ages, English Renaissance, and 19th-c. France.
// =================================================================

// ----- 15. THE ROMAN COLOSSEUM — c. 80 AD -----
// Seen from a little above, whole, as it looked when new. Every point on the
// round wall comes from at(): `t` runs 0 (left edge) to 1 (right edge), `y` is
// the height at the edges, and the front bulges down toward the viewer.
function ColosseumSVG({ fills, onRegion, alive }) {
  const CX = 300, RX = 236, RY = 62, TOP = 200;
  const at = (t, y) => [CX - RX * Math.cos(t * Math.PI), y + RY * Math.sin(t * Math.PI)];
  const line = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const span = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const band = (y0, y1) => line([...span(40, k => at(k, y0)), ...span(40, k => at(1 - k, y1))]) + ' Z';
  // Seven bays, evenly spaced around the wall, so the outer ones look narrower
  const BAYS = [0, 1, 2, 3, 4, 5, 6], edge = (i) => 0.1 + i * (0.8 / 7);
  const arch = (i, floor, spring, rise) => {
    const a = edge(i) + 0.02, b = edge(i + 1) - 0.02, mid = (a + b) / 2, half = (b - a) / 2;
    return line([at(a, floor), ...span(14, k => at(mid - half * Math.cos(k * Math.PI), spring - rise * Math.sin(k * Math.PI))), at(b, floor)]) + ' Z';
  };
  const windowPath = (i) => {
    const mid = (edge(i) + edge(i + 1)) / 2;
    return line([at(mid - 0.02, TOP + 14), at(mid + 0.02, TOP + 14), at(mid + 0.02, TOP + 34), at(mid - 0.02, TOP + 34)]) + ' Z';
  };
  const TIERS = [['tier-3', 'arch3', TOP + 48], ['tier-2', 'arch2', TOP + 104], ['tier-1', 'arch1', TOP + 160]];
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '500px 84px' } : null}>
        <circle cx="500" cy="84" r="36" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 90 96 Q 90 76 112 76 Q 118 62 138 62 Q 158 62 162 76 Q 182 76 182 96 Z" {...reg(fills, onRegion, 'cloud')} />
      <path d="M 20 404 Q 300 388 580 404 L 580 552 Q 580 580 552 580 L 48 580 Q 20 580 20 552 Z" {...reg(fills, onRegion, 'ground')} />

      {/* ---- Outer wall: three rows of arches, then the attic with windows ---- */}
      {TIERS.map(([tier, name, y]) => (
        <g key={tier}>
          <path d={band(y, y + 56)} {...reg(fills, onRegion, tier)} />
          {BAYS.map(i => <path key={i} d={arch(i, y + 54, y + 26, 16)} {...reg(fills, onRegion, `${name}-${i}`)} />)}
        </g>
      ))}
      <path d={band(TOP, TOP + 48)} {...reg(fills, onRegion, 'tier-4-attic')} />
      {BAYS.map(i => <path key={i} d={windowPath(i)} {...reg(fills, onRegion, `window-${i}`)} />)}
      {/* half-columns between the bays — non-colorable */}
      {[...BAYS, 7].map(i => <path key={i} d={line([at(edge(i), TOP), at(edge(i), TOP + 216)])} fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />)}

      {/* ---- Inside: rim, two rings of seats, and the sandy arena floor ---- */}
      <ellipse cx={CX} cy={TOP} rx={RX} ry={RY} {...reg(fills, onRegion, 'rim')} />
      <ellipse cx={CX} cy={TOP + 1} rx="212" ry="50" {...reg(fills, onRegion, 'seats-upper')} />
      <ellipse cx={CX} cy={TOP + 6} rx="158" ry="33" {...reg(fills, onRegion, 'seats-lower')} />
      {/* stairs between the seats — non-colorable */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i + 0.5) * Math.PI / 8, c = Math.cos(a), s = Math.sin(a);
        return <line key={i} x1={CX + 212 * c} y1={TOP + 1 + 50 * s} x2={CX + 100 * c} y2={TOP + 10 + 18 * s} strokeWidth="1.4" style={{ pointerEvents: 'none' }} />;
      })}
      <ellipse cx={CX} cy={TOP + 10} rx="100" ry="18" {...reg(fills, onRegion, 'arena')} />

      {/* ---- Umbrella pine, the tree Rome is known for ---- */}
      <path d="M 68 560 L 72 476 L 56 456 L 64 452 L 77 466 L 90 450 L 98 454 L 84 476 L 88 560 Z" {...reg(fills, onRegion, 'pine-trunk')} />
      <path d="M 30 456 Q 24 436 44 430 Q 50 410 76 412 Q 104 406 112 428 Q 134 434 126 456 Q 78 466 30 456 Z" {...reg(fills, onRegion, 'pine')} />

      {/* ---- Roman standard: a cloth hanging from a crossbar ---- */}
      <line x1="516" y1="562" x2="516" y2="424" strokeWidth="5" />
      <g style={alive ? { animation: 'wave-flag 3s ease-in-out infinite', transformOrigin: '516px 440px' } : null}>
        <line x1="472" y1="440" x2="560" y2="440" strokeWidth="5" />
        <path d="M 480 440 L 552 440 L 552 498 L 540 508 L 528 498 L 516 508 L 504 498 L 492 508 L 480 498 Z" {...reg(fills, onRegion, 'standard-banner')} />
        <text x="516" y="477" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="900" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>SPQR</text>
      </g>
      <circle cx="516" cy="418" r="9" {...reg(fills, onRegion, 'standard-top')} />

      {/* banner */}
      <rect x="180" y="528" width="240" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="554" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>ROMA · 80 AD</text>
    </svg>
  );
}

// ----- 16. MEDIEVAL CASTLE — c. 1200 -----
function CastleSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '110px 110px' } : null}>
        <circle cx="110" cy="110" r="32" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 380 90 Q 380 70 402 70 Q 408 56 428 56 Q 448 56 452 70 Q 472 70 472 90 Z" {...reg(fills, onRegion, 'cloud')} />
      {/* distant mountains */}
      <polygon points="20,360 200,220 380,360" {...reg(fills, onRegion, 'mountain-l')} />
      <polygon points="280,360 440,200 600,360" {...reg(fills, onRegion, 'mountain-r')} />
      {/* hill the castle sits on */}
      <path d="M 20 470 Q 200 380 380 470 Q 480 410 580 470 L 580 540 L 20 540 Z" {...reg(fills, onRegion, 'hill')} />
      {/* moat in the foreground */}
      <path d="M 20 520 Q 300 512 580 520 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'moat')} />
      {/* moat ripples */}
      <path d="M 80 552 Q 110 546 140 552" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 360 552 Q 390 546 420 552" fill="none" stroke={STROKE} strokeWidth="1.4" />
      {/* ---- castle ---- */}
      {/* main body */}
      <rect x="180" y="320" width="240" height="160" {...reg(fills, onRegion, 'castle-body')} />
      {/* left tower */}
      <rect x="120" y="280" width="64" height="200" {...reg(fills, onRegion, 'tower-left')} />
      {/* right tower */}
      <rect x="416" y="280" width="64" height="200" {...reg(fills, onRegion, 'tower-right')} />
      {/* central keep */}
      <rect x="270" y="220" width="60" height="100" {...reg(fills, onRegion, 'keep')} />
      {/* crenellations — outline blocks */}
      {[120,138,156,174].map((x,i) => (
        <rect key={`bl-${i}`} x={x} y={270} width="8" height="10" fill={STROKE} stroke="none" />
      ))}
      {[416,434,452,470].map((x,i) => (
        <rect key={`br-${i}`} x={x} y={270} width="8" height="10" fill={STROKE} stroke="none" />
      ))}
      {[184,200,216,232,248,344,360,376,392,408].map((x,i) => (
        <rect key={`bc-${i}`} x={x} y={310} width="8" height="10" fill={STROKE} stroke="none" />
      ))}
      {[270,286,302,318].map((x,i) => (
        <rect key={`bk-${i}`} x={x} y={210} width="8" height="10" fill={STROKE} stroke="none" />
      ))}
      {/* tower roofs */}
      <path d="M 120 280 L 184 280 L 152 220 Z" {...reg(fills, onRegion, 'tower-roof-l')} />
      <path d="M 416 280 L 480 280 L 448 220 Z" {...reg(fills, onRegion, 'tower-roof-r')} />
      <path d="M 270 220 L 330 220 L 300 160 Z" {...reg(fills, onRegion, 'keep-roof')} />
      {/* windows */}
      <rect x="142" y="340" width="20" height="30" {...reg(fills, onRegion, 'window-l')} />
      <rect x="290" y="340" width="20" height="30" {...reg(fills, onRegion, 'window-c')} />
      <rect x="438" y="340" width="20" height="30" {...reg(fills, onRegion, 'window-r')} />
      {/* arrow slits — non-colorable */}
      <rect x="148" y="400" width="6" height="20" fill={STROKE} stroke="none" />
      <rect x="446" y="400" width="6" height="20" fill={STROKE} stroke="none" />
      {/* gate / portcullis */}
      <path d="M 270 480 L 330 480 L 330 400 Q 300 380 270 400 Z" {...reg(fills, onRegion, 'gate')} />
      <line x1="280" y1="404" x2="280" y2="478" stroke={STROKE} strokeWidth="1.4" />
      <line x1="300" y1="396" x2="300" y2="478" stroke={STROKE} strokeWidth="1.4" />
      <line x1="320" y1="404" x2="320" y2="478" stroke={STROKE} strokeWidth="1.4" />
      <line x1="270" y1="430" x2="330" y2="430" stroke={STROKE} strokeWidth="1.4" />
      {/* drawbridge */}
      <rect x="270" y="480" width="60" height="36" {...reg(fills, onRegion, 'drawbridge')} />
      <line x1="270" y1="480" x2="258" y2="432" stroke={STROKE} strokeWidth="2" />
      <line x1="330" y1="480" x2="342" y2="432" stroke={STROKE} strokeWidth="2" />
      {/* flags */}
      <g style={alive ? { animation: 'wave-flag 2.6s ease-in-out infinite', transformOrigin: '152px 200px' } : null}>
        <line x1="152" y1="220" x2="152" y2="190" stroke={STROKE} strokeWidth="2" />
        <path d="M 152 190 L 180 198 L 152 206 Z" {...reg(fills, onRegion, 'flag-l')} />
      </g>
      <g style={alive ? { animation: 'wave-flag 2.4s ease-in-out infinite', transformOrigin: '300px 140px' } : null}>
        <line x1="300" y1="160" x2="300" y2="130" stroke={STROKE} strokeWidth="2" />
        <path d="M 300 130 L 332 138 L 300 146 Z" {...reg(fills, onRegion, 'flag-c')} />
      </g>
      <g style={alive ? { animation: 'wave-flag 2.6s ease-in-out infinite', transformOrigin: '448px 200px' } : null}>
        <line x1="448" y1="220" x2="448" y2="190" stroke={STROKE} strokeWidth="2" />
        <path d="M 448 190 L 476 198 L 448 206 Z" {...reg(fills, onRegion, 'flag-r')} />
      </g>
      {/* knight in front-left */}
      <g transform="translate(110, 500)">
        <ellipse cx="0" cy="-10" rx="11" ry="22" {...reg(fills, onRegion, 'knight-armor')} />
        <ellipse cx="0" cy="-34" rx="9" ry="11" {...reg(fills, onRegion, 'knight-helmet')} />
        <line x1="-5" y1="-34" x2="5" y2="-34" stroke={STROKE} strokeWidth="1.4" />
        <line x1="0" y1="-46" x2="0" y2="-56" stroke={STROKE} strokeWidth="2" />
        <path d="M -5 -52 L 5 -52 L 0 -60 Z" {...reg(fills, onRegion, 'knight-plume')} />
        <path d="M 12 -16 L 26 -16 L 26 0 Q 19 8 19 8 Q 12 0 12 -16 Z" {...reg(fills, onRegion, 'shield')} />
        <line x1="-13" y1="2" x2="-13" y2="-22" stroke={STROKE} strokeWidth="2" />
        <line x1="-18" y1="-22" x2="-8" y2="-22" stroke={STROKE} strokeWidth="2" />
      </g>
      {/* banner */}
      <rect x="190" y="540" width="220" height="32" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="562" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>MIDDLE AGES · c. 1200</text>
    </svg>
  );
}

// ----- 17. SHAKESPEARE'S GLOBE THEATRE — London, 1599 -----
function ShakespeareSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '500px 100px' } : null}>
        <circle cx="500" cy="100" r="32" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 80 90 Q 80 70 102 70 Q 108 56 128 56 Q 148 56 152 70 Q 172 70 172 90 Z" {...reg(fills, onRegion, 'cloud')} />
      {/* Thames river behind */}
      <path d="M 20 482 Q 200 472 380 482 Q 480 474 580 482 L 580 512 L 20 512 Z" {...reg(fills, onRegion, 'thames')} />
      {/* grass foreground */}
      <path d="M 20 512 L 580 512 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'grass')} />
      {/* ---- Globe Theatre ---- */}
      {/* lower drum */}
      <path d="M 200 482 L 460 482 L 470 440 L 190 440 Z" {...reg(fills, onRegion, 'globe-base')} />
      {/* mid drum */}
      <path d="M 190 440 L 470 440 L 478 398 L 182 398 Z" {...reg(fills, onRegion, 'globe-mid')} />
      {/* upper drum */}
      <path d="M 182 398 L 478 398 L 484 360 L 176 360 Z" {...reg(fills, onRegion, 'globe-upper')} />
      {/* thatched roof */}
      <path d="M 176 360 L 484 360 L 460 304 L 200 304 Z" {...reg(fills, onRegion, 'thatched-roof')} />
      {/* thatch texture — non-colorable lines */}
      {[200,224,248,272,296,320,344,368,392,416,440].map((x,i) => (
        <line key={`th-${i}`} x1={x} y1="360" x2={x + 10} y2="320" stroke={STROKE} strokeWidth="1" />
      ))}
      {/* flag house */}
      <rect x="320" y="274" width="20" height="30" {...reg(fills, onRegion, 'flag-housing')} />
      <line x1="330" y1="274" x2="330" y2="242" stroke={STROKE} strokeWidth="2.4" />
      <g style={alive ? { animation: 'wave-flag 2.6s ease-in-out infinite', transformOrigin: '330px 254px' } : null}>
        <path d="M 330 242 L 372 250 L 360 262 L 372 274 L 330 272 Z" {...reg(fills, onRegion, 'globe-flag')} />
      </g>
      {/* upper-tier window arches — non-colorable */}
      {[210,250,290,330,370,410,450].map((x,i) => (
        <path key={`u-${i}`}
          d={`M ${x} 398 L ${x} 378 Q ${x+8} 370 ${x+16} 378 L ${x+16} 398`}
          fill="none" stroke={STROKE} strokeWidth="1.6" />
      ))}
      {/* mid-tier rectangle windows */}
      {[210,254,298,342,386,430].map((x,i) => (
        <rect key={`m-${i}`} x={x} y={412} width="16" height="22" fill="none" stroke={STROKE} strokeWidth="1.6" />
      ))}
      {/* lower-tier entrance */}
      <path d="M 314 482 L 314 446 Q 330 432 346 446 L 346 482 Z" {...reg(fills, onRegion, 'globe-door')} />
      {/* "GLOBE" label — non-colorable */}
      <text x="330" y="468" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="10" fontWeight="900" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>GLOBE</text>
      {/* ---- Shakespeare in foreground ---- */}
      <g transform="translate(120, 480)">
        <path d="M -28 60 Q -28 0 0 -10 Q 28 0 28 60 Z" {...reg(fills, onRegion, 'shakes-cloak')} />
        <ellipse cx="0" cy="-14" rx="22" ry="8" {...reg(fills, onRegion, 'shakes-ruff')} />
        <ellipse cx="0" cy="-36" rx="14" ry="18" {...reg(fills, onRegion, 'shakes-face')} />
        <path d="M -14 -38 Q -14 -56 0 -54 Q 14 -56 14 -38 Q 8 -50 0 -50 Q -8 -50 -14 -38 Z" {...reg(fills, onRegion, 'shakes-hair')} />
        <path d="M -3 -22 L 3 -22 L 0 -14 Z" {...reg(fills, onRegion, 'shakes-beard')} />
        <path d="M -6 -28 Q 0 -26 6 -28" fill="none" stroke={STROKE} strokeWidth="1.4" />
        <circle cx="-4" cy="-38" r="1.4" fill={STROKE} stroke="none" />
        <circle cx="4" cy="-38" r="1.4" fill={STROKE} stroke="none" />
        <line x1="22" y1="14" x2="40" y2="-12" stroke={STROKE} strokeWidth="2.4" />
        <path d="M 40 -12 Q 46 -22 56 -22 Q 50 -10 48 0 Q 50 8 42 8 Z" {...reg(fills, onRegion, 'shakes-quill')} />
      </g>
      {/* scroll on the grass */}
      <g transform="translate(450, 540)">
        <rect x="-22" y="0" width="44" height="14" {...reg(fills, onRegion, 'scroll-body')} />
        <ellipse cx="-22" cy="7" rx="4" ry="7" {...reg(fills, onRegion, 'scroll-end-l')} />
        <ellipse cx="22" cy="7" rx="4" ry="7" {...reg(fills, onRegion, 'scroll-end-r')} />
        <line x1="-16" y1="5" x2="16" y2="5" stroke={STROKE} strokeWidth="1" />
        <line x1="-14" y1="10" x2="12" y2="10" stroke={STROKE} strokeWidth="1" />
      </g>
      {/* banner */}
      <rect x="200" y="528" width="200" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="552" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>LONDON · 1599</text>
    </svg>
  );
}

// ----- 18. EIFFEL TOWER — Paris, 1889 -----
// The tower's real proportions, slightly widened so there is room to color.
// half(y) is the distance from the middle to the outer edge at height y;
// inner(y) is the distance to the inside edge of the legs.
function EiffelSVG({ fills, onRegion, alive }) {
  const HEIGHTS = [[118, 9], [325, 29], [404, 55], [482, 104]];
  const half = (y) => {
    const i = Math.min(2, Math.max(0, HEIGHTS.findIndex(([h]) => y <= h) - 1));
    const [y0, w0] = HEIGHTS[i], [y1, w1] = HEIGHTS[i + 1];
    return w0 * Math.pow(w1 / w0, (y - y0) / (y1 - y0));
  };
  const inner = (y) => half(y) * (0.26 + 0.3 * (y - 325) / 157);
  const steps = (a, b) => Array.from({ length: 9 }, (_, i) => a + (b - a) * i / 8);
  const shape = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z';
  const leg = (side, y0, y1) => shape([...steps(y0, y1).map(y => [300 + side * half(y), y]), ...steps(y1, y0).map(y => [300 + side * inner(y), y])]);
  const legs = (y0, y1) => leg(-1, y0, y1) + ' ' + leg(1, y0, y1);
  // Crossed iron bars between two edges, over the given heights
  const lattice = (ys, l, r) => ys.slice(1).map((y1, i) => {
    const y0 = ys[i];
    return `M ${l(y0)} ${y0} L ${r(y1)} ${y1} M ${r(y0)} ${y0} L ${l(y1)} ${y1} M ${l(y1)} ${y1} L ${r(y1)} ${y1}`;
  }).join(' ');
  const L = (y) => 300 - half(y), LI = (y) => 300 - inner(y), RI = (y) => 300 + inner(y), R = (y) => 300 + half(y);
  const iron = [
    lattice([136, 156, 178, 202, 228, 256, 286, 316], L, R),
    lattice([340, 366, 392], L, LI), lattice([340, 366, 392], RI, R),
    lattice([418, 446, 478], L, LI), lattice([418, 446, 478], RI, R),
  ].join(' ');
  const windows = [[50, 396], [78, 396], [50, 436], [78, 436], [128, 416], [154, 416], [128, 446], [154, 446],
    [438, 406], [466, 406], [438, 442], [466, 442], [514, 424], [542, 424], [514, 452], [542, 452]];
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '110px 110px' } : null}>
        <circle cx="110" cy="110" r="38" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 410 120 Q 410 98 434 98 Q 441 82 463 82 Q 485 82 490 98 Q 512 98 512 120 Z" {...reg(fills, onRegion, 'cloud')} />

      {/* ---- Paris houses, with their tall sloping roofs ---- */}
      <rect x="36" y="380" width="74" height="102" {...reg(fills, onRegion, 'building-l-1')} />
      <path d="M 32 380 L 42 340 L 104 340 L 114 380 Z" {...reg(fills, onRegion, 'roof-l-1')} />
      <rect x="114" y="402" width="66" height="80" {...reg(fills, onRegion, 'building-l-2')} />
      <path d="M 110 402 L 120 368 L 174 368 L 184 402 Z" {...reg(fills, onRegion, 'roof-l-2')} />
      <rect x="424" y="390" width="74" height="92" {...reg(fills, onRegion, 'building-r-1')} />
      <path d="M 420 390 L 430 352 L 492 352 L 502 390 Z" {...reg(fills, onRegion, 'roof-r-1')} />
      <rect x="502" y="410" width="66" height="72" {...reg(fills, onRegion, 'building-r-2')} />
      <path d="M 498 410 L 508 378 L 562 378 L 572 410 Z" {...reg(fills, onRegion, 'roof-r-2')} />
      {/* windows — non-colorable */}
      {windows.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="14" height="20" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />)}

      {/* French flag */}
      <line x1="60" y1="340" x2="60" y2="276" strokeWidth="3" />
      <g style={alive ? { animation: 'wave-flag 2.6s ease-in-out infinite', transformOrigin: '60px 296px' } : null}>
        <rect x="60" y="278" width="20" height="38" {...reg(fills, onRegion, 'flag-blue')} />
        <rect x="80" y="278" width="20" height="38" {...reg(fills, onRegion, 'flag-white')} />
        <rect x="100" y="278" width="20" height="38" {...reg(fills, onRegion, 'flag-red')} />
      </g>

      {/* The tower stands in a park beside the river Seine */}
      <path d="M 20 482 L 580 482 L 580 518 L 20 518 Z" {...reg(fills, onRegion, 'embankment')} />
      <path d="M 20 518 L 580 518 L 580 552 Q 580 580 552 580 L 48 580 Q 20 580 20 552 Z" {...reg(fills, onRegion, 'seine')} />
      <path d="M 456 538 Q 468 532 480 538 T 504 538 M 500 560 Q 512 554 524 560 T 548 560" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />

      {/* river boat */}
      <g style={alive ? { animation: 'gentle-bob 2.6s ease-in-out infinite' } : null}>
        <rect x="64" y="526" width="62" height="18" rx="3" {...reg(fills, onRegion, 'boat-cabin')} />
        <path d="M 40 544 L 152 544 Q 146 564 132 564 L 58 564 Q 46 562 40 544 Z" {...reg(fills, onRegion, 'boat-hull')} />
      </g>

      {/* ---- Eiffel Tower, bottom to top ---- */}
      <path d={legs(404, 482)} {...reg(fills, onRegion, 'tower-base')} />
      <path d="M 238 482 A 62 66 0 0 1 362 482 L 348 482 A 48 52 0 0 0 252 482 Z" {...reg(fills, onRegion, 'tower-arch')} />
      <path d={legs(325, 398)} {...reg(fills, onRegion, 'tower-mid')} />
      <path d={shape([...steps(126, 325).map(y => [L(y), y]), ...steps(325, 126).map(y => [R(y), y])])} {...reg(fills, onRegion, 'tower-top')} />
      <path d={iron} fill="none" strokeWidth="1.3" style={{ pointerEvents: 'none' }} />
      <path d="M 188 482 L 256 482 L 256 496 L 184 496 Z M 344 482 L 412 482 L 416 496 L 344 496 Z" {...reg(fills, onRegion, 'tower-feet')} />
      <rect x="238" y="396" width="124" height="20" rx="2" {...reg(fills, onRegion, 'platform-1')} />
      <rect x="264" y="322" width="72" height="16" rx="2" {...reg(fills, onRegion, 'platform-2')} />
      <rect x="284" y="116" width="32" height="14" rx="2" {...reg(fills, onRegion, 'platform-3')} />
      <path d="M 290 116 L 290 104 Q 290 92 300 90 Q 310 92 310 104 L 310 116 Z" {...reg(fills, onRegion, 'tower-peak')} />
      <line x1="300" y1="90" x2="300" y2="56" strokeWidth="3" />

      {/* banner */}
      <rect x="170" y="530" width="260" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="556" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>PARIS · 1889</text>
    </svg>
  );
}

// ----- Page entries -----
const EUROPE_HISTORY_PAGES = [
  {
    id: 'colosseum',
    title: 'The Roman Colosseum',
    subtitle: 'Rome, c. 80 AD',
    collection: 'world',
    eraLabel: 'Ancient Rome',
    eraColor: '#A0522D',
    bgPreview: '#F0DEC5',
    fact: "The Colosseum held 50,000 spectators — almost as many as a modern football stadium. It has stood for nearly 2,000 years.",
    Component: ColosseumSVG,
    regions: ['sky','sun','cloud','ground','tier-4-attic','tier-3','tier-2','tier-1','arch1-0','arch1-1','arch1-2','arch1-3','arch1-4','arch1-5','arch1-6','arch2-0','arch2-1','arch2-2','arch2-3','arch2-4','arch2-5','arch2-6','arch3-0','arch3-1','arch3-2','arch3-3','arch3-4','arch3-5','arch3-6','window-0','window-1','window-2','window-3','window-4','window-5','window-6','rim','seats-upper','seats-lower','arena','pine','pine-trunk','standard-banner','standard-top','banner'],
    readingLevel: { lexile: 720, gradeBand: '3–4', guidedReading: 'N', wordCount: 22, complexity: 'Moderate' },
    keyVocab: ['amphitheater', 'arches', 'marble', 'gladiator'],
    standards: ['RI.3.7', 'RI.3.1', 'L.3.4', 'SL.3.2'],
    quest: {
      heading: 'Voice of Rome',
      author: 'Ancient Rome · c. 80 AD',
      lines: [
        'I am built of marble and {0}.',
        'I rise above the mighty city of {1}.',
        'I have stood for two thousand {2}.',
      ],
      blanks: [
        { answer: 'stone', choices: ['stone', 'soap',    'string',  'snowman'] },
        { answer: 'Rome',  choices: ['Rome',  'Raisin',  'Rabbit',  'Ribbon'] },
        { answer: 'years', choices: ['years', 'yawns',   'yarns',   'yo-yos'] },
      ],
      voice: {
        // Deep, weighty, ancient narrator
        hints: [/bruce/i, /daniel/i, /tom/i, /fred/i, /alex/i, /microsoft mark/i],
        rate: 0.72, pitch: 0.80,
      },
    },
  },
  {
    id: 'castle',
    title: 'Medieval Castle',
    subtitle: 'Europe, c. 1200',
    collection: 'world',
    eraLabel: 'Middle Ages',
    eraColor: '#605244',
    bgPreview: '#C9D4DE',
    fact: "Many big stone castles took about 5 to 10 years to build — and once finished, knights, soldiers, servants, and animals lived inside.",
    Component: CastleSVG,
    regions: ['sky','sun','cloud','mountain-l','mountain-r','hill','moat','castle-body','tower-left','tower-right','keep','tower-roof-l','tower-roof-r','keep-roof','window-l','window-c','window-r','gate','drawbridge','flag-l','flag-c','flag-r','knight-armor','knight-helmet','knight-plume','shield','banner'],
    readingLevel: { lexile: 600, gradeBand: '2–3', guidedReading: 'L', wordCount: 22, complexity: 'Easy' },
    keyVocab: ['kingdom', 'knight', 'moat', 'drawbridge'],
    standards: ['RI.2.4', 'RI.2.1', 'SL.2.2'],
    quest: {
      heading: 'A Knight\u2019s Oath',
      author: 'Medieval Europe · c. 1200',
      lines: [
        'I am a strong {0} on a hill,',
        'guarded by a brave {1} with sword and shield.',
        'In the Middle {2} we keep the kingdom safe.',
      ],
      blanks: [
        { answer: 'castle', choices: ['castle', 'cookie',  'carrot',  'camel'] },
        { answer: 'knight', choices: ['knight', 'kitten',  'kazoo',   'kayak'] },
        { answer: 'Ages',   choices: ['Ages',   'Apples',  'Aunts',   'Acorns'] },
      ],
      voice: {
        // Stately, slow, somewhat formal narrator
        hints: [/daniel/i, /reed/i, /tom/i, /alex/i, /bruce/i, /microsoft (mark|guy|davis)/i],
        rate: 0.76, pitch: 0.88,
      },
    },
  },
  {
    id: 'shakespeare',
    title: 'Shakespeare\u2019s Globe',
    subtitle: 'London, 1599',
    collection: 'world',
    eraLabel: 'English Renaissance',
    eraColor: '#4A2E5C',
    bgPreview: '#E5D4B7',
    fact: "Shakespeare wrote 37 plays and 154 sonnets — many performed first at the Globe Theatre, an open-air stage on the south bank of the Thames.",
    Component: ShakespeareSVG,
    regions: ['sky','sun','cloud','thames','grass','globe-base','globe-mid','globe-upper','thatched-roof','flag-housing','globe-flag','globe-door','shakes-cloak','shakes-ruff','shakes-face','shakes-hair','shakes-beard','shakes-quill','scroll-body','scroll-end-l','scroll-end-r','banner'],
    readingLevel: { lexile: 850, gradeBand: '4–5', guidedReading: 'P', wordCount: 18, complexity: 'Challenging' },
    keyVocab: ['stage', 'soliloquy', 'sonnet', 'brevity'],
    standards: ['RL.4.4', 'RL.4.1', 'L.4.4', 'SL.4.2'],
    quest: {
      heading: 'The Bard\u2019s Lines',
      author: "William Shakespeare · c. 1595–1600",
      lines: [
        'All the world\u2019s a {0}.',
        'What\u2019s in a {1}?',
        'Brevity is the soul of {2}.',
      ],
      blanks: [
        { answer: 'stage', choices: ['stage', 'sock',  'sandwich', 'sneeze'] },
        { answer: 'name',  choices: ['name',  'noodle','nest',     'newt'] },
        { answer: 'wit',   choices: ['wit',   'wig',   'wagon',    'walnut'] },
      ],
      voice: {
        // English theatrical voice if available
        hints: [/daniel/i, /serena/i, /oliver/i, /martha/i, /microsoft (george|hazel)/i, /alex/i],
        rate: 0.80, pitch: 0.94,
      },
    },
  },
  {
    id: 'eiffel',
    title: 'The Eiffel Tower',
    subtitle: 'Paris, 1889',
    collection: 'world',
    eraLabel: 'Belle Époque',
    eraColor: '#C77F90',
    bgPreview: '#F5D5DC',
    fact: "Built for the 1889 World\u2019s Fair, the Eiffel Tower used 18,000 iron pieces and 2.5 million rivets. For 41 years, it was the tallest structure on Earth.",
    Component: EiffelSVG,
    regions: ['sky','sun','cloud','building-l-1','roof-l-1','building-l-2','roof-l-2','building-r-1','roof-r-1','building-r-2','roof-r-2','flag-blue','flag-white','flag-red','embankment','seine','boat-cabin','boat-hull','tower-base','tower-arch','tower-feet','platform-1','tower-mid','platform-2','tower-top','platform-3','tower-peak','banner'],
    readingLevel: { lexile: 780, gradeBand: '3–4', guidedReading: 'N', wordCount: 22, complexity: 'Moderate' },
    keyVocab: ['liberty', 'iron', 'engineer', 'tricolor'],
    standards: ['RI.4.4', 'RI.3.7', 'SL.4.2', 'L.4.4'],
    quest: {
      heading: 'A Parisian Welcome',
      author: 'France · 1889',
      lines: [
        'I am a tower of {0}',
        'rising above the silver river {1}.',
        'My country stands for {2}, equality, and brotherhood.',
      ],
      blanks: [
        { answer: 'iron',    choices: ['iron',    'icing',   'ivy',      'igloo'] },
        { answer: 'Seine',   choices: ['Seine',   'Salt',    'Snack',    'Square'] },
        { answer: 'liberty', choices: ['liberty', 'laundry', 'lollipop', 'lemonade'] },
      ],
      voice: {
        // Slightly lilting European narrator
        hints: [/thomas/i, /audrey/i, /amelie/i, /daniel/i, /serena/i, /alex/i, /microsoft (henri|julie|hazel)/i],
        rate: 0.82, pitch: 0.96,
      },
    },
  },
];

if (window.PAGES_DATA && Array.isArray(window.PAGES_DATA)) {
  EUROPE_HISTORY_PAGES.forEach(p => window.PAGES_DATA.push(p));
}

Object.assign(window, { ColosseumSVG, CastleSVG, ShakespeareSVG, EiffelSVG });
