// =================================================================
// Major points in United States history — 4 more coloring pages.
// Filling the gaps: Colonial (Mayflower), Westward Expansion
// (Lewis & Clark), early Industrial / aviation (Wright Brothers),
// and WWII home front (Rosie the Riveter).
// =================================================================

// ----- 11. THE MAYFLOWER — 1620 -----
function MayflowerSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* sun */}
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '110px 110px' } : null}>
        <circle cx="110" cy="110" r="32" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 370 90 Q 370 70 392 70 Q 398 56 418 56 Q 438 56 442 70 Q 462 70 462 90 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 200 140 Q 200 124 218 124 Q 222 112 240 112 Q 258 112 262 124 Q 280 124 280 140 Z" {...reg(fills, onRegion, 'cloud-r')} />
      {/* sea */}
      <path d="M 20 388 Q 200 380 380 388 Q 480 380 580 388 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'sea')} />
      <path d="M 80 426 Q 110 418 140 426" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <path d="M 480 442 Q 510 434 540 442" fill="none" stroke={STROKE} strokeWidth="1.6" />
      {/* ---- ship — slight bob ---- */}
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite' } : null}>
        {/* masts — non-colorable */}
        <line x1="200" y1="180" x2="200" y2="376" stroke={STROKE} strokeWidth="3" />
        <line x1="300" y1="146" x2="300" y2="376" stroke={STROKE} strokeWidth="3" />
        <line x1="400" y1="180" x2="400" y2="376" stroke={STROKE} strokeWidth="3" />
        {/* sails */}
        <path d="M 156 184 L 244 184 L 244 226 L 156 226 Z" {...reg(fills, onRegion, 'fore-top')} />
        <path d="M 148 236 L 252 236 L 252 318 L 148 318 Z" {...reg(fills, onRegion, 'fore-main')} />
        <path d="M 256 150 L 344 150 L 344 200 L 256 200 Z" {...reg(fills, onRegion, 'main-top')} />
        <path d="M 232 222 L 368 222 L 368 320 L 232 320 Z" {...reg(fills, onRegion, 'main-main')} />
        <path d="M 360 200 L 444 200 L 444 320 L 360 320 Z" {...reg(fills, onRegion, 'mizzen-sail')} />
        {/* yard lines (non-colorable) */}
        <line x1="148" y1="232" x2="252" y2="232" stroke={STROKE} strokeWidth="2" />
        <line x1="156" y1="184" x2="244" y2="184" stroke={STROKE} strokeWidth="2" />
        <line x1="232" y1="220" x2="368" y2="220" stroke={STROKE} strokeWidth="2" />
        <line x1="256" y1="150" x2="344" y2="150" stroke={STROKE} strokeWidth="2" />
        <line x1="360" y1="200" x2="444" y2="200" stroke={STROKE} strokeWidth="2" />
        {/* flags on masts */}
        <path d="M 200 180 L 222 168 L 200 156 Z" {...reg(fills, onRegion, 'flag-fore')} />
        <path d="M 300 146 L 322 134 L 300 122 Z" {...reg(fills, onRegion, 'flag-main')} />
        <path d="M 400 180 L 422 168 L 400 156 Z" {...reg(fills, onRegion, 'flag-mizzen')} />
        {/* hull */}
        <path d="M 128 340 L 472 340 L 460 388 Q 300 410 140 388 Z" {...reg(fills, onRegion, 'hull')} />
        {/* aft cabin (raised stern) */}
        <rect x="376" y="304" width="84" height="40" {...reg(fills, onRegion, 'stern-cabin')} />
        <rect x="386" y="314" width="14" height="14" {...reg(fills, onRegion, 'stern-window')} />
        {/* prow */}
        <path d="M 128 340 L 100 340 L 110 360 L 134 366 Z" {...reg(fills, onRegion, 'prow')} />
        {/* hull stripe */}
        <rect x="140" y="350" width="320" height="6" {...reg(fills, onRegion, 'hull-stripe')} />
        {/* portholes — non-colorable */}
        {[170, 210, 250, 290, 330].map(cx => (
          <circle key={cx} cx={cx} cy="370" r="3" fill={STROKE} stroke="none" />
        ))}
      </g>
      {/* ---- Plymouth Rock + Pilgrim ---- */}
      <g transform="translate(516, 480)">
        <path d="M -52 56 Q -54 28 -22 24 Q 8 20 30 28 Q 50 36 50 56 Z" {...reg(fills, onRegion, 'plymouth-rock')} />
        {/* coat */}
        <path d="M -16 26 Q -18 -10 0 -16 Q 18 -10 16 26 Z" {...reg(fills, onRegion, 'pilgrim-coat')} />
        <path d="M -10 -10 L 10 -10 L 10 0 L -10 0 Z" {...reg(fills, onRegion, 'pilgrim-collar')} />
        <ellipse cx="0" cy="-28" rx="10" ry="12" {...reg(fills, onRegion, 'pilgrim-face')} />
        {/* eyes */}
        <circle cx="-3" cy="-30" r="1.4" fill={STROKE} stroke="none" />
        <circle cx="3" cy="-30" r="1.4" fill={STROKE} stroke="none" />
        {/* hat */}
        <rect x="-14" y="-46" width="28" height="6" {...reg(fills, onRegion, 'pilgrim-hat-brim')} />
        <rect x="-9" y="-68" width="18" height="22" {...reg(fills, onRegion, 'pilgrim-hat-top')} />
        <rect x="-5" y="-58" width="10" height="5" fill="#E8A33D" stroke={STROKE} strokeWidth="1.4" />
      </g>
      {/* banner */}
      <rect x="170" y="528" width="260" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="554" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>PLYMOUTH · 1620</text>
    </svg>
  );
}

// ----- 12. LEWIS & CLARK / Corps of Discovery — 1804 -----
function LewisClarkSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '500px 100px' } : null}>
        <circle cx="500" cy="100" r="36" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 70 110 Q 70 90 92 90 Q 98 76 118 76 Q 138 76 142 90 Q 162 90 162 110 Z" {...reg(fills, onRegion, 'cloud')} />
      {/* far mountains */}
      <polygon points="40,340 180,180 320,340" {...reg(fills, onRegion, 'mountain-l')} />
      <polygon points="240,340 380,160 520,340" {...reg(fills, onRegion, 'mountain-c')} />
      <polygon points="420,340 540,210 600,340" {...reg(fills, onRegion, 'mountain-r')} />
      {/* snow caps */}
      <polygon points="180,180 200,210 160,210" {...reg(fills, onRegion, 'snow-l')} />
      <polygon points="380,160 408,200 352,200" {...reg(fills, onRegion, 'snow-c')} />
      {/* river */}
      <path d="M 20 540 Q 200 480 240 460 Q 300 440 380 420 Q 460 380 580 320 L 580 540 Z" {...reg(fills, onRegion, 'river')} />
      {/* bank — the strip of grass behind the river */}
      <path d="M 20 340 L 580 340 L 580 320 Q 460 380 380 420 Q 300 440 240 460 Q 200 480 20 540 Z" {...reg(fills, onRegion, 'bank')} />
      {/* trees */}
      <g transform="translate(70, 470)">
        <rect x="-4" y="0" width="8" height="36" {...reg(fills, onRegion, 'tree-trunk-1')} />
        <polygon points="-24,0 24,0 0,-54" {...reg(fills, onRegion, 'tree-leaves-1')} />
      </g>
      <g transform="translate(540, 390)">
        <rect x="-4" y="0" width="8" height="36" {...reg(fills, onRegion, 'tree-trunk-2')} />
        <polygon points="-24,0 24,0 0,-54" {...reg(fills, onRegion, 'tree-leaves-2')} />
      </g>
      {/* eagle in sky */}
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite' } : null}>
        <path d="M 340 130 Q 322 118 304 130 L 326 138 Q 340 142 354 138 L 376 130 Q 358 118 340 130 Z" {...reg(fills, onRegion, 'eagle-wings')} />
        <ellipse cx="340" cy="126" rx="6" ry="8" {...reg(fills, onRegion, 'eagle-head')} />
      </g>
      {/* ---- canoe with 3 figures ---- */}
      <g transform="translate(290, 458)">
        <path d="M -106 -2 Q -60 10 0 12 Q 60 10 106 -2 Q 84 28 0 30 Q -84 28 -106 -2 Z" {...reg(fills, onRegion, 'canoe')} />
        {/* paddles */}
        <line x1="-78" y1="-30" x2="-112" y2="22" stroke={STROKE} strokeWidth="3" />
        <line x1="78" y1="-30" x2="112" y2="22" stroke={STROKE} strokeWidth="3" />
        <ellipse cx="-116" cy="24" rx="9" ry="3" transform="rotate(-15 -116 24)" {...reg(fills, onRegion, 'paddle-l')} />
        <ellipse cx="116" cy="24" rx="9" ry="3" transform="rotate(15 116 24)" {...reg(fills, onRegion, 'paddle-r')} />
        {/* Lewis (back) */}
        <ellipse cx="-58" cy="-14" rx="14" ry="20" {...reg(fills, onRegion, 'lewis-coat')} />
        <circle cx="-58" cy="-38" r="11" {...reg(fills, onRegion, 'lewis-face')} />
        <path d="M -74 -45 L -42 -45 L -50 -54 L -66 -54 Z" {...reg(fills, onRegion, 'lewis-hat')} />
        <circle cx="-61" cy="-39" r="1.4" fill={STROKE} stroke="none" />
        <circle cx="-55" cy="-39" r="1.4" fill={STROKE} stroke="none" />
        {/* Sacagawea (middle) */}
        <ellipse cx="0" cy="-14" rx="14" ry="20" {...reg(fills, onRegion, 'sac-dress')} />
        <circle cx="0" cy="-38" r="11" {...reg(fills, onRegion, 'sac-face')} />
        <path d="M -10 -38 Q 0 -50 10 -38 L 10 -22 L -10 -22 Z" {...reg(fills, onRegion, 'sac-hair')} />
        <circle cx="-3" cy="-39" r="1.4" fill={STROKE} stroke="none" />
        <circle cx="3" cy="-39" r="1.4" fill={STROKE} stroke="none" />
        {/* pointing arm — non-colorable */}
        <line x1="10" y1="-26" x2="40" y2="-46" stroke={STROKE} strokeWidth="2.6" />
        {/* Clark (front) */}
        <ellipse cx="58" cy="-14" rx="14" ry="20" {...reg(fills, onRegion, 'clark-coat')} />
        <circle cx="58" cy="-38" r="11" {...reg(fills, onRegion, 'clark-face')} />
        <path d="M 42 -45 L 74 -45 L 66 -54 L 50 -54 Z" {...reg(fills, onRegion, 'clark-hat')} />
        <circle cx="55" cy="-39" r="1.4" fill={STROKE} stroke="none" />
        <circle cx="61" cy="-39" r="1.4" fill={STROKE} stroke="none" />
      </g>
      {/* banner */}
      <rect x="160" y="528" width="280" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="554" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>CORPS OF DISCOVERY · 1804</text>
    </svg>
  );
}

// ----- 13. WRIGHT BROTHERS' FIRST FLIGHT — 1903 -----
function WrightSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'sun-pulse 2.4s ease-in-out infinite', transformOrigin: '510px 100px' } : null}>
        <circle cx="510" cy="100" r="38" {...reg(fills, onRegion, 'sun')} />
      </g>
      <path d="M 80 140 Q 80 120 102 120 Q 108 106 128 106 Q 148 106 152 120 Q 172 120 172 140 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 360 80 Q 360 64 378 64 Q 382 52 400 52 Q 418 52 422 64 Q 440 64 440 80 Z" {...reg(fills, onRegion, 'cloud-r')} />
      {/* birds */}
      <path d="M 100 200 Q 110 195 120 200 Q 130 195 140 200" fill="none" stroke={STROKE} strokeWidth="2" />
      <path d="M 180 230 Q 190 225 200 230 Q 210 225 220 230" fill="none" stroke={STROKE} strokeWidth="2" />
      {/* dunes */}
      <path d="M 20 460 Q 200 422 380 460 Q 480 440 580 460 L 580 500 L 20 500 Z" {...reg(fills, onRegion, 'dune-far')} />
      <path d="M 20 500 Q 160 470 320 500 Q 440 480 580 500 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'sand')} />
      {/* launch rail (non-colorable) */}
      <line x1="60" y1="480" x2="540" y2="480" stroke={STROKE} strokeWidth="2.4" strokeDasharray="8 5" />
      {/* ---- Flyer in the air ---- */}
      <g transform="translate(310, 290)" style={alive ? { animation: 'gentle-bob 2.4s ease-in-out infinite' } : null}>
        {/* top wing */}
        <rect x="-130" y="-22" width="260" height="14" {...reg(fills, onRegion, 'top-wing')} />
        {/* bottom wing */}
        <rect x="-130" y="48" width="260" height="14" {...reg(fills, onRegion, 'bottom-wing')} />
        {/* struts — non-colorable */}
        {[-110, -70, -30, 30, 70, 110].map((x) => (
          <line key={x} x1={x} y1="-8" x2={x} y2="48" stroke={STROKE} strokeWidth="2" />
        ))}
        {/* diagonal wires */}
        <line x1="-110" y1="-8" x2="-70" y2="48" stroke={STROKE} strokeWidth="1" />
        <line x1="-70"  y1="-8" x2="-30" y2="48" stroke={STROKE} strokeWidth="1" />
        <line x1="30"   y1="-8" x2="70"  y2="48" stroke={STROKE} strokeWidth="1" />
        <line x1="70"   y1="-8" x2="110" y2="48" stroke={STROKE} strokeWidth="1" />
        {/* engine */}
        <rect x="-14" y="10" width="28" height="24" {...reg(fills, onRegion, 'engine')} />
        {/* pilot lying prone on bottom wing */}
        <ellipse cx="-4" cy="42" rx="24" ry="9" {...reg(fills, onRegion, 'pilot-body')} />
        <circle cx="-28" cy="42" r="8" {...reg(fills, onRegion, 'pilot-head')} />
        <rect x="-36" y="36" width="18" height="6" {...reg(fills, onRegion, 'pilot-cap')} />
        {/* propellers */}
        <ellipse cx="-90" cy="62" rx="6" ry="32" {...reg(fills, onRegion, 'propeller-l')} />
        <ellipse cx="90" cy="62" rx="6" ry="32" {...reg(fills, onRegion, 'propeller-r')} />
        {/* front horizontal rudder (canard) */}
        <rect x="-202" y="14" width="50" height="14" {...reg(fills, onRegion, 'rudder-front')} />
        <line x1="-152" y1="20" x2="-130" y2="20" stroke={STROKE} strokeWidth="2" />
        <line x1="-152" y1="22" x2="-130" y2="22" stroke={STROKE} strokeWidth="2" />
        {/* rear vertical rudder */}
        <rect x="152" y="2" width="34" height="44" {...reg(fills, onRegion, 'rudder-back')} />
        <line x1="130" y1="20" x2="152" y2="20" stroke={STROKE} strokeWidth="2" />
        <line x1="130" y1="22" x2="152" y2="22" stroke={STROKE} strokeWidth="2" />
      </g>
      {/* Wilbur running with arms up on the sand */}
      <g transform="translate(180, 466)">
        <ellipse cx="0" cy="0" rx="10" ry="22" {...reg(fills, onRegion, 'wilbur-coat')} />
        <circle cx="0" cy="-28" r="9" {...reg(fills, onRegion, 'wilbur-face')} />
        <rect x="-10" y="-38" width="20" height="6" {...reg(fills, onRegion, 'wilbur-cap')} />
        <line x1="-8" y1="-12" x2="-22" y2="-32" stroke={STROKE} strokeWidth="3" />
        <line x1="8"  y1="-12" x2="22"  y2="-32" stroke={STROKE} strokeWidth="3" />
        <line x1="-4" y1="20" x2="-10" y2="40" stroke={STROKE} strokeWidth="3" />
        <line x1="4"  y1="20" x2="10"  y2="40" stroke={STROKE} strokeWidth="3" />
      </g>
      {/* banner */}
      <rect x="180" y="540" width="240" height="36" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="564" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>KITTY HAWK · 1903</text>
    </svg>
  );
}

// ----- 14. ROSIE THE RIVETER — 1942 -----
function RosieSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* poster yellow background */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'bg')} />
      {/* speech bubble */}
      <path d="M 60 44 L 540 44 Q 560 44 560 64 L 560 136 Q 560 156 540 156 L 290 156 L 292 190 L 254 156 L 60 156 Q 40 156 40 136 L 40 64 Q 40 44 60 44 Z" {...reg(fills, onRegion, 'speech')} />
      <text x="300" y="116" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="900" fontSize="44" fill={STROKE} stroke="none" letterSpacing="-0.02em" style={{ pointerEvents: 'none' }}>WE CAN DO IT!</text>
      {/* work shirt */}
      <path d="M 236 580 L 238 452 Q 262 432 306 426 L 378 426 Q 462 438 492 494 L 514 580 Z" {...reg(fills, onRegion, 'shirt-body')} />
      <path d="M 462 580 Q 462 530 450 500" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* raised arm, bent at the elbow */}
      <g style={alive ? { animation: 'gentle-bob 2.8s ease-in-out infinite' } : null}>
      <path d="M 246 446 Q 216 410 184 440 L 118 452 Q 100 498 132 522 Q 178 544 250 534 Z" {...reg(fills, onRegion, 'bicep')} />
      <path d="M 112 484 Q 102 398 134 324 L 180 324 Q 198 392 184 446 Q 172 486 142 496 Q 118 500 112 484 Z" {...reg(fills, onRegion, 'forearm')} />
      <path d="M 124 330 Q 112 284 126 264 Q 156 248 188 262 Q 202 284 190 330 Q 156 342 124 330 Z" {...reg(fills, onRegion, 'fist')} />
      <path d="M 140 260 L 141 290 M 157 256 L 157 290 M 174 258 L 173 290 M 124 290 Q 156 298 194 288 M 192 302 Q 168 298 150 310 Q 148 320 158 320" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 236 440 Q 250 428 268 432 L 286 538 Q 268 550 246 544 Q 226 492 236 440 Z" {...reg(fills, onRegion, 'sleeve-roll')} />
      <path d="M 250 434 Q 246 490 264 546" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      </g>
      {/* neck and collar */}
      <path d="M 312 384 L 370 384 L 376 432 L 342 474 L 306 432 Z" {...reg(fills, onRegion, 'neck')} />
      <path d="M 308 420 L 280 436 L 318 492 L 342 466 Z" {...reg(fills, onRegion, 'collar-l')} />
      <path d="M 374 420 L 404 436 L 366 492 L 342 466 Z" {...reg(fills, onRegion, 'collar-r')} />
      <circle cx="342" cy="506" r="3.4" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="430" cy="486" r="17" {...reg(fills, onRegion, 'badge')} />
      <StarShape cx={430} cy={487} size={11} id="badge-star" fills={fills} onRegion={onRegion} />
      {/* head */}
      <path d="M 288 312 Q 284 372 308 396 Q 340 422 372 396 Q 396 372 392 312 Q 340 280 288 312 Z" {...reg(fills, onRegion, 'face')} />
      <path d="M 286 340 Q 270 284 340 278 Q 332 314 286 340 Z" {...reg(fills, onRegion, 'hair-l')} />
      <path d="M 394 340 Q 410 284 340 278 Q 348 314 394 340 Z" {...reg(fills, onRegion, 'hair-r')} />
      <path d="M 280 322 Q 262 224 340 218 Q 418 224 400 322 Q 396 292 340 288 Q 284 292 280 322 Z" {...reg(fills, onRegion, 'bandana')} />
      <path d="M 340 224 Q 302 216 308 188 Q 332 180 341 210 Q 350 180 376 188 Q 380 216 340 224 Z" {...reg(fills, onRegion, 'bandana-knot')} />
      {/* polka dots — non-colorable */}
      {[[296, 268], [318, 244], [340, 266], [362, 244], [386, 268], [312, 284], [368, 282]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill="#fff" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />)}
      <circle cx="318" cy="348" r="3.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="364" cy="348" r="3.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 304 334 Q 316 326 328 333 M 354 333 Q 366 326 378 334" fill="none" strokeWidth="3" style={{ pointerEvents: 'none' }} />
      <path d="M 308 349 Q 318 339 329 348 M 353 348 Q 364 339 374 349 M 341 350 L 336 368 Q 341 372 347 368" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 320 384 Q 332 376 341 381 Q 350 376 362 384 Q 341 402 320 384 Z" {...reg(fills, onRegion, 'lips')} />
      <path d="M 322 384 Q 341 389 360 384" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* banner */}
      <rect x="185" y="530" width="230" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="556" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>HOMEFRONT · 1942</text>
    </svg>
  );
}

// ----- Page entries -----
const US_HISTORY_PAGES = [
  {
    id: 'mayflower',
    title: 'The Mayflower',
    subtitle: 'Plymouth Harbor, 1620',
    collection: 'us',
    eraLabel: 'Colonial America',
    eraColor: '#6B4423',
    bgPreview: '#D9CBA5',
    fact: "The Mayflower carried 102 passengers across the Atlantic Ocean in 1620. They built Plymouth at a place called Patuxet, in the homeland of the Wampanoag people.",
    Component: MayflowerSVG,
    regions: ['sky','sun','cloud-l','cloud-r','sea','fore-top','fore-main','main-top','main-main','mizzen-sail','flag-fore','flag-main','flag-mizzen','hull','stern-cabin','stern-window','prow','hull-stripe','plymouth-rock','pilgrim-coat','pilgrim-collar','pilgrim-face','pilgrim-hat-brim','pilgrim-hat-top','banner'],
    readingLevel: { lexile: 720, gradeBand: '3–4', guidedReading: 'N', wordCount: 26, complexity: 'Moderate' },
    keyVocab: ['pilgrim', 'compact', 'covenant', 'Plymouth'],
    standards: ['RI.4.4', 'RI.4.1', 'SL.4.2', 'L.4.4'],
    quest: {
      heading: 'The Mayflower Compact',
      author: "Signed aboard the Mayflower · 1620",
      lines: [
        "We combine ourselves {0}",
        "into a civil body politic,",
        "to frame just and equal {1}",
        "for the general good of the {2}.",
      ],
      blanks: [
        { answer: "together", choices: ["together", "tomorrow", "sideways", "upstairs"] },
        { answer: "laws", choices: ["laws", "leaves", "lakes", "lambs"] },
        { answer: "Colony", choices: ["Colony", "Cookie", "Camel", "Carrot"] },
      ],
      voice: {
        // Deep, somber, English-Puritan feel
        hints: [/daniel/i, /bruce/i, /tom/i, /reed/i, /alex/i, /microsoft (mark|davis|guy)/i],
        rate: 0.74, pitch: 0.84,
      },
    },
  },
  {
    id: 'lewis-clark',
    title: 'Lewis & Clark Expedition',
    subtitle: 'The Northwest, 1804',
    collection: 'us',
    eraLabel: 'Westward Expansion',
    eraColor: '#5A7D4A',
    bgPreview: '#D4E2C5',
    fact: "Lewis and Clark traveled about 8,000 miles to the Pacific and back, across the homelands of many Native nations. Sacagawea, a young Shoshone woman, helped them as an interpreter.",
    Component: LewisClarkSVG,
    regions: ['sky','sun','cloud','mountain-l','mountain-c','mountain-r','snow-l','snow-c','river','bank','tree-trunk-1','tree-leaves-1','tree-trunk-2','tree-leaves-2','eagle-wings','eagle-head','canoe','paddle-l','paddle-r','lewis-coat','lewis-face','lewis-hat','sac-dress','sac-face','sac-hair','clark-coat','clark-face','clark-hat','banner'],
    readingLevel: { lexile: 740, gradeBand: '3–4', guidedReading: 'N', wordCount: 20, complexity: 'Moderate' },
    keyVocab: ['expedition', 'frontier', 'Pacific', 'discovery'],
    standards: ['RI.3.7', 'RI.3.1', 'L.3.4', 'SL.3.2'],
    quest: {
      heading: 'Corps of Discovery',
      author: "William Clark’s Journal · November 7, 1805",
      lines: [
        "Great {0} in camp!",
        "We are in {1} of the ocean,",
        "this great {2} Ocean.",
      ],
      blanks: [
        { answer: "joy", choices: ["joy", "jam", "juice", "jelly"] },
        { answer: "view", choices: ["view", "vest", "van", "vase"] },
        { answer: "Pacific", choices: ["Pacific", "Pickle", "Pancake", "Popcorn"] },
      ],
      voice: {
        // Confident American explorer voice
        hints: [/tom/i, /alex/i, /aaron/i, /daniel/i, /reed/i, /microsoft (guy|davis|mark)/i],
        rate: 0.82, pitch: 0.92,
      },
    },
  },
  {
    id: 'wright-brothers',
    title: 'The Wright Brothers',
    subtitle: 'Kitty Hawk, 1903',
    collection: 'us',
    eraLabel: 'Age of Invention',
    eraColor: '#D67A2C',
    bgPreview: '#F5DDB3',
    fact: "On December 17, 1903, Orville Wright's first flight lasted only 12 seconds — but it changed the world. By 1969, his fellow Americans would walk on the Moon.",
    Component: WrightSVG,
    regions: ['sky','sun','cloud-l','cloud-r','dune-far','sand','top-wing','bottom-wing','engine','pilot-body','pilot-head','pilot-cap','propeller-l','propeller-r','rudder-front','rudder-back','wilbur-coat','wilbur-face','wilbur-cap','banner'],
    readingLevel: { lexile: 660, gradeBand: '2–3', guidedReading: 'L', wordCount: 22, complexity: 'Easy' },
    keyVocab: ['flight', 'invention', 'telegram', 'machine'],
    standards: ['RI.3.4', 'RI.3.1', 'SL.3.2'],
    quest: {
      heading: 'Telegram from Kitty Hawk',
      author: "Orville Wright · December 17, 1903",
      lines: [
        "Success four {0} Thursday morning",
        "all against twenty one mile {1}",
        "… inform press, home {2}.",
      ],
      blanks: [
        { answer: "flights", choices: ["flights", "flutes", "forks", "flowers"] },
        { answer: "wind", choices: ["wind", "wagon", "waffle", "whale"] },
        { answer: "Christmas", choices: ["Christmas", "crayons", "carrots", "cookies"] },
      ],
      voice: {
        // Bright, hopeful, slightly Midwestern inventor
        hints: [/tom/i, /alex/i, /aaron/i, /reed/i, /microsoft (guy|davis)/i],
        rate: 0.88, pitch: 1.00,
      },
    },
  },
  {
    id: 'rosie',
    title: 'Rosie the Riveter',
    subtitle: 'American Home Front, 1942',
    collection: 'us',
    eraLabel: 'World War II',
    eraColor: '#1F4D7A',
    bgPreview: '#FFD23F',
    fact: "During World War II, more than 6 million women joined the workforce, and many of them built planes, ships, and tanks. 'Rosie the Riveter' came to stand for all of them.",
    Component: RosieSVG,
    regions: ['bg','speech','shirt-body','bicep','forearm','fist','sleeve-roll','neck','collar-l','collar-r','badge','badge-star','face','hair-l','hair-r','bandana','bandana-knot','lips','banner'],
    readingLevel: { lexile: 600, gradeBand: '2–3', guidedReading: 'K', wordCount: 18, complexity: 'Easy' },
    keyVocab: ['homefront', 'factory', 'rivet', 'together'],
    standards: ['RI.2.4', 'RI.2.1', 'SL.2.2'],
    quest: {
      heading: '"We Can Do It!"',
      author: 'American Home Front · 1942',
      lines: [
        'I roll up my {0},',
        'and I lift my mighty {1}.',
        'Together we shout: We can do {2}!',
      ],
      blanks: [
        { answer: 'sleeves', choices: ['sleeves', 'sneakers', 'sandwiches', 'snowballs'] },
        { answer: 'arm',     choices: ['arm',     'apple',    'ant',         'acorn'] },
        { answer: 'it',      choices: ['it',      'in',       'if',          'ice'] },
      ],
      voice: {
        // Strong, warm, American woman's voice
        hints: [/samantha/i, /ava/i, /karen/i, /allison/i, /microsoft (aria|jenny|zira)/i, /susan/i],
        rate: 0.88, pitch: 1.04,
      },
    },
  },
];

if (window.PAGES_DATA && Array.isArray(window.PAGES_DATA)) {
  US_HISTORY_PAGES.forEach(p => window.PAGES_DATA.push(p));
}

Object.assign(window, { MayflowerSVG, LewisClarkSVG, WrightSVG, RosieSVG });
