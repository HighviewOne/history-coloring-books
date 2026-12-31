// =================================================================
// History Coloring Books — page data + SVG line art for each scene.
// Each page exports a React component that renders the coloring SVG.
// Regions carry data-region and fire onRegion(id) on click.
// =================================================================

const STROKE = '#1A1A22';
const STROKE_W = 3.2;

// Pass onRegion={null} for display-only renders (thumbnails, celebration):
// the regions then take no clicks and no keyboard focus.
const reg = (fills, onRegion, id) => {
  const fill = fills[id] || '#FFFFFF';
  if (!onRegion) return { 'data-region': id, fill, style: { transition: 'fill 220ms ease-out' } };
  return {
    'data-region': id,
    fill,
    onClick: (e) => { e.stopPropagation(); onRegion(id); },
    // Keyboard coloring: Tab to a region, Enter or Space fills it.
    tabIndex: 0,
    role: 'button',
    'aria-label': id.replace(/[-_]+/g, ' ') + (fill !== '#FFFFFF' ? ', colored' : ''),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onRegion(id); }
    },
    style: { cursor: 'pointer', transition: 'fill 220ms ease-out' },
  };
};

function StarShape({ cx, cy, size = 22, id, fills, onRegion, points = 5 }) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / points;
    const rr = i % 2 ? size * 0.42 : size;
    pts.push(`${cx + rr * Math.cos(ang)},${cy + rr * Math.sin(ang)}`);
  }
  return <polygon points={pts.join(' ')} {...reg(fills, onRegion, id)} />;
}

// ============================================================
// 1. LIBERTY BELL — 1776
// ============================================================
function LibertyBellSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky background */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* corner stars */}
      <g style={alive ? { animation: 'twinkle 1.6s ease-in-out infinite' } : null}>
        <StarShape cx={90} cy={90} size={22} id="star-tl" fills={fills} onRegion={onRegion} />
      </g>
      <g style={alive ? { animation: 'twinkle 1.6s ease-in-out infinite', animationDelay: '0.4s' } : null}>
        <StarShape cx={510} cy={90} size={22} id="star-tr" fills={fills} onRegion={onRegion} />
      </g>
      {/* ground platform */}
      <path d="M 60 510 Q 300 480 540 510 L 540 560 L 60 560 Z" {...reg(fills, onRegion, 'ground')} />
      {/* yoke (wood beam) */}
      <rect x="180" y="120" width="240" height="34" rx="6" {...reg(fills, onRegion, 'yoke')} />
      <rect x="195" y="154" width="14" height="22" {...reg(fills, onRegion, 'post-l')} />
      <rect x="391" y="154" width="14" height="22" {...reg(fills, onRegion, 'post-r')} />
      {/* bell group — alive animation rocks it */}
      <g style={alive ? { animation: 'wave-flag 1.8s ease-in-out infinite', transformOrigin: '300px 130px' } : null}>
        {/* crown loop */}
        <path d="M 280 120 Q 280 88 300 88 Q 320 88 320 120 Z" {...reg(fills, onRegion, 'crown')} />
        {/* bell body */}
        <path d="M 215 176 L 385 176 L 415 390 L 185 390 Z" {...reg(fills, onRegion, 'body')} />
        {/* decoration band line */}
        <line x1="220" y1="226" x2="380" y2="226" stroke={STROKE} strokeWidth="2.4" />
        <line x1="218" y1="240" x2="382" y2="240" stroke={STROKE} strokeWidth="1.6" />
        {/* rim (wider lip) */}
        <path d="M 170 390 L 430 390 L 425 432 L 175 432 Z" {...reg(fills, onRegion, 'rim')} />
        {/* foot */}
        <rect x="195" y="432" width="210" height="18" rx="3" {...reg(fills, onRegion, 'foot')} />
        {/* clapper */}
        <ellipse cx="300" cy="380" rx="22" ry="28" {...reg(fills, onRegion, 'clapper')} />
        {/* crack — outline only (non-colorable) */}
        <path d="M 348 188 Q 340 230 358 270 Q 346 312 362 358" fill="none" stroke={STROKE} strokeWidth="3" />
      </g>
      {/* banner with date */}
      <path d="M 90 470 L 510 470 L 490 514 L 110 514 Z" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="503" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="30" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>JULY 4 · 1776</text>
      {/* corner small stars */}
      <StarShape cx={70} cy={280} size={14} id="star-l" fills={fills} onRegion={onRegion} />
      <StarShape cx={530} cy={280} size={14} id="star-r" fills={fills} onRegion={onRegion} />
    </svg>
  );
}

// ============================================================
// 2. PRESIDENT LINCOLN — Gettysburg Address
// ============================================================
function LincolnSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky panel */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* twinkling stars */}
      <g style={alive ? { animation: 'twinkle 1.4s ease-in-out infinite' } : null}>
        <StarShape cx={90} cy={130} size={14} id="star-1" fills={fills} onRegion={onRegion} />
        <StarShape cx={520} cy={120} size={14} id="star-2" fills={fills} onRegion={onRegion} />
        <StarShape cx={140} cy={70} size={10} id="star-3" fills={fills} onRegion={onRegion} />
        <StarShape cx={470} cy={70} size={10} id="star-4" fills={fills} onRegion={onRegion} />
      </g>
      {/* podium plaque */}
      <rect x="120" y="500" width="360" height="64" rx="8" {...reg(fills, onRegion, 'plaque')} />
      <text x="300" y="540" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="26" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>16TH PRESIDENT</text>
      {/* shoulders / coat */}
      <path d="M 100 500 Q 100 420 200 400 L 400 400 Q 500 420 500 500 Z" {...reg(fills, onRegion, 'coat')} />
      {/* lapel-l */}
      <path d="M 240 400 L 300 472 L 300 500 L 230 500 Z" {...reg(fills, onRegion, 'lapel-l')} />
      {/* lapel-r */}
      <path d="M 360 400 L 300 472 L 300 500 L 370 500 Z" {...reg(fills, onRegion, 'lapel-r')} />
      {/* shirt collar */}
      <path d="M 280 400 L 320 400 L 312 444 L 288 444 Z" {...reg(fills, onRegion, 'shirt')} />
      {/* bow tie */}
      <path d="M 300 444 L 268 432 L 268 462 L 300 450 L 332 462 L 332 432 Z" {...reg(fills, onRegion, 'bowtie')} />
      {/* neck */}
      <path d="M 280 360 L 320 360 L 322 400 L 278 400 Z" {...reg(fills, onRegion, 'neck')} />
      {/* face */}
      <path d="M 222 240 Q 222 340 300 372 Q 378 340 378 240 Q 378 180 300 180 Q 222 180 222 240 Z" {...reg(fills, onRegion, 'face')} />
      {/* hair sides */}
      <path d="M 222 240 Q 210 220 218 198 Q 234 178 252 178 L 252 220 Q 232 232 222 240 Z" {...reg(fills, onRegion, 'hair-l')} />
      <path d="M 378 240 Q 390 220 382 198 Q 366 178 348 178 L 348 220 Q 368 232 378 240 Z" {...reg(fills, onRegion, 'hair-r')} />
      {/* beard along jaw */}
      <path d="M 246 320 Q 232 360 256 384 Q 300 408 344 384 Q 368 360 354 320 Q 300 348 246 320 Z" {...reg(fills, onRegion, 'beard')} />
      {/* eyes — non-colorable */}
      <circle cx="268" cy="252" r="4.5" fill={STROKE} stroke="none" />
      <circle cx="332" cy="252" r="4.5" fill={STROKE} stroke="none" />
      <path d="M 254 240 Q 268 232 282 240" fill="none" stroke={STROKE} strokeWidth="2.6" />
      <path d="M 318 240 Q 332 232 346 240" fill="none" stroke={STROKE} strokeWidth="2.6" />
      {/* nose & mouth */}
      <path d="M 300 258 L 290 296 Q 296 304 304 304 Q 312 304 308 296 Z" fill="none" stroke={STROKE} strokeWidth="2.4" />
      <path d="M 280 318 Q 300 326 320 318" fill="none" stroke={STROKE} strokeWidth="2.6" />
      {/* HAT — stovepipe — rocks slightly when alive */}
      <g style={alive ? { animation: 'gentle-bob 2.4s ease-in-out infinite', transformOrigin: '300px 180px' } : null}>
        <rect x="218" y="174" width="164" height="14" rx="3" {...reg(fills, onRegion, 'hat-brim')} />
        <rect x="232" y="58" width="136" height="120" rx="4" {...reg(fills, onRegion, 'hat-top')} />
        <rect x="232" y="148" width="136" height="20" {...reg(fills, onRegion, 'hat-band')} />
      </g>
    </svg>
  );
}

// ============================================================
// 3. DR. KING — I Have a Dream (at the podium)
// ============================================================
function MLKSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* sun + rays */}
      <g style={alive ? { animation: 'spin-slow 22s linear infinite', transformOrigin: '300px 130px' } : null}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 12;
          const x1 = 300 + Math.cos(a) * 78, y1 = 130 + Math.sin(a) * 78;
          const x2 = 300 + Math.cos(a) * 108, y2 = 130 + Math.sin(a) * 108;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={STROKE} strokeWidth="3" />;
        })}
      </g>
      <circle cx="300" cy="130" r="58" {...reg(fills, onRegion, 'sun')} />
      {/* clouds */}
      <path d="M 70 200 Q 70 174 96 174 Q 100 156 122 156 Q 144 156 148 174 Q 174 174 174 200 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 426 220 Q 426 196 450 196 Q 454 180 474 180 Q 494 180 498 196 Q 522 196 522 220 Z" {...reg(fills, onRegion, 'cloud-r')} />
      {/* crowd silhouette base */}
      <path d="M 20 488 Q 80 466 140 488 Q 200 466 260 488 Q 320 466 380 488 Q 440 466 500 488 Q 560 470 580 488 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'crowd')} />
      {/* podium */}
      <path d="M 220 380 L 380 380 L 400 480 L 200 480 Z" {...reg(fills, onRegion, 'podium')} />
      <rect x="240" y="402" width="120" height="42" rx="4" {...reg(fills, onRegion, 'podium-seal')} />
      <text x="300" y="430" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>1963</text>
      {/* microphone */}
      <line x1="300" y1="380" x2="300" y2="328" stroke={STROKE} strokeWidth="3" />
      {/* suit */}
      <path d="M 220 380 Q 220 320 300 308 Q 380 320 380 380 Z" {...reg(fills, onRegion, 'suit')} />
      {/* lapels */}
      <path d="M 256 320 L 300 360 L 300 380 L 240 380 Z" {...reg(fills, onRegion, 'lapel-l')} />
      <path d="M 344 320 L 300 360 L 300 380 L 360 380 Z" {...reg(fills, onRegion, 'lapel-r')} />
      {/* shirt collar */}
      <path d="M 286 308 L 314 308 L 308 348 L 292 348 Z" {...reg(fills, onRegion, 'shirt')} />
      {/* tie */}
      <path d="M 296 348 L 304 348 L 312 380 L 288 380 Z" {...reg(fills, onRegion, 'tie')} />
      {/* neck */}
      <path d="M 285 280 L 315 280 L 314 308 L 286 308 Z" {...reg(fills, onRegion, 'neck')} />
      {/* head */}
      <ellipse cx="300" cy="248" rx="46" ry="52" {...reg(fills, onRegion, 'face')} />
      {/* hair cap */}
      <path d="M 254 240 Q 252 196 300 192 Q 348 196 346 240 Q 326 218 300 218 Q 274 218 254 240 Z" {...reg(fills, onRegion, 'hair')} />
      {/* face features */}
      <circle cx="284" cy="246" r="3" fill={STROKE} stroke="none" />
      <circle cx="316" cy="246" r="3" fill={STROKE} stroke="none" />
      <path d="M 296 260 L 298 274 L 304 274 L 302 260" fill="none" stroke={STROKE} strokeWidth="2" />
      <path d="M 286 282 Q 300 290 314 282" fill="none" stroke={STROKE} strokeWidth="2.4" />
      <path d="M 286 290 Q 300 296 314 290" fill="none" stroke={STROKE} strokeWidth="2" />
      {/* small mustache */}
      <path d="M 288 270 Q 300 274 312 270" fill="none" stroke={STROKE} strokeWidth="2.4" />
    </svg>
  );
}

// ============================================================
// 4. GREAT PYRAMID & SPHINX — Ancient Egypt
// ============================================================
function PyramidSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.2s ease-in-out infinite', transformOrigin: '484px 110px' } : null}>
      <circle cx="484" cy="110" r="44" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 80 120 Q 80 98 104 98 Q 111 82 133 82 Q 155 82 160 98 Q 182 98 182 120 Z" {...reg(fills, onRegion, 'cloud')} />
      {/* smaller pyramids behind */}
      <path d="M 24 456 L 100 350 L 176 456 Z" {...reg(fills, onRegion, 'pyramid-small-l')} />
      <path d="M 400 456 L 480 330 L 560 456 Z" {...reg(fills, onRegion, 'pyramid-small-r')} />
      {/* the Great Pyramid: two faces and the lines of its stone blocks */}
      <path d="M 290 144 L 340 464 L 512 456 Z" {...reg(fills, onRegion, 'pyramid-shade')} />
      <path d="M 290 144 L 70 456 L 340 464 Z" {...reg(fills, onRegion, 'pyramid-light')} />
      <path d="M 240 215 L 301 217 M 200 272 L 310 275 M 157 333 L 320 337 M 114 394 L 329 398 M 301 217 L 340 214 M 310 275 L 381 271 M 320 337 L 424 332 M 329 398 L 467 392" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      {/* sand */}
      <path d="M 20 452 Q 200 440 320 458 Q 440 442 580 454 L 580 552 Q 580 580 552 580 L 48 580 Q 20 580 20 552 Z" {...reg(fills, onRegion, 'sand')} />
      {/* palm tree */}
      <path d="M 504 548 Q 514 460 508 380 L 524 380 Q 530 460 532 548 Z" {...reg(fills, onRegion, 'palm-trunk')} />
      <path d="M 509 410 L 526 406 M 511 436 L 528 432 M 511 462 L 530 458 M 509 488 L 531 484 M 507 514 L 532 510" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 516 374 Q 474 378 450 424 Q 486 398 518 390 Z" {...reg(fills, onRegion, 'palm-leaf-d')} />
      <path d="M 516 374 Q 552 380 566 424 Q 542 400 514 390 Z" {...reg(fills, onRegion, 'palm-leaf-dr')} />
      <path d="M 516 372 Q 470 330 426 370 Q 472 364 516 386 Z" {...reg(fills, onRegion, 'palm-leaf-l')} />
      <path d="M 516 372 Q 546 332 574 374 Q 546 366 516 386 Z" {...reg(fills, onRegion, 'palm-leaf-r')} />
      <path d="M 514 376 Q 498 316 444 312 Q 490 336 508 380 Z" {...reg(fills, onRegion, 'palm-leaf-u')} />
      <path d="M 518 376 Q 528 318 570 314 Q 540 338 524 380 Z" {...reg(fills, onRegion, 'palm-leaf-ur')} />
      <path d="M 506 384 Q 498 402 510 406 Q 522 402 514 384 Z M 518 384 Q 512 404 524 408 Q 536 402 526 384 Z" {...reg(fills, onRegion, 'dates')} />
      {/* ---- SPHINX: a lion lying down, with a pharaoh’s head ---- */}
      <path d="M 158 562 L 150 500 Q 170 466 214 468 Q 280 470 312 484 Q 340 500 340 562 Z" {...reg(fills, onRegion, 'sphinx-body')} />
      <path d="M 262 562 Q 252 508 296 502 Q 338 506 340 562 Z" {...reg(fills, onRegion, 'sphinx-haunch')} />
      <path d="M 340 556 Q 366 556 362 530 Q 360 518 370 516 Q 380 522 374 540 Q 368 570 340 568 Z" {...reg(fills, onRegion, 'sphinx-tail')} />
      <path d="M 104 476 L 160 476 L 172 540 L 92 540 Z" {...reg(fills, onRegion, 'sphinx-chest')} />
      <path d="M 40 562 L 40 548 Q 42 534 58 534 L 178 534 Q 190 536 190 562 Z" {...reg(fills, onRegion, 'sphinx-paws')} />
      <path d="M 40 549 L 188 549 M 50 536 L 50 548 M 62 534 L 62 548" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 76 498 Q 78 416 98 402 Q 132 382 166 402 Q 186 416 188 498 Q 172 506 158 498 L 106 498 Q 92 506 76 498 Z" {...reg(fills, onRegion, 'sphinx-head')} />
      <path d="M 84 446 L 104 450 M 80 464 L 106 466 M 78 482 L 106 482 M 180 446 L 160 450 M 184 464 L 158 466 M 186 482 L 158 482 M 104 414 Q 132 402 160 414" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 104 422 Q 132 408 160 422 L 159 464 Q 152 486 132 490 Q 112 486 105 464 Z" {...reg(fills, onRegion, 'sphinx-face')} />
      <circle cx="120" cy="443" r="2.8" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="144" cy="443" r="2.8" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 112 434 Q 120 430 127 434 M 137 434 Q 144 430 152 434 M 129 452 L 128 460 L 136 460 M 121 472 Q 132 478 143 472" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      {/* Khufu’s name in a cartouche */}
      <rect x="384" y="516" width="108" height="44" rx="21" {...reg(fills, onRegion, 'cartouche')} />
      <text x="438" y="545" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="21" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>KHUFU</text>
    </svg>
  );
}

// ============================================================
// 5. STATUE OF LIBERTY
// ============================================================
function LibertySVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <StarShape cx={532} cy={66} size={14} id="star-1" fills={fills} onRegion={onRegion} />
      <StarShape cx={74} cy={86} size={14} id="star-2" fills={fills} onRegion={onRegion} />
      <path d="M 424 136 Q 424 114 448 114 Q 455 98 477 98 Q 499 98 504 114 Q 526 114 526 136 Z" {...reg(fills, onRegion, 'cloud')} />
      <path d="M 20 494 Q 80 484 140 494 Q 200 484 260 494 Q 320 484 380 494 Q 440 484 500 494 Q 550 486 580 494 L 580 552 Q 580 580 552 580 L 48 580 Q 20 580 20 552 Z" {...reg(fills, onRegion, 'water')} />
      {/* sailboat */}
      <path d="M 88 424 L 88 486 L 132 486 Z" {...reg(fills, onRegion, 'boat-sail')} />
      <path d="M 50 490 L 142 490 Q 134 512 120 512 L 72 512 Q 58 510 50 490 Z" {...reg(fills, onRegion, 'boat')} />
      <path d="M 88 490 L 88 418" fill="none" strokeWidth="3" style={{ pointerEvents: 'none' }} />
      {/* island and pedestal */}
      <path d="M 176 500 L 424 500 L 446 520 L 154 520 Z" {...reg(fills, onRegion, 'island')} />
      <path d="M 240 414 L 360 414 L 374 500 L 226 500 Z" {...reg(fills, onRegion, 'pedestal')} />
      <rect x="230" y="398" width="140" height="18" rx="2" {...reg(fills, onRegion, 'pedestal-top')} />
      <rect x="260" y="434" width="80" height="40" {...reg(fills, onRegion, 'pedestal-plaque')} />
      <path d="M 276 434 L 276 474 M 292 434 L 292 474 M 308 434 L 308 474 M 324 434 L 324 474" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* torch, held high in her right hand (on our left) */}
      <path d="M 189 74 L 207 74 L 203 148 L 193 148 Z" {...reg(fills, onRegion, 'torch-handle')} />
      <path d="M 174 62 L 222 62 L 214 80 L 182 80 Z" {...reg(fills, onRegion, 'torch-cup')} />
  <g style={alive ? { animation: 'flame-flicker 0.6s ease-in-out infinite', transformOrigin: '198px 62px' } : null}>
      <path d="M 198 62 Q 174 56 184 38 Q 190 44 192 28 Q 200 34 206 28 Q 206 40 212 38 Q 222 56 198 62 Z" {...reg(fills, onRegion, 'flame')} />
      </g>
      <path d="M 280 208 Q 236 186 210 122 L 188 126 Q 200 202 262 240 Z" {...reg(fills, onRegion, 'arm-r')} />
      <circle cx="198" cy="122" r="13" {...reg(fills, onRegion, 'hand-r')} />
      <path d="M 189 118 L 207 118 M 188 125 L 208 125" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      {/* robe */}
      <path d="M 260 250 Q 246 320 240 398 L 360 398 Q 356 320 340 250 Z" {...reg(fills, onRegion, 'robe-skirt')} />
      <path d="M 276 300 Q 264 350 262 394 M 296 282 Q 288 340 286 394 M 316 274 Q 312 340 312 394 M 334 270 Q 336 340 338 394" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 260 252 Q 254 222 272 208 Q 300 196 328 208 Q 348 222 341 252 Q 300 270 260 252 Z" {...reg(fills, onRegion, 'robe-top')} />
      <path d="M 322 204 L 344 220 Q 322 282 250 334 L 254 302 Q 296 262 322 204 Z" {...reg(fills, onRegion, 'robe-drape')} />
      {/* tablet with the date of the Declaration of Independence */}
      <path d="M 344 238 L 420 224 L 430 314 L 354 328 Z" {...reg(fills, onRegion, 'tablet')} />
      <g transform="rotate(-10.5 387 276)" fill={STROKE} stroke="none" fontFamily="Fraunces, serif" fontSize="15" fontWeight="800" textAnchor="middle" style={{ pointerEvents: 'none' }}>
        <text x="394" y="253">JULY</text>
        <text x="394" y="271">IV</text>
        <text x="394" y="289">MDCC</text>
        <text x="394" y="307">LXXVI</text>
      </g>
      <path d="M 334 212 Q 362 236 360 290 L 372 318 Q 384 316 386 326 Q 380 340 358 334 Q 342 326 340 296 Q 342 264 328 250 Z" {...reg(fills, onRegion, 'arm-l')} />
      {/* head and crown */}
      <path d="M 288 180 L 312 180 L 316 208 Q 300 218 284 208 Z" {...reg(fills, onRegion, 'neck')} />
      {[0, 1, 2, 3, 4, 5, 6].map(i => {
        const a = (-90 + (i - 3) * 21) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
        const at = (r, side) => `${(300 + c * r - s * side).toFixed(1)},${(152 + s * r + c * side).toFixed(1)}`;
        return <polygon key={i} points={`${at(28, -6)} ${at(68, 0)} ${at(28, 6)}`} {...reg(fills, onRegion, `crown-${i}`)} />;
      })}
      <path d="M 272 176 Q 262 120 300 118 Q 338 120 328 176 Q 300 196 272 176 Z" {...reg(fills, onRegion, 'hair')} />
      <path d="M 278 148 Q 300 138 322 148 Q 326 174 312 188 Q 300 198 288 188 Q 274 174 278 148 Z" {...reg(fills, onRegion, 'face')} />
      <path d="M 268 142 Q 300 118 332 142 L 329 126 Q 300 102 271 126 Z" {...reg(fills, onRegion, 'crown-band')} />
      <circle cx="291" cy="161" r="2.4" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="309" cy="161" r="2.4" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 285 153 L 296 153 M 304 153 L 315 153 M 300 162 L 297 173 L 302 173 M 293 182 L 307 182" fill="none" strokeWidth="1.8" style={{ pointerEvents: 'none' }} />
      {/* banner */}
      <rect x="180" y="530" width="240" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="556" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>NEW YORK · 1886</text>
    </svg>
  );
}

// ============================================================
// 6. PARTHENON — Ancient Greece
// ============================================================
function ParthenonSVG({ fills, onRegion, alive }) {
  const cols = [120, 196, 272, 348, 424, 500];
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* sun */}
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '510px 100px' } : null}>
        <circle cx="510" cy="100" r="40" {...reg(fills, onRegion, 'sun')} />
      </g>
      {/* clouds */}
      <path d="M 60 80 Q 60 60 82 60 Q 88 46 108 46 Q 128 46 132 60 Q 152 60 152 80 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 240 130 Q 240 114 258 114 Q 262 102 280 102 Q 298 102 302 114 Q 320 114 320 130 Z" {...reg(fills, onRegion, 'cloud-r')} />
      {/* hills */}
      <path d="M 20 460 Q 200 410 380 440 Q 480 422 580 460 L 580 500 L 20 500 Z" {...reg(fills, onRegion, 'hill-far')} />
      <path d="M 20 480 Q 160 450 320 490 Q 440 470 580 490 L 580 540 L 20 540 Z" {...reg(fills, onRegion, 'hill-near')} />
      {/* pediment (triangle roof) */}
      <polygon points="90,220 510,220 300,140" {...reg(fills, onRegion, 'pediment')} />
      {/* triangle inset (sculpture band) */}
      <polygon points="140,212 460,212 300,160" {...reg(fills, onRegion, 'pediment-relief')} />
      {/* entablature (band below) */}
      <rect x="80" y="220" width="440" height="36" {...reg(fills, onRegion, 'frieze')} />
      <rect x="80" y="256" width="440" height="22" {...reg(fills, onRegion, 'architrave')} />
      {/* triglyphs (small black blocks) — outline only */}
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={108 + i * 60} y={226} width="14" height="24" fill={STROKE} stroke="none" />
      ))}
      {/* steps */}
      <rect x="60" y="468" width="480" height="20" {...reg(fills, onRegion, 'step-1')} />
      <rect x="46" y="488" width="508" height="22" {...reg(fills, onRegion, 'step-2')} />
      {/* columns */}
      {cols.map((x, i) => (
        <g key={i}>
          <rect x={x - 4} y="282" width="50" height="6" {...reg(fills, onRegion, `cap-${i}`)} />
          <rect x={x} y="288" width="42" height="180" {...reg(fills, onRegion, `col-${i}`)} />
          {/* flutes — non-colorable */}
          {Array.from({length:5}).map((_,k) => (
            <line key={k} x1={x + 5 + k*8} y1={290} x2={x + 5 + k*8} y2={466} stroke={STROKE} strokeWidth="1.2" />
          ))}
        </g>
      ))}
      {/* olive tree */}
      <path d="M 530 540 Q 532 480 522 420 Q 528 480 540 540 Z" {...reg(fills, onRegion, 'olive-trunk')} />
      <g style={alive ? { animation: 'wave-flag 3s ease-in-out infinite', transformOrigin: '530px 420px' } : null}>
        <ellipse cx="510" cy="408" rx="34" ry="22" {...reg(fills, onRegion, 'olive-leaf-l')} />
        <ellipse cx="556" cy="404" rx="32" ry="22" {...reg(fills, onRegion, 'olive-leaf-r')} />
        <ellipse cx="530" cy="378" rx="28" ry="22" {...reg(fills, onRegion, 'olive-leaf-t')} />
      </g>
      {/* sign */}
      <rect x="200" y="520" width="200" height="42" rx="6" {...reg(fills, onRegion, 'sign')} />
      <text x="300" y="548" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>ATHENS · 447 BC</text>
    </svg>
  );
}

// ============================================================
// PAGE METADATA + SPEECH/QUEST DATA
// ============================================================

// Helper to count colorable regions from a component by rendering once into a fake DOM.
// Instead we manually count — cheaper at runtime.

const PAGES_DATA = [
  {
    id: 'liberty-bell',
    title: 'The Liberty Bell',
    subtitle: 'Independence Hall, 1776',
    collection: 'us',
    eraLabel: 'American Revolution',
    eraColor: '#C8102E',
    bgPreview: '#FBE9D0',
    fact: "The Liberty Bell weighs over a ton and rang to announce big moments of freedom in America's earliest days.",
    Component: LibertyBellSVG,
    readingLevel: { lexile: 850, gradeBand: '4–5', guidedReading: 'P', wordCount: 32, complexity: 'Challenging' },
    keyVocab: ['liberty', 'equal', 'endowed', 'unalienable', 'self-evident'],
    standards: ['RI.4.4', 'RI.4.1', 'SL.4.2', 'L.4.4'],
    regions: ['sky','star-tl','star-tr','star-l','star-r','ground','yoke','post-l','post-r','crown','body','rim','foot','clapper','banner'],
    quest: {
      heading: 'Declaration of Independence',
      author: 'Thomas Jefferson · 1776',
      lines: [
        'We hold these truths to be {0},',
        'that all men are created {1},',
        'that they are endowed by their Creator',
        'with certain unalienable {2}.',
      ],
      blanks: [
        { answer: 'self-evident', choices: ['self-evident', 'silly', 'ancient', 'sleepy'] },
        { answer: 'equal',        choices: ['equal', 'royal', 'sneaky', 'famous'] },
        { answer: 'Rights',       choices: ['Rights', 'Snacks', 'Dragons', 'Recipes'] },
      ],
      voice: {
        hints: [/daniel/i, /alex/i, /tom/i, /aaron/i, /microsoft (guy|mark|davis)/i, /fred/i],
        rate: 0.82, pitch: 0.92,
      },
    },
  },
  {
    id: 'lincoln',
    title: 'President Lincoln',
    subtitle: 'Gettysburg, 1863',
    collection: 'us',
    eraLabel: 'Civil War',
    eraColor: '#1B4965',
    bgPreview: '#E5DCC9',
    fact: "Abraham Lincoln gave the Gettysburg Address in just over two minutes — but its 272 words changed how we think about the country.",
    Component: LincolnSVG,
    readingLevel: { lexile: 760, gradeBand: '3–4', guidedReading: 'N', wordCount: 35, complexity: 'Moderate' },
    keyVocab: ['score', 'continent', 'conceived', 'proposition', 'dedicated'],
    standards: ['RI.3.4', 'RI.4.1', 'SL.3.2', 'L.3.4'],
    regions: ['sky','star-1','star-2','star-3','star-4','plaque','coat','lapel-l','lapel-r','shirt','bowtie','neck','face','hair-l','hair-r','beard','hat-brim','hat-top','hat-band'],
    quest: {
      heading: 'The Gettysburg Address',
      author: 'Abraham Lincoln · 1863',
      lines: [
        'Four score and seven {0} ago',
        'our fathers brought forth on this continent,',
        'a new {1}, conceived in Liberty,',
        'and dedicated to the proposition that all',
        'men are created {2}.',
      ],
      blanks: [
        { answer: 'years',  choices: ['years', 'pizzas', 'hours', 'songs'] },
        { answer: 'nation', choices: ['nation', 'puppy', 'bakery', 'forest'] },
        { answer: 'equal',  choices: ['equal', 'tired', 'silly', 'orange'] },
      ],
      voice: {
        // Slow, deeper, deliberate — closer to a thoughtful older orator
        hints: [/daniel/i, /bruce/i, /tom/i, /aaron/i, /alex/i, /fred/i, /reed/i, /microsoft (mark|guy|davis)/i],
        rate: 0.72, pitch: 0.78,
      },
    },
  },
  {
    id: 'mlk',
    title: 'Dr. Martin Luther King Jr.',
    subtitle: 'Lincoln Memorial, 1963',
    collection: 'us',
    eraLabel: 'Civil Rights',
    eraColor: '#7A1A78',
    bgPreview: '#FFE9B8',
    fact: "Dr. King spoke to about 250,000 people at the Lincoln Memorial during the March on Washington, calling for jobs, freedom, and equal rights for Black Americans.",
    Component: MLKSVG,
    readingLevel: { lexile: 700, gradeBand: '3–4', guidedReading: 'M', wordCount: 30, complexity: 'Moderate' },
    keyVocab: ['dream', 'creed', 'meaning', 'rise'],
    standards: ['RI.3.4', 'RI.3.1', 'SL.3.2'],
    regions: ['sky','sun','cloud-l','cloud-r','crowd','podium','podium-seal','suit','lapel-l','lapel-r','shirt','tie','neck','face','hair'],
    quest: {
      heading: '"I Have a Dream"',
      author: 'Dr. Martin Luther King Jr. · 1963',
      lines: [
        'I have a {0} that one day',
        'this {1} will rise up',
        'and live out the true meaning of its creed:',
        '"all men are created {2}."',
      ],
      blanks: [
        { answer: 'dream',  choices: ['dream', 'sandwich', 'puppy', 'wagon'] },
        { answer: 'nation', choices: ['nation', 'kitchen', 'planet', 'school'] },
        { answer: 'equal',  choices: ['equal', 'ticklish', 'shiny', 'tall'] },
      ],
      voice: {
        // Resonant, hopeful — measured pace with warmth
        hints: [/aaron/i, /daniel/i, /reed/i, /tom/i, /alex/i, /microsoft (guy|mark|davis)/i],
        rate: 0.78, pitch: 0.86,
      },
    },
  },
  {
    id: 'pyramid',
    title: 'The Great Pyramid',
    subtitle: 'Giza, Ancient Egypt',
    collection: 'world',
    eraLabel: 'Ancient Egypt',
    eraColor: '#C58D2A',
    bgPreview: '#F6DEB0',
    fact: "The Great Pyramid was built about 4,500 years ago and stayed the tallest building on Earth for nearly 4,000 years.",
    Component: PyramidSVG,
    readingLevel: { lexile: 580, gradeBand: '2–3', guidedReading: 'K', wordCount: 24, complexity: 'Easy' },
    keyVocab: ['pyramid', 'pharaoh', 'desert', 'peak'],
    standards: ['RI.2.4', 'RI.2.1', 'RI.3.7'],
    regions: ['sky','sun','cloud','pyramid-small-l','pyramid-small-r','pyramid-shade','pyramid-light','sand','palm-trunk','palm-leaf-d','palm-leaf-dr','palm-leaf-l','palm-leaf-r','palm-leaf-u','palm-leaf-ur','dates','sphinx-body','sphinx-haunch','sphinx-tail','sphinx-chest','sphinx-paws','sphinx-head','sphinx-face','cartouche'],
    quest: {
      heading: 'A Pharaoh\u2019s Riddle',
      author: 'Ancient Egypt · c. 2560 BC',
      lines: [
        'I am the Great Pyramid, built for Pharaoh {0}.',
        'My stones were dragged across the desert {1}.',
        'I point my peak toward the shining {2}.',
      ],
      blanks: [
        { answer: 'Khufu', choices: ['Khufu', 'Caesar', 'Lincoln', 'Napoleon'] },
        { answer: 'sand',  choices: ['sand', 'snow', 'rain', 'jelly'] },
        { answer: 'sun',   choices: ['sun', 'moon', 'cloud', 'fish'] },
      ],
      voice: {
        // Deep, slow, mysterious — the pyramid speaking
        hints: [/bruce/i, /daniel/i, /tom/i, /fred/i, /albert/i, /microsoft mark/i],
        rate: 0.72, pitch: 0.72,
      },
    },
  },
  {
    id: 'liberty',
    title: 'Statue of Liberty',
    subtitle: 'New York Harbor, 1886',
    collection: 'us',
    eraLabel: 'Gilded Age',
    eraColor: '#2A9D8F',
    bgPreview: '#CFEAE3',
    fact: "Lady Liberty was a gift from France. Her tablet says JULY IV MDCCLXXVI — that's July 4, 1776 in Roman numerals!",
    Component: LibertySVG,
    readingLevel: { lexile: 740, gradeBand: '3–4', guidedReading: 'N', wordCount: 16, complexity: 'Moderate' },
    keyVocab: ['huddled', 'masses', 'yearning', 'colossus'],
    standards: ['RL.3.4', 'RL.4.1', 'SL.3.2', 'L.4.4'],
    regions: ['sky','star-1','star-2','cloud','water','boat-sail','boat','island','pedestal','pedestal-top','pedestal-plaque','torch-handle','torch-cup','flame','arm-r','hand-r','robe-skirt','robe-top','robe-drape','tablet','arm-l','neck','crown-0','crown-1','crown-2','crown-3','crown-4','crown-5','crown-6','hair','face','crown-band','banner'],
    quest: {
      heading: '"The New Colossus"',
      author: 'Emma Lazarus · 1883',
      lines: [
        'Give me your {0}, your poor,',
        'your huddled {1}',
        'yearning to breathe {2}.',
      ],
      blanks: [
        { answer: 'tired',  choices: ['tired', 'fluffy', 'tiny', 'noisy'] },
        { answer: 'masses', choices: ['masses', 'muffins', 'turtles', 'pillows'] },
        { answer: 'free',   choices: ['free', 'fast', 'fancy', 'frosty'] },
      ],
      voice: {
        // Warm female voice — Emma Lazarus's poem
        hints: [/samantha/i, /ava/i, /allison/i, /karen/i, /microsoft (aria|jenny|zira)/i, /susan/i],
        rate: 0.84, pitch: 1.06,
      },
    },
  },
  {
    id: 'parthenon',
    title: 'The Parthenon',
    subtitle: 'Acropolis of Athens',
    collection: 'world',
    eraLabel: 'Ancient Greece',
    eraColor: '#3D5A80',
    bgPreview: '#E2E4D6',
    fact: "The Parthenon was built atop a rocky hill called the Acropolis to honor Athena, the goddess who shares her name with the city of Athens.",
    Component: ParthenonSVG,
    readingLevel: { lexile: 620, gradeBand: '2–3', guidedReading: 'K', wordCount: 22, complexity: 'Easy' },
    keyVocab: ['Acropolis', 'goddess', 'protector'],
    standards: ['RI.2.4', 'RI.3.1', 'RI.3.7'],
    regions: ['sky','sun','cloud-l','cloud-r','hill-far','hill-near','pediment','pediment-relief','frieze','architrave','step-1','step-2','olive-trunk','olive-leaf-l','olive-leaf-r','olive-leaf-t','sign','cap-0','cap-1','cap-2','cap-3','cap-4','cap-5','col-0','col-1','col-2','col-3','col-4','col-5'],
    quest: {
      heading: 'A Greek Riddle',
      author: 'Ancient Athens · 447 BC',
      lines: [
        'I stand atop the rocky {0}.',
        'I was built for the goddess {1},',
        'the protector of the city of {2}.',
      ],
      blanks: [
        { answer: 'Acropolis', choices: ['Acropolis', 'Bakery', 'Beach', 'Lighthouse'] },
        { answer: 'Athena',    choices: ['Athena', 'Mercury', 'Cleo', 'Medusa'] },
        { answer: 'Athens',    choices: ['Athens', 'Rome', 'Paris', 'Sparta'] },
      ],
      voice: {
        // Stately, slightly oracular female — temple speaking
        hints: [/karen/i, /samantha/i, /ava/i, /allison/i, /microsoft (aria|jenny|zira)/i, /susan/i],
        rate: 0.82, pitch: 0.98,
      },
    },
  },
];

// ============================================================
// Crayon palette
// ============================================================
// White as a color. It looks the same as ERASER_HEX ('#FFFFFF' = not colored),
// but counts as colored: a child who leaves the clouds white can still finish.
const WHITE_HEX = '#FFFFFE';

const CRAYONS = [
  { name: 'Cherry',   hex: '#E63946' },
  { name: 'Orange',   hex: '#F77F00' },
  { name: 'Sunshine', hex: '#FFC857' },
  { name: 'Spring',   hex: '#90BE6D' },
  { name: 'Forest',   hex: '#2D6A4F' },
  { name: 'Sea',      hex: '#48BFE3' },
  { name: 'Sky',      hex: '#4361EE' },
  { name: 'Royal',    hex: '#3A0CA3' },
  { name: 'Plum',     hex: '#7209B7' },
  { name: 'Bubblegum',hex: '#F4A6BC' },
  { name: 'Sand',     hex: '#E0C9A6' },
  { name: 'Caramel',  hex: '#C9824C' },
  { name: 'Cocoa',    hex: '#7B4B25' },
  { name: 'Slate',    hex: '#4A5568' },
  { name: 'Ink',      hex: '#1B1B1B' },
  { name: 'Cloud',    hex: WHITE_HEX },
];

// Theme presets — used to flip CSS vars on the root container
const THEMES = {
  'warm-classroom': {
    label: 'Warm Classroom',
    vars: {
      '--paper': '#F6EFE0', '--paper-2': '#ECE2CC', '--ink': '#1F2933',
      '--ink-soft': '#4A5568', '--rule': '#D6C9AC',
      '--accent': '#C8102E', '--accent-2': '#1B4965', '--accent-3': '#E8A33D',
      '--bg-app': '#2C2418',
    }
  },
  'bright-playful': {
    label: 'Bright & Playful',
    vars: {
      '--paper': '#FFFDF5', '--paper-2': '#FFF3DD', '--ink': '#222244',
      '--ink-soft': '#5A5A88', '--rule': '#FFD9A8',
      '--accent': '#CF2236', '--accent-2': '#4361EE', '--accent-3': '#FFD23F',
      '--bg-app': '#FFC2C9',
    }
  },
  'parchment-museum': {
    label: 'Parchment Museum',
    vars: {
      '--paper': '#EFE3C8', '--paper-2': '#E1D2AE', '--ink': '#3A2A14',
      '--ink-soft': '#6A553B', '--rule': '#C1A875',
      '--accent': '#7A2018', '--accent-2': '#3D5A80', '--accent-3': '#B07B2A',
      '--bg-app': '#1E1610',
    }
  },
};

Object.assign(window, { PAGES_DATA, CRAYONS, THEMES, STROKE, StarShape, reg });
