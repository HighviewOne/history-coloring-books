// =================================================================
// Chinese history coloring pages — 4 additions:
//   • Zheng He's Treasure Ship (Ming Voyages, 1405)
//   • A Terracotta Warrior (Qin Dynasty, 210 BC)
//   • The Chinese Dragon at Lunar New Year
//   • The Forbidden City (Beijing, 1420)
// =================================================================

// ----- 35. ZHENG HE'S TREASURE SHIP — 1405 -----
function ZhengHeShipSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* sun */}
      <g style={alive ? { animation: 'sun-pulse 2.6s ease-in-out infinite', transformOrigin: '500px 100px' } : null}>
        <circle cx="500" cy="100" r="30" {...reg(fills, onRegion, 'sun')} />
      </g>
      {/* clouds */}
      <path d="M 70 130 Q 70 110 92 110 Q 98 96 118 96 Q 138 96 142 110 Q 162 110 162 130 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 380 80 Q 380 64 398 64 Q 404 52 422 52 Q 440 52 444 64 Q 462 64 462 80 Z" {...reg(fills, onRegion, 'cloud-r')} />

      {/* distant land (China coast) — far right */}
      <path d="M 460 430 Q 480 380 510 376 Q 540 380 558 410 Q 568 420 580 420 L 580 442 L 460 442 Z" {...reg(fills, onRegion, 'distant-land')} />
      {/* tiny pagoda on distant land */}
      <rect x="512" y="398" width="12" height="30" {...reg(fills, onRegion, 'distant-pagoda')} />
      <path d="M 506 398 L 530 398 L 524 388 L 512 388 Z" {...reg(fills, onRegion, 'distant-pagoda-roof')} />

      {/* sea */}
      <path d="M 20 442 L 580 442 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'sea')} />
      {/* wave lines — non-colorable */}
      <path d="M 40 470 Q 80 462 120 470 Q 160 478 200 470" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 380 472 Q 420 464 460 472 Q 500 480 540 472" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 60 510 Q 100 502 140 510 Q 180 518 220 510" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 360 514 Q 400 506 440 514 Q 480 522 520 514" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 100 548 Q 140 540 180 548 Q 220 556 260 548" fill="none" stroke={STROKE} strokeWidth="1.4" />

      {/* tiny escort junk in distance, left */}
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite' } : null} transform="translate(72, 422)">
        <path d="M 0 0 L 50 0 L 44 14 L 6 14 Z" {...reg(fills, onRegion, 'escort-hull')} />
        <line x1="24" y1="0" x2="24" y2="-30" stroke={STROKE} strokeWidth="1.6" />
        <path d="M 12 -26 L 36 -26 L 36 -4 L 12 -4 Z" {...reg(fills, onRegion, 'escort-sail')} />
        <line x1="12" y1="-18" x2="36" y2="-18" stroke={STROKE} strokeWidth="1" />
        <line x1="12" y1="-10" x2="36" y2="-10" stroke={STROKE} strokeWidth="1" />
      </g>

      {/* ---- TREASURE SHIP — large Chinese junk, center ---- */}
      <g style={alive ? { animation: 'gentle-bob 3.6s ease-in-out infinite' } : null}>
        {/* hull main body — wide, with raised bow & stern (castles) */}
        <path d="M 100 460 Q 100 488 130 506 L 470 506 Q 500 488 500 460 Q 470 446 300 446 Q 130 446 100 460 Z" {...reg(fills, onRegion, 'hull')} />
        {/* hull plank lines */}
        <line x1="108" y1="472" x2="492" y2="472" stroke={STROKE} strokeWidth="1.4" />
        <line x1="112" y1="488" x2="488" y2="488" stroke={STROKE} strokeWidth="1.4" />
        {/* hull eye decoration (Chinese tradition) */}
        <ellipse cx="126" cy="472" rx="10" ry="6" fill="#FFFDF5" stroke={STROKE} strokeWidth="1.6" />
        <circle cx="126" cy="472" r="3" fill={STROKE} stroke="none" />
        {/* row of cargo windows */}
        {[170, 210, 250, 290, 330, 370, 410, 450].map((x,i) => (
          <rect key={`w-${i}`} x={x} y={486} width={20} height={12} fill="none" stroke={STROKE} strokeWidth="1.4" />
        ))}

        {/* stern castle (raised structure at back-right) */}
        <rect x="410" y="396" width="100" height="56" {...reg(fills, onRegion, 'stern-castle')} />
        {/* curved upward sweep of stern */}
        <path d="M 510 452 L 514 432 L 506 430 L 502 446 Z" {...reg(fills, onRegion, 'stern-curve')} />
        {/* stern windows */}
        <rect x="422" y="410" width="16" height="20" fill="none" stroke={STROKE} strokeWidth="1.6" />
        <rect x="446" y="410" width="16" height="20" fill="none" stroke={STROKE} strokeWidth="1.6" />
        <rect x="470" y="410" width="16" height="20" fill="none" stroke={STROKE} strokeWidth="1.6" />
        {/* stern roof (small pagoda-like cap) */}
        <path d="M 408 396 L 512 396 L 506 380 L 414 380 Z" {...reg(fills, onRegion, 'stern-roof')} />

        {/* bow castle (raised at front-left) */}
        <rect x="108" y="416" width="60" height="36" {...reg(fills, onRegion, 'bow-castle')} />
        <path d="M 106 416 L 170 416 L 162 402 L 114 402 Z" {...reg(fills, onRegion, 'bow-roof')} />
        <rect x="118" y="426" width="14" height="18" fill="none" stroke={STROKE} strokeWidth="1.6" />
        <rect x="144" y="426" width="14" height="18" fill="none" stroke={STROKE} strokeWidth="1.6" />

        {/* deck rail between bow & stern */}
        <rect x="168" y="442" width="242" height="6" {...reg(fills, onRegion, 'deck-rail')} />

        {/* tiny sailors on deck — silhouettes */}
        {[200, 240, 280, 320, 360].map((x,i) => (
          <g key={`sl-${i}`}>
            <ellipse cx={x} cy={428} rx="4" ry="6" fill={STROKE} stroke="none" />
            <circle cx={x} cy={418} r="3" fill={STROKE} stroke="none" />
          </g>
        ))}

        {/* ---- masts (3) ---- */}
        {/* fore mast */}
        <line x1="180" y1="402" x2="180" y2="110" stroke={STROKE} strokeWidth="3" />
        {/* main mast (tallest, center) */}
        <line x1="300" y1="442" x2="300" y2="60" stroke={STROKE} strokeWidth="3.2" />
        {/* mizzen mast */}
        <line x1="410" y1="396" x2="410" y2="130" stroke={STROKE} strokeWidth="3" />

        {/* fore sail (battened junk-rig — red) */}
        <path d="M 142 200 L 218 200 L 222 388 L 138 388 Z" {...reg(fills, onRegion, 'sail-fore')} />
        {/* fore sail battens — non-colorable */}
        {[230, 260, 290, 320, 350].map((y,i) => (
          <line key={`bf-${i}`} x1="138" y1={y} x2="222" y2={y} stroke={STROKE} strokeWidth="1.4" />
        ))}

        {/* main sail — largest, center */}
        <path d="M 240 110 L 360 110 L 372 432 L 228 432 Z" {...reg(fills, onRegion, 'sail-main')} />
        {/* main sail battens */}
        {[150, 195, 240, 285, 330, 375, 410].map((y,i) => (
          <line key={`bm-${i}`} x1="228" y1={y} x2="372" y2={y} stroke={STROKE} strokeWidth="1.4" />
        ))}
        {/* dragon emblem on main sail */}
        <g fill="none" stroke={STROKE} strokeWidth="2">
          <path d="M 270 260 Q 300 240 330 260 Q 320 280 300 270 Q 280 280 270 260 Z" />
          <circle cx="320" cy="258" r="1.6" fill={STROKE} />
        </g>

        {/* mizzen sail */}
        <path d="M 372 220 L 452 220 L 456 388 L 368 388 Z" {...reg(fills, onRegion, 'sail-mizzen')} />
        {[252, 282, 312, 342, 370].map((y,i) => (
          <line key={`bz-${i}`} x1="368" y1={y} x2="456" y2={y} stroke={STROKE} strokeWidth="1.4" />
        ))}

        {/* top pennants & flags */}
        <g style={alive ? { animation: 'wave-flag 2.4s ease-in-out infinite', transformOrigin: '300px 80px' } : null}>
          <path d="M 300 60 L 350 66 L 340 76 L 350 86 L 300 92 Z" {...reg(fills, onRegion, 'flag-main')} />
          <text x="320" y="82" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="14" fontWeight="900" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>明</text>
        </g>
        <g style={alive ? { animation: 'wave-flag 2.8s ease-in-out infinite', transformOrigin: '180px 124px', animationDelay: '0.3s' } : null}>
          <path d="M 180 110 L 220 116 L 210 124 L 220 132 L 180 138 Z" {...reg(fills, onRegion, 'flag-fore')} />
        </g>
        <g style={alive ? { animation: 'wave-flag 2.6s ease-in-out infinite', transformOrigin: '410px 144px', animationDelay: '0.5s' } : null}>
          <path d="M 410 130 L 450 136 L 440 144 L 450 152 L 410 158 Z" {...reg(fills, onRegion, 'flag-mizzen')} />
        </g>

        {/* mast top finials */}
        <circle cx="300" cy="56" r="3" fill={STROKE} stroke="none" />
        <circle cx="180" cy="108" r="3" fill={STROKE} stroke="none" />
        <circle cx="410" cy="128" r="3" fill={STROKE} stroke="none" />
      </g>

      {/* seagulls */}
      <g style={alive ? { animation: 'gentle-bob 2.4s ease-in-out infinite' } : null}>
        <path d="M 80 220 Q 90 212 100 220 Q 110 212 120 220" fill="none" stroke={STROKE} strokeWidth="2" />
      </g>
      <g style={alive ? { animation: 'gentle-bob 2.8s ease-in-out infinite', animationDelay: '0.4s' } : null}>
        <path d="M 470 180 Q 478 172 486 180 Q 494 172 502 180" fill="none" stroke={STROKE} strokeWidth="2" />
      </g>

      {/* banner */}
      <rect x="170" y="540" width="260" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="563" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>鄭和 · TREASURE FLEET · 1405</text>
    </svg>
  );
}

// ----- 36. TERRACOTTA WARRIOR — Xi'an, 210 BC -----
function TerracottaWarriorSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* tomb pit background — earthen */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'background')} />
      {/* horizontal earth strata */}
      <line x1="20" y1="160" x2="580" y2="160" stroke={STROKE} strokeWidth="1.4" />
      <line x1="20" y1="260" x2="580" y2="260" stroke={STROKE} strokeWidth="1.4" />
      <line x1="20" y1="380" x2="580" y2="380" stroke={STROKE} strokeWidth="1.4" />

      {/* background army silhouettes (rows of dim warriors behind) */}
      <g opacity="0.45">
        {[80,160,240,440,520].map((x,i) => (
          <g key={`bw-${i}`}>
            <ellipse cx={x} cy="180" rx="14" ry="10" fill={STROKE} stroke="none" />
            <rect x={x-12} y="186" width="24" height="40" fill={STROKE} stroke="none" />
            <rect x={x-14} y="226" width="28" height="32" fill={STROKE} stroke="none" />
          </g>
        ))}
        {[120,200,400,480].map((x,i) => (
          <g key={`bw2-${i}`}>
            <ellipse cx={x} cy="200" rx="12" ry="9" fill={STROKE} stroke="none" />
            <rect x={x-10} y="205" width="20" height="30" fill={STROKE} stroke="none" />
          </g>
        ))}
      </g>

      {/* dividing wall (separates army rows — earth ridge) */}
      <rect x="20" y="382" width="560" height="14" {...reg(fills, onRegion, 'ridge')} />

      {/* floor */}
      <path d="M 20 460 L 580 460 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'floor')} />
      <line x1="20" y1="500" x2="580" y2="500" stroke={STROKE} strokeWidth="1.4" />
      <line x1="220" y1="460" x2="220" y2="580" stroke={STROKE} strokeWidth="1.4" />
      <line x1="380" y1="460" x2="380" y2="580" stroke={STROKE} strokeWidth="1.4" />

      {/* ---- WARRIOR (centered, front-facing) ---- */}
      {/* feet — square-toed boots */}
      <path d="M 250 460 L 296 460 L 296 478 L 250 478 Z" {...reg(fills, onRegion, 'boot-l')} />
      <path d="M 304 460 L 350 460 L 350 478 L 304 478 Z" {...reg(fills, onRegion, 'boot-r')} />
      {/* curled toe tips (non-colorable) */}
      <path d="M 250 462 L 244 466 L 246 472 L 252 472" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <path d="M 350 462 L 356 466 L 354 472 L 348 472" fill="none" stroke={STROKE} strokeWidth="1.6" />

      {/* trousers */}
      <path d="M 244 380 L 296 380 L 304 460 L 252 460 Z" {...reg(fills, onRegion, 'pants-l')} />
      <path d="M 304 380 L 356 380 L 348 460 L 296 460 Z" {...reg(fills, onRegion, 'pants-r')} />

      {/* tunic skirt — long flowing robe */}
      <path d="M 222 296 L 378 296 L 388 388 L 212 388 Z" {...reg(fills, onRegion, 'tunic-skirt')} />
      {/* tunic skirt drape folds */}
      <line x1="252" y1="304" x2="248" y2="384" stroke={STROKE} strokeWidth="1.4" />
      <line x1="300" y1="304" x2="300" y2="384" stroke={STROKE} strokeWidth="1.4" />
      <line x1="348" y1="304" x2="352" y2="384" stroke={STROKE} strokeWidth="1.4" />

      {/* belt with sash */}
      <rect x="222" y="290" width="156" height="14" {...reg(fills, onRegion, 'belt')} />
      <path d="M 286 304 L 314 304 L 316 360 L 284 360 Z" {...reg(fills, onRegion, 'sash')} />
      {/* belt buckle */}
      <rect x="286" y="290" width="28" height="14" {...reg(fills, onRegion, 'buckle')} />
      <circle cx="300" cy="297" r="3" fill={STROKE} stroke="none" />

      {/* chest armor — scale plates */}
      <path d="M 232 220 L 368 220 L 376 290 L 224 290 Z" {...reg(fills, onRegion, 'chest-armor')} />
      {/* scale plates — small diamonds across the chest */}
      {Array.from({length: 4}).map((_, row) =>
        Array.from({length: 7}).map((_, col) => {
          const cx = 248 + col*16 + (row%2 ? 8 : 0);
          const cy = 234 + row*16;
          if (cx > 360) return null;
          return (
            <path key={`p-${row}-${col}`}
              d={`M ${cx} ${cy} L ${cx+8} ${cy+6} L ${cx} ${cy+12} L ${cx-8} ${cy+6} Z`}
              fill="none" stroke={STROKE} strokeWidth="1.4" />
          );
        })
      )}

      {/* shoulder pads */}
      <path d="M 224 220 Q 210 200 224 196 Q 244 200 244 222 Z" {...reg(fills, onRegion, 'shoulder-l')} />
      <path d="M 376 220 Q 390 200 376 196 Q 356 200 356 222 Z" {...reg(fills, onRegion, 'shoulder-r')} />

      {/* arms — at sides */}
      <path d="M 224 234 Q 204 260 208 320 L 228 320 Q 232 270 244 248 Z" {...reg(fills, onRegion, 'arm-l')} />
      <path d="M 376 234 Q 396 260 392 320 L 372 320 Q 368 270 356 248 Z" {...reg(fills, onRegion, 'arm-r')} />
      {/* hands */}
      <ellipse cx="218" cy="332" rx="10" ry="9" {...reg(fills, onRegion, 'hand-l')} />
      <ellipse cx="382" cy="332" rx="10" ry="9" {...reg(fills, onRegion, 'hand-r')} />

      {/* collar — high standing collar */}
      <path d="M 244 196 Q 300 220 356 196 Q 356 222 300 232 Q 244 222 244 196 Z" {...reg(fills, onRegion, 'collar')} />

      {/* neck */}
      <path d="M 288 178 L 312 178 L 314 200 L 286 200 Z" {...reg(fills, onRegion, 'neck')} />

      {/* face */}
      <ellipse cx="300" cy="148" rx="28" ry="34" {...reg(fills, onRegion, 'face')} />
      {/* eyes — narrow, serious */}
      <path d="M 282 146 Q 290 142 296 146" fill="none" stroke={STROKE} strokeWidth="2.4" />
      <path d="M 304 146 Q 310 142 318 146" fill="none" stroke={STROKE} strokeWidth="2.4" />
      <circle cx="290" cy="149" r="1.6" fill={STROKE} stroke="none" />
      <circle cx="310" cy="149" r="1.6" fill={STROKE} stroke="none" />
      {/* eyebrows */}
      <path d="M 280 138 L 296 136" stroke={STROKE} strokeWidth="2.4" fill="none" />
      <path d="M 304 136 L 320 138" stroke={STROKE} strokeWidth="2.4" fill="none" />
      {/* nose */}
      <path d="M 300 154 L 296 168 Q 300 172 304 168 Z" fill="none" stroke={STROKE} strokeWidth="1.6" />
      {/* mouth */}
      <path d="M 290 178 Q 300 180 310 178" fill="none" stroke={STROKE} strokeWidth="1.8" />
      {/* mustache */}
      <path d="M 282 174 Q 290 168 300 172 Q 310 168 318 174" fill="none" stroke={STROKE} strokeWidth="2" />
      {/* small beard */}
      <path d="M 294 182 Q 300 192 306 182" fill="none" stroke={STROKE} strokeWidth="2" />
      {/* ear */}
      <path d="M 272 144 Q 264 152 270 162" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <path d="M 328 144 Q 336 152 330 162" fill="none" stroke={STROKE} strokeWidth="1.6" />

      {/* topknot bun + cloth band */}
      <path d="M 276 116 Q 276 88 300 84 Q 324 88 324 116 Z" {...reg(fills, onRegion, 'hair-cap')} />
      <ellipse cx="300" cy="78" rx="14" ry="10" {...reg(fills, onRegion, 'topknot')} />
      <rect x="278" y="112" width="44" height="6" {...reg(fills, onRegion, 'headband')} />

      {/* small chip/crack on shoulder (terracotta detail) — non-colorable */}
      <path d="M 244 218 L 252 214 L 250 222 Z" fill={STROKE} stroke="none" />

      {/* banner */}
      <rect x="160" y="540" width="280" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="563" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>TERRACOTTA ARMY · 210 BC</text>
    </svg>
  );
}

// ----- 37. CHINESE DRAGON AT LUNAR NEW YEAR -----
function ChineseDragonSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'twinkle 2s ease-in-out infinite', animationDelay: '0s' } : null}>
      <path d="M 159.1 84.0 L 176.0 84.0 M 157.9 88.5 L 172.5 97.0 M 154.6 91.9 L 163.0 106.5 M 150.0 93.1 L 150.0 110.0 M 145.4 91.9 L 137.0 106.5 M 142.1 88.5 L 127.5 97.0 M 140.9 84.0 L 124.0 84.0 M 142.1 79.5 L 127.5 71.0 M 145.4 76.1 L 137.0 61.5 M 150.0 74.9 L 150.0 58.0 M 154.6 76.1 L 163.0 61.5 M 157.9 79.4 L 172.5 71.0" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <circle cx="150" cy="84" r="3" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      </g>
      <g style={alive ? { animation: 'twinkle 2s ease-in-out infinite', animationDelay: '0.4s' } : null}>
      <path d="M 328.4 104.0 L 344.0 104.0 M 326.8 108.9 L 339.4 118.1 M 322.6 112.0 L 327.4 126.8 M 317.4 112.0 L 312.6 126.8 M 313.2 108.9 L 300.6 118.1 M 311.6 104.0 L 296.0 104.0 M 313.2 99.1 L 300.6 89.9 M 317.4 96.0 L 312.6 81.2 M 322.6 96.0 L 327.4 81.2 M 326.8 99.1 L 339.4 89.9" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <circle cx="320" cy="104" r="3" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      </g>
      <g style={alive ? { animation: 'twinkle 2s ease-in-out infinite', animationDelay: '0.8s' } : null}>
      <path d="M 471.1 84.0 L 488.0 84.0 M 469.9 88.5 L 484.5 97.0 M 466.6 91.9 L 475.0 106.5 M 462.0 93.1 L 462.0 110.0 M 457.4 91.9 L 449.0 106.5 M 454.1 88.5 L 439.5 97.0 M 452.9 84.0 L 436.0 84.0 M 454.1 79.5 L 439.5 71.0 M 457.4 76.1 L 449.0 61.5 M 462.0 74.9 L 462.0 58.0 M 466.6 76.1 L 475.0 61.5 M 469.9 79.4 L 484.5 71.0" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <circle cx="462" cy="84" r="3" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      </g>
      <g style={alive ? { animation: 'gentle-bob 3.0s ease-in-out infinite' } : null}>
      <path d="M 66 20 L 66 66 M 61 126 L 60 142 M 66 126 L 66 146 M 71 126 L 72 142" fill="none" strokeWidth="1.8" style={{ pointerEvents: 'none' }} />
      <ellipse cx="66" cy="94" rx="24" ry="28" {...reg(fills, onRegion, 'lantern-1')} />
      <rect x="55" y="63" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-1-top')} />
      <rect x="55" y="119" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-1-bot')} />
      <text x="66" y="101" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>福</text>
      </g>
      <g style={alive ? { animation: 'gentle-bob 3.2s ease-in-out infinite' } : null}>
      <path d="M 242 20 L 242 50 M 237 98 L 236 114 M 242 98 L 242 118 M 247 98 L 248 114" fill="none" strokeWidth="1.8" style={{ pointerEvents: 'none' }} />
      <ellipse cx="242" cy="72" rx="18" ry="22" {...reg(fills, onRegion, 'lantern-2')} />
      <path d="M 235 53 Q 229 72 235 91 M 249 53 Q 255 72 249 91" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <rect x="231" y="47" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-2-top')} />
      <rect x="231" y="91" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-2-bot')} />
      </g>
      <g style={alive ? { animation: 'gentle-bob 3.4s ease-in-out infinite' } : null}>
      <path d="M 392 20 L 392 50 M 387 98 L 386 114 M 392 98 L 392 118 M 397 98 L 398 114" fill="none" strokeWidth="1.8" style={{ pointerEvents: 'none' }} />
      <ellipse cx="392" cy="72" rx="18" ry="22" {...reg(fills, onRegion, 'lantern-3')} />
      <path d="M 385 53 Q 379 72 385 91 M 399 53 Q 405 72 399 91" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <rect x="381" y="47" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-3-top')} />
      <rect x="381" y="91" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-3-bot')} />
      </g>
      <g style={alive ? { animation: 'gentle-bob 3.6s ease-in-out infinite' } : null}>
      <path d="M 538 20 L 538 66 M 533 126 L 532 142 M 538 126 L 538 146 M 543 126 L 544 142" fill="none" strokeWidth="1.8" style={{ pointerEvents: 'none' }} />
      <ellipse cx="538" cy="94" rx="24" ry="28" {...reg(fills, onRegion, 'lantern-4')} />
      <rect x="527" y="63" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-4-top')} />
      <rect x="527" y="119" width="22" height="7" rx="1" {...reg(fills, onRegion, 'lantern-4-bot')} />
      <text x="538" y="101" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>春</text>
      </g>
      <path d="M 20 500 Q 300 490 580 500 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'street')} />
      <path d="M 56 232 L 76 470" fill="none" strokeWidth="5" style={{ pointerEvents: 'none' }} />
      <path d="M 200 300 L 218 470" fill="none" strokeWidth="5" style={{ pointerEvents: 'none' }} />
      <path d="M 284 323 L 304 470" fill="none" strokeWidth="5" style={{ pointerEvents: 'none' }} />
      <path d="M 377 250 L 388 470" fill="none" strokeWidth="5" style={{ pointerEvents: 'none' }} />
      <path d="M 438 273 L 470 470" fill="none" strokeWidth="5" style={{ pointerEvents: 'none' }} />
      <path d="M 526 288 L 546 470" fill="none" strokeWidth="5" style={{ pointerEvents: 'none' }} />
      <g style={alive ? { animation: 'gentle-bob 2.6s ease-in-out infinite' } : null}>
      <path d="M 246.4 250.2 L 266.4 246.4 L 258.7 262.3 L 275.7 255.2 L 268.9 270.9 L 280.4 259.0 L 276.0 275.0 L 279.4 259.9 L 280.2 276.2 L 278.3 260.9 L 286.0 275.1 L 283.1 259.1 L 295.5 269.7 L 293.1 251.7 L 307.7 259.4 L 306.1 239.8 L 321.4 246.0 L 321.0 225.4 L 336.3 231.8 L 338.2 210.9 L 352.6 218.8 L 358.9 198.6 L 371.2 209.4 L 384.2 192.2 L 392.0 206.4 L 410.2 195.5 L 412.0 211.3 L 431.5 206.3 L 429.0 221.5 L 448.3 219.9 L 443.7 234.3 L 462.3 233.8 L 457.1 247.5 L 474.4 246.0 L 469.5 259.2 L 484.3 254.6 L 480.5 267.6 L 490.8 258.8 L 489.7 271.8 L 494.3 260.1 L 498.0 272.4 L 499.5 259.4 L 508.0 269.1 L 508.8 254.4 L 520.1 260.9 L 528.0 270.0 L 520.5 276.0 L 513.0 280.8 L 505.5 284.1 L 498.0 285.9 L 490.5 286.1 L 483.0 284.6 L 475.5 281.6 L 468.0 277.3 L 460.5 271.8 L 453.0 265.5 L 445.5 258.7 L 438.0 251.7 L 430.5 245.0 L 423.0 238.8 L 415.5 233.5 L 408.0 229.3 L 400.5 226.5 L 393.0 225.3 L 385.5 225.7 L 378.0 227.7 L 370.5 231.2 L 363.0 236.2 L 355.5 242.4 L 348.0 249.5 L 340.5 257.2 L 333.0 265.1 L 325.5 273.0 L 318.0 280.4 L 310.5 287.0 L 303.0 292.5 L 295.5 296.7 L 288.0 299.4 L 280.5 300.5 L 273.0 299.9 L 265.5 297.8 L 258.0 294.2 L 250.5 289.3 L 243.0 283.5 L 235.5 276.9 L 228.0 270.0 Z" {...reg(fills, onRegion, 'fins')} />
      <path d="M 517 258 Q 548 230 572 234 Q 556 250 558 262 Q 570 262 575 274 Q 558 274 554 286 Q 562 290 560 302 Q 540 292 539 282 Z" {...reg(fills, onRegion, 'tail-fin')} />
      <path d="M 478.5 261.4 L 482.7 264.3 L 486.5 266.4 L 489.8 267.7 L 492.8 268.4 L 495.8 268.6 L 499.0 268.2 L 502.8 267.0 L 507.2 264.9 L 512.2 261.9 L 517.5 257.9 L 538.5 282.0 L 531.8 287.9 L 524.8 293.1 L 517.2 297.6 L 509.0 301.1 L 500.2 303.3 L 491.2 304.0 L 482.2 303.1 L 473.5 300.8 L 465.3 297.4 L 457.5 293.1 Z" {...reg(fills, onRegion, 'body-5')} />
      <path d="M 417.3 209.4 L 425.3 214.0 L 432.6 219.2 L 439.4 224.8 L 445.8 230.7 L 451.9 236.7 L 457.7 242.5 L 463.4 248.1 L 468.7 253.2 L 473.8 257.7 L 478.5 261.4 L 457.5 293.1 L 450.2 288.3 L 443.3 283.0 L 436.6 277.6 L 430.3 272.1 L 424.1 266.8 L 418.2 261.9 L 412.6 257.5 L 407.4 253.9 L 402.7 251.1 L 398.7 249.2 Z" {...reg(fills, onRegion, 'body-4')} />
      <path d="M 330.4 231.7 L 337.3 225.5 L 344.6 219.6 L 352.4 214.2 L 360.8 209.4 L 369.8 205.7 L 379.4 203.2 L 389.3 202.3 L 399.2 203.2 L 408.6 205.7 L 417.3 209.4 L 398.7 249.2 L 395.4 248.2 L 392.8 247.9 L 390.7 248.1 L 388.6 248.7 L 386.2 249.7 L 383.2 251.4 L 379.6 254.0 L 375.4 257.5 L 370.7 262.0 L 365.6 267.2 Z" {...reg(fills, onRegion, 'body-3')} />
      <path d="M 281.1 272.3 L 283.2 271.8 L 286.3 270.6 L 290.1 268.5 L 294.7 265.2 L 299.8 261.1 L 305.4 256.1 L 311.2 250.5 L 317.4 244.4 L 323.7 238.1 L 330.4 231.7 L 365.6 267.2 L 360.3 273.1 L 354.6 279.5 L 348.8 286.1 L 342.6 292.9 L 336.2 299.7 L 329.3 306.2 L 321.9 312.4 L 313.7 318.1 L 304.8 322.9 L 294.9 326.5 Z" {...reg(fills, onRegion, 'body-2')} />
      <path d="M 249.1 247.3 L 254.7 252.9 L 259.9 258.0 L 264.7 262.4 L 269.0 265.9 L 272.6 268.6 L 275.4 270.3 L 277.4 271.3 L 278.7 271.9 L 279.8 272.2 L 281.1 272.3 L 294.9 326.5 L 284.2 328.6 L 273.3 328.8 L 262.6 327.2 L 252.6 324.1 L 243.4 319.8 L 235.0 314.9 L 227.3 309.5 L 220.1 303.9 L 213.3 298.2 L 206.9 292.7 Z" {...reg(fills, onRegion, 'body-1')} />
      <path d="M 254.0 264.9 Q 256.7 276.9 244.0 276.3 M 246.5 280.5 Q 250.3 292.9 236.9 292.1 M 263.9 273.3 Q 266.5 283.6 255.4 285.5 M 257.9 289.0 Q 262.8 299.9 250.1 301.6 M 272.0 278.4 Q 275.0 286.9 266.3 291.8 M 269.0 294.4 Q 275.7 303.2 264.4 308.2 M 277.9 280.4 Q 282.5 287.4 276.5 294.7 M 279.6 296.2 Q 288.7 302.2 279.7 310.4 M 290.4 277.8 Q 300.9 278.9 297.3 289.6 M 301.3 288.7 Q 313.8 287.8 308.9 300.0 M 299.9 271.4 Q 312.0 269.4 308.5 281.6 M 312.9 279.6 Q 325.9 276.4 321.8 289.5 M 311.0 261.6 Q 323.8 257.7 320.3 270.8 M 324.8 268.1 Q 337.9 263.7 334.2 277.1 M 322.9 249.7 Q 336.1 245.1 332.3 258.4 M 336.8 255.5 Q 349.8 251.3 346.1 264.2 M 349.2 225.3 Q 362.6 223.2 356.9 234.8 M 361.4 232.8 Q 373.1 232.5 368.6 242.6 M 364.1 215.7 Q 377.3 216.6 369.8 226.2 M 374.2 225.4 Q 384.5 228.2 378.9 236.2 M 380.8 210.0 Q 392.8 214.8 383.1 221.4 M 387.3 221.9 Q 395.7 227.9 388.4 233.4 M 398.3 209.9 Q 408.0 218.3 396.6 221.1 M 400.4 223.0 Q 407.1 231.3 397.7 233.9 M 428.8 224.4 Q 434.6 235.8 422.5 233.1 M 425.6 236.7 Q 430.6 247.9 419.0 245.1 M 441.7 235.4 Q 446.8 247.1 434.8 243.2 M 437.7 247.3 Q 442.6 258.8 430.7 254.9 M 453.6 246.9 Q 458.4 258.2 446.7 254.3 M 449.6 258.4 Q 454.7 269.6 442.9 265.8 M 464.9 257.7 Q 469.6 267.6 458.5 265.1 M 461.4 268.8 Q 466.9 278.9 455.3 276.4 M 484.6 271.6 Q 489.6 277.6 481.3 280.2 M 484.3 282.2 Q 491.9 288.0 481.9 290.9 M 492.6 273.7 Q 498.8 277.7 492.2 282.6 M 495.4 283.5 Q 504.5 286.3 496.0 292.3 M 500.5 273.1 Q 508.8 274.3 503.0 281.3 M 506.6 281.0 Q 516.9 280.5 509.8 288.9 M 509.9 269.2 Q 519.7 267.2 514.2 276.2 M 518.2 274.6 Q 529.1 271.2 522.9 281.3 M 216.4 282.5 L 222.6 288.0 L 229.0 293.5 L 235.7 298.9 L 242.7 303.9 L 250.0 308.3 L 257.7 312.0 L 265.9 314.6 L 274.5 316.0 L 283.2 315.9 L 291.8 314.3 L 299.9 311.4 L 307.6 307.4 L 314.7 302.5 L 321.5 297.0 L 328.0 291.0 L 334.2 284.6 L 340.3 278.1 L 346.3 271.6 L 352.0 265.2 L 357.7 259.2 L 363.2 253.8 L 368.4 249.0 L 373.5 245.0 L 378.2 241.9 L 382.5 239.8 L 386.6 238.4 L 390.4 237.8 L 394.2 237.9 L 398.3 238.7 L 402.9 240.3 L 407.8 242.7 L 413.1 246.1 L 418.6 250.2 L 424.4 254.9 L 430.4 260.0 L 436.4 265.4 L 442.7 270.9 L 449.0 276.3 L 455.5 281.4 L 462.2 286.0 L 469.2 289.9 L 476.4 293.0 L 483.9 295.1 L 491.6 296.0 L 499.2 295.5 L 506.7 293.7 L 513.9 290.7 L 520.8 286.8 L 527.4 282.0 L 533.8 276.6" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <path d="M 218 210 Q 244 182 274 184 Q 258 198 256 210 Q 278 206 292 218 Q 268 226 258 240 Q 268 244 274 256 Q 252 254 230 262 Z" {...reg(fills, onRegion, 'mane-1')} />
      <path d="M 230 254 Q 260 262 276 288 Q 256 284 250 294 Q 260 310 252 330 Q 236 306 196 300 Z" {...reg(fills, onRegion, 'mane-2')} />
      <path d="M 202 206 Q 216 182 210 160 Q 224 166 226 178 Q 234 166 230 146 Q 252 168 222 216 Z" {...reg(fills, onRegion, 'horn-r')} />
      <path d="M 168 200 Q 172 172 152 154 Q 172 156 178 168 Q 184 152 176 134 Q 202 152 194 202 Z" {...reg(fills, onRegion, 'horn-l')} />
      <path d="M 130 300 Q 128 322 110 336 Q 134 336 144 320 Q 148 338 140 354 Q 168 342 170 304 Z" {...reg(fills, onRegion, 'beard')} />
      <path d="M 150 262 Q 130 280 96 280 Q 92 294 110 302 Q 150 314 196 302 Q 166 290 150 262 Z" {...reg(fills, onRegion, 'jaw')} />
      <path d="M 86 257 Q 116 268 152 262 Q 136 280 96 281 Z" {...reg(fills, onRegion, 'mouth')} />
      <path d="M 94 260 L 99 270 L 104 262 Z M 110 263 L 115 273 L 120 264 Z M 126 264 L 130 272 L 136 264 Z" fill="#FFFDF5" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 216 212 Q 188 186 154 194 Q 138 206 130 226 Q 106 218 88 230 Q 76 244 84 257 Q 116 268 152 262 Q 168 290 196 302 Q 234 300 238 262 Q 236 230 216 212 Z" {...reg(fills, onRegion, 'head')} />
      <path d="M 138 212 Q 150 184 186 196 Q 166 200 154 216 Z" {...reg(fills, onRegion, 'brow')} />
      <ellipse cx="160" cy="226" rx="13" ry="13" {...reg(fills, onRegion, 'eye')} />
      <circle cx="157" cy="227" r="5.5" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="94" cy="240" r="3.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 130 226 Q 118 232 116 242 M 186 240 Q 204 246 206 268 M 174 252 Q 186 262 188 280" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 84 250 Q 66 262 72 284 Q 78 296 86 290 M 102 262 Q 92 276 96 300" fill="none" strokeWidth="2.4" style={{ pointerEvents: 'none' }} />
      </g>
      <g style={alive ? { animation: 'gentle-bob 2s ease-in-out infinite' } : null}>
      <path d="M 56 178 Q 64 188 74 188 Q 82 196 78 206 Q 86 216 78 226 Q 72 238 56 236 Q 40 238 34 226 Q 26 216 34 206 Q 30 196 38 188 Q 48 188 56 178 Z" {...reg(fills, onRegion, 'pearl-flames')} />
      <ellipse cx="56" cy="211" rx="14" ry="14" {...reg(fills, onRegion, 'pearl')} />
      </g>
      <path d="M 40 466 L 72 466 L 80 520 L 64 522 L 56 486 L 46 522 L 30 520 Z" {...reg(fills, onRegion, 'dancer-1-pants')} />
      <path d="M 38 428 Q 56 418 68 424 L 79 424 L 80 438 L 71 444 L 73 470 L 39 470 Z" {...reg(fills, onRegion, 'dancer-1-shirt')} />
      <path d="M 39 460 L 72 460 M 48 436 Q 52 450 74 456" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <ellipse cx="54" cy="404" rx="14" ry="16" {...reg(fills, onRegion, 'dancer-1-face')} />
      <path d="M 39 402 Q 38 384 54 384 Q 70 384 69 402 Q 54 394 39 402 Z" {...reg(fills, onRegion, 'dancer-1-hat')} />
      <circle cx="48" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="59" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 48 412 Q 54 417 59 412" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="77" cy="430" r="5" fill="#FFFDF5" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 180 466 L 212 466 L 220 520 L 204 522 L 196 486 L 186 522 L 170 520 Z" {...reg(fills, onRegion, 'dancer-2-pants')} />
      <path d="M 178 428 Q 196 418 208 424 L 221 424 L 222 438 L 211 444 L 213 470 L 179 470 Z" {...reg(fills, onRegion, 'dancer-2-shirt')} />
      <path d="M 179 460 L 212 460 M 188 436 Q 192 450 216 456" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <ellipse cx="194" cy="404" rx="14" ry="16" {...reg(fills, onRegion, 'dancer-2-face')} />
      <path d="M 179 402 Q 178 384 194 384 Q 210 384 209 402 Q 194 394 179 402 Z" {...reg(fills, onRegion, 'dancer-2-hat')} />
      <circle cx="188" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="199" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 188 412 Q 194 417 199 412" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="219" cy="430" r="5" fill="#FFFDF5" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 266 466 L 298 466 L 306 520 L 290 522 L 282 486 L 272 522 L 256 520 Z" {...reg(fills, onRegion, 'dancer-3-pants')} />
      <path d="M 264 428 Q 282 418 294 424 L 307 424 L 308 438 L 297 444 L 299 470 L 265 470 Z" {...reg(fills, onRegion, 'dancer-3-shirt')} />
      <path d="M 265 460 L 298 460 M 274 436 Q 278 450 302 456" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <ellipse cx="280" cy="404" rx="14" ry="16" {...reg(fills, onRegion, 'dancer-3-face')} />
      <path d="M 265 402 Q 264 384 280 384 Q 296 384 295 402 Q 280 394 265 402 Z" {...reg(fills, onRegion, 'dancer-3-hat')} />
      <circle cx="274" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="285" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 274 412 Q 280 417 285 412" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="305" cy="430" r="5" fill="#FFFDF5" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 350 466 L 382 466 L 390 520 L 374 522 L 366 486 L 356 522 L 340 520 Z" {...reg(fills, onRegion, 'dancer-4-pants')} />
      <path d="M 348 428 Q 366 418 378 424 L 391 424 L 392 438 L 381 444 L 383 470 L 349 470 Z" {...reg(fills, onRegion, 'dancer-4-shirt')} />
      <path d="M 349 460 L 382 460 M 358 436 Q 362 450 386 456" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <ellipse cx="364" cy="404" rx="14" ry="16" {...reg(fills, onRegion, 'dancer-4-face')} />
      <path d="M 349 402 Q 348 384 364 384 Q 380 384 379 402 Q 364 394 349 402 Z" {...reg(fills, onRegion, 'dancer-4-hat')} />
      <circle cx="358" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="369" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 358 412 Q 364 417 369 412" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="389" cy="430" r="5" fill="#FFFDF5" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 432 466 L 464 466 L 472 520 L 456 522 L 448 486 L 438 522 L 422 520 Z" {...reg(fills, onRegion, 'dancer-5-pants')} />
      <path d="M 430 428 Q 448 418 460 424 L 473 424 L 474 438 L 463 444 L 465 470 L 431 470 Z" {...reg(fills, onRegion, 'dancer-5-shirt')} />
      <path d="M 431 460 L 464 460 M 440 436 Q 444 450 468 456" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <ellipse cx="446" cy="404" rx="14" ry="16" {...reg(fills, onRegion, 'dancer-5-face')} />
      <path d="M 431 402 Q 430 384 446 384 Q 462 384 461 402 Q 446 394 431 402 Z" {...reg(fills, onRegion, 'dancer-5-hat')} />
      <circle cx="440" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="451" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 440 412 Q 446 417 451 412" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="471" cy="430" r="5" fill="#FFFDF5" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 508 466 L 540 466 L 548 520 L 532 522 L 524 486 L 514 522 L 498 520 Z" {...reg(fills, onRegion, 'dancer-6-pants')} />
      <path d="M 506 428 Q 524 418 536 424 L 549 424 L 550 438 L 539 444 L 541 470 L 507 470 Z" {...reg(fills, onRegion, 'dancer-6-shirt')} />
      <path d="M 507 460 L 540 460 M 516 436 Q 520 450 544 456" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <ellipse cx="522" cy="404" rx="14" ry="16" {...reg(fills, onRegion, 'dancer-6-face')} />
      <path d="M 507 402 Q 506 384 522 384 Q 538 384 537 402 Q 522 394 507 402 Z" {...reg(fills, onRegion, 'dancer-6-hat')} />
      <circle cx="516" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="527" cy="406" r="1.9" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 516 412 Q 522 417 527 412" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="547" cy="430" r="5" fill="#FFFDF5" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <rect x="160" y="536" width="280" height="36" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="560" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>新年快樂 · LUNAR NEW YEAR</text>
    </svg>
  );
}

// ----- 38. THE FORBIDDEN CITY — Beijing, 1420 -----
function ForbiddenCitySVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* sun */}
      <g style={alive ? { animation: 'sun-pulse 2.6s ease-in-out infinite', transformOrigin: '120px 100px' } : null}>
        <circle cx="120" cy="100" r="34" {...reg(fills, onRegion, 'sun')} />
      </g>
      {/* clouds */}
      <path d="M 380 80 Q 380 60 402 60 Q 408 46 428 46 Q 448 46 452 60 Q 472 60 472 80 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 470 130 Q 470 114 488 114 Q 492 102 510 102 Q 528 102 532 114 Q 550 114 550 130 Z" {...reg(fills, onRegion, 'cloud-r')} />

      {/* distant hills */}
      <path d="M 20 240 Q 100 200 200 230 Q 300 200 400 230 Q 500 200 580 240 L 580 280 L 20 280 Z" {...reg(fills, onRegion, 'hills')} />

      {/* ---- Forbidden City Palace ---- */}
      {/* lower platform / marble terrace */}
      <rect x="60" y="440" width="480" height="32" {...reg(fills, onRegion, 'platform-1')} />
      <rect x="40" y="472" width="520" height="22" {...reg(fills, onRegion, 'platform-2')} />
      {/* platform balustrade dots */}
      {[80,140,200,260,320,380,440,500].map((x,i) => (
        <circle key={`bp-${i}`} cx={x} cy="446" r="3" fill={STROKE} stroke="none" />
      ))}
      {[80,140,200,260,320,380,440,500].map((x,i) => (
        <circle key={`bp2-${i}`} cx={x} cy="478" r="3" fill={STROKE} stroke="none" />
      ))}

      {/* central stairs */}
      <path d="M 260 440 L 340 440 L 360 494 L 240 494 Z" {...reg(fills, onRegion, 'stairs')} />
      <line x1="248" y1="458" x2="352" y2="458" stroke={STROKE} strokeWidth="1.4" />
      <line x1="244" y1="476" x2="356" y2="476" stroke={STROKE} strokeWidth="1.4" />
      {/* central marble ramp with carving */}
      <rect x="284" y="440" width="32" height="54" {...reg(fills, onRegion, 'marble-ramp')} />
      <path d="M 290 450 Q 300 446 310 450 Q 300 458 290 454 Z" fill={STROKE} stroke="none" opacity="0.45" />
      <path d="M 290 470 Q 300 466 310 470 Q 300 478 290 474 Z" fill={STROKE} stroke="none" opacity="0.45" />

      {/* red palace walls */}
      <rect x="100" y="320" width="400" height="120" {...reg(fills, onRegion, 'wall')} />
      {/* central archway gate */}
      <path d="M 274 440 L 326 440 L 326 380 Q 300 360 274 380 Z" {...reg(fills, onRegion, 'gate')} />
      {/* side gates (smaller) */}
      <path d="M 168 440 L 208 440 L 208 396 Q 188 380 168 396 Z" {...reg(fills, onRegion, 'gate-l')} />
      <path d="M 392 440 L 432 440 L 432 396 Q 412 380 392 396 Z" {...reg(fills, onRegion, 'gate-r')} />
      {/* round window above central gate */}
      <circle cx="300" cy="350" r="14" {...reg(fills, onRegion, 'window')} />
      <line x1="286" y1="350" x2="314" y2="350" stroke={STROKE} strokeWidth="1.4" />
      <line x1="300" y1="336" x2="300" y2="364" stroke={STROKE} strokeWidth="1.4" />

      {/* lower roof — wide, with upturned eaves */}
      <path d="M 80 320 L 520 320 L 510 290 L 90 290 Z" {...reg(fills, onRegion, 'roof-eave-lower')} />
      <path d="M 80 320 L 60 322 L 70 304 L 90 290 Z" {...reg(fills, onRegion, 'eave-tip-ll')} />
      <path d="M 520 320 L 540 322 L 530 304 L 510 290 Z" {...reg(fills, onRegion, 'eave-tip-lr')} />
      {/* lower roof tiles */}
      {[100,130,160,190,220,250,280,310,340,370,400,430,460,490].map((x,i) => (
        <line key={`t1-${i}`} x1={x} y1="290" x2={x+2} y2="320" stroke={STROKE} strokeWidth="1.2" />
      ))}

      {/* upper roof tier — taller, narrower */}
      <rect x="170" y="240" width="260" height="48" {...reg(fills, onRegion, 'roof-mid-wall')} />
      {/* upper-tier red wall windows */}
      <rect x="200" y="252" width="20" height="24" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <rect x="240" y="252" width="20" height="24" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <rect x="280" y="252" width="20" height="24" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <rect x="320" y="252" width="20" height="24" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <rect x="360" y="252" width="20" height="24" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <rect x="400" y="252" width="20" height="24" fill="none" stroke={STROKE} strokeWidth="1.6" />

      {/* upper roof — golden curved with high upturns */}
      <path d="M 150 240 L 450 240 L 442 196 L 158 196 Z" {...reg(fills, onRegion, 'roof-eave-upper')} />
      <path d="M 150 240 L 132 240 L 138 226 L 158 196 Z" {...reg(fills, onRegion, 'eave-tip-ul')} />
      <path d="M 450 240 L 468 240 L 462 226 L 442 196 Z" {...reg(fills, onRegion, 'eave-tip-ur')} />
      {/* upper roof crown — high peak */}
      <path d="M 158 196 L 442 196 L 410 168 L 190 168 Z" {...reg(fills, onRegion, 'roof-peak')} />
      {/* upper roof tiles */}
      {[170,200,230,260,290,320,350,380,410].map((x,i) => (
        <line key={`t2-${i}`} x1={x} y1="196" x2={x+1} y2="240" stroke={STROKE} strokeWidth="1.2" />
      ))}
      {/* roof ridge ornament (chiwen) */}
      <path d="M 190 168 L 188 156 L 196 152 L 200 162 Z" {...reg(fills, onRegion, 'ridge-l')} />
      <path d="M 410 168 L 412 156 L 404 152 L 400 162 Z" {...reg(fills, onRegion, 'ridge-r')} />
      {/* roof-crown ornament */}
      <circle cx="300" cy="160" r="6" {...reg(fills, onRegion, 'ridge-center')} />

      {/* hanging lanterns under eaves */}
      <line x1="200" y1="290" x2="200" y2="298" stroke={STROKE} strokeWidth="1.4" />
      <line x1="400" y1="290" x2="400" y2="298" stroke={STROKE} strokeWidth="1.4" />
      <ellipse cx="200" cy="310" rx="10" ry="12" {...reg(fills, onRegion, 'lantern-l')} />
      <ellipse cx="400" cy="310" rx="10" ry="12" {...reg(fills, onRegion, 'lantern-r')} />

      {/* plaza tile */}
      <path d="M 20 494 L 580 494 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'plaza')} />
      {/* plaza tile lines */}
      {[20,140,260,380,500].map((x,i) => (
        <line key={`pt-${i}`} x1={x} y1="494" x2={x} y2="580" stroke={STROKE} strokeWidth="1" />
      ))}
      <line x1="20" y1="540" x2="580" y2="540" stroke={STROKE} strokeWidth="1" />

      {/* stone lions guarding stairs */}
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite' } : null} transform="translate(140, 510)">
        <ellipse cx="0" cy="0" rx="22" ry="14" {...reg(fills, onRegion, 'lion-l-body')} />
        <ellipse cx="0" cy="-18" rx="14" ry="12" {...reg(fills, onRegion, 'lion-l-head')} />
        <path d="M -14 -22 Q -16 -36 -8 -32 Q 0 -36 0 -22 Q 0 -36 8 -32 Q 16 -36 14 -22" fill="none" stroke={STROKE} strokeWidth="1.6" />
        <circle cx="-4" cy="-20" r="1.6" fill={STROKE} stroke="none" />
        <circle cx="4" cy="-20" r="1.6" fill={STROKE} stroke="none" />
        <path d="M -4 -14 Q 0 -10 4 -14" fill="none" stroke={STROKE} strokeWidth="1.4" />
        <rect x="-22" y="10" width="44" height="6" {...reg(fills, onRegion, 'lion-l-base')} />
      </g>
      <g style={alive ? { animation: 'gentle-bob 3.2s ease-in-out infinite', animationDelay:'0.4s' } : null} transform="translate(460, 510)">
        <ellipse cx="0" cy="0" rx="22" ry="14" {...reg(fills, onRegion, 'lion-r-body')} />
        <ellipse cx="0" cy="-18" rx="14" ry="12" {...reg(fills, onRegion, 'lion-r-head')} />
        <path d="M -14 -22 Q -16 -36 -8 -32 Q 0 -36 0 -22 Q 0 -36 8 -32 Q 16 -36 14 -22" fill="none" stroke={STROKE} strokeWidth="1.6" />
        <circle cx="-4" cy="-20" r="1.6" fill={STROKE} stroke="none" />
        <circle cx="4" cy="-20" r="1.6" fill={STROKE} stroke="none" />
        <path d="M -4 -14 Q 0 -10 4 -14" fill="none" stroke={STROKE} strokeWidth="1.4" />
        <rect x="-22" y="10" width="44" height="6" {...reg(fills, onRegion, 'lion-r-base')} />
      </g>

      {/* banner */}
      <rect x="160" y="540" width="280" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="563" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>紫禁城 · FORBIDDEN CITY</text>
    </svg>
  );
}

// ============================================================
// Page entries
// ============================================================
const CHINA_PAGES = [
  {
    id: 'zheng-he-ship',
    title: "Zheng He's Treasure Ship",
    subtitle: 'The Ming Voyages, 1405',
    collection: 'world',
    eraLabel: 'Ming Voyages',
    eraColor: '#2C5F8B',
    bgPreview: '#D6E0EA',
    fact: "Admiral Zheng He sailed across the Indian Ocean nearly a century before Columbus crossed the Atlantic. Old records say his largest ships were 400 feet long — bigger than a football field — but some historians think they were smaller.",
    Component: ZhengHeShipSVG,
    readingLevel: { lexile: 820, gradeBand: '4–5', guidedReading: 'P', wordCount: 32, complexity: 'Challenging' },
    keyVocab: ['admiral', 'junk', 'voyage', 'fleet', 'tribute'],
    standards: ['RI.4.4', 'RI.4.7', 'RI.4.1', 'SL.4.2'],
    regions: ['sky','sun','cloud-l','cloud-r','distant-land','distant-pagoda','distant-pagoda-roof','sea','escort-hull','escort-sail','hull','stern-castle','stern-curve','stern-roof','bow-castle','bow-roof','deck-rail','sail-fore','sail-main','sail-mizzen','flag-main','flag-fore','flag-mizzen','banner'],
    quest: {
      heading: 'Admiral of the Seven Seas',
      author: 'Ming Dynasty · 1405',
      lines: [
        'I am a giant Chinese ship with red battened {0}.',
        'My admiral, Zheng He, sailed across the wide {1}.',
        'My fleet carried gold, silk, and gifts to far-off {2}.',
      ],
      blanks: [
        { answer: 'sails', choices: ['sails', 'socks',   'snails',   'spoons']   },
        { answer: 'ocean', choices: ['ocean', 'oven',    'orange',   'octopus']  },
        { answer: 'lands', choices: ['lands', 'lemons',  'ladybugs', 'ladders']  },
      ],
      voice: {
        // Steady, sea-captain narrator
        hints: [/daniel/i, /alex/i, /tom/i, /bruce/i, /reed/i, /microsoft (mark|guy)/i],
        rate: 0.78, pitch: 0.86,
      },
    },
  },
  {
    id: 'terracotta',
    title: 'The Terracotta Warrior',
    subtitle: "Xi'an, 210 BC",
    collection: 'world',
    eraLabel: 'Qin Dynasty',
    eraColor: '#A06038',
    bgPreview: '#E2C9A0',
    fact: "Emperor Qin Shi Huang ordered an army of over 8,000 life-sized clay soldiers to guard his tomb. Every face is different — no two warriors are alike.",
    Component: TerracottaWarriorSVG,
    readingLevel: { lexile: 800, gradeBand: '4–5', guidedReading: 'O', wordCount: 28, complexity: 'Challenging' },
    keyVocab: ['emperor', 'terracotta', 'tomb', 'dynasty', 'archaeologist'],
    standards: ['RI.4.4', 'RI.4.7', 'RI.4.1', 'SL.4.2'],
    regions: ['background','ridge','floor','boot-l','boot-r','pants-l','pants-r','tunic-skirt','belt','sash','buckle','chest-armor','shoulder-l','shoulder-r','arm-l','arm-r','hand-l','hand-r','collar','neck','face','hair-cap','topknot','headband','banner'],
    quest: {
      heading: 'Guardian of the Emperor',
      author: 'Qin Dynasty · 210 BC',
      lines: [
        'I am a soldier made of {0}.',
        'I was buried over two thousand {1} ago.',
        'I guard the tomb of the first Chinese {2}.',
      ],
      blanks: [
        { answer: 'clay',    choices: ['clay',    'cake',     'crayon',   'cloud']    },
        { answer: 'years',   choices: ['years',   'yawns',    'yo-yos',   'yards']    },
        { answer: 'emperor', choices: ['emperor', 'elephant', 'envelope', 'engineer'] },
      ],
      voice: {
        // Silent-soldier narrator — stoic, low
        hints: [/daniel/i, /bruce/i, /tom/i, /reed/i, /microsoft mark/i],
        rate: 0.72, pitch: 0.78,
      },
    },
  },
  {
    id: 'chinese-dragon',
    title: 'The Chinese Dragon',
    subtitle: 'Lunar New Year',
    collection: 'world',
    eraLabel: 'Lunar New Year',
    eraColor: '#D43A20',
    bgPreview: '#F3DDD0',
    fact: "In China, dragons are friendly — they bring rain, harvests, and good luck. At Lunar New Year, teams of dancers carry a long dragon on poles, making it twist and leap through the streets.",
    Component: ChineseDragonSVG,
    readingLevel: { lexile: 700, gradeBand: '3–4', guidedReading: 'M', wordCount: 32, complexity: 'Moderate' },
    keyVocab: ['dragon', 'lantern', 'fortune', 'parade', 'festival'],
    standards: ['RL.3.2', 'RI.4.4', 'SL.3.2', 'L.4.4'],
    regions: ['sky','lantern-1','lantern-1-top','lantern-1-bot','lantern-2','lantern-2-top','lantern-2-bot','lantern-3','lantern-3-top','lantern-3-bot','lantern-4','lantern-4-top','lantern-4-bot','street','fins','tail-fin','body-5','body-4','body-3','body-2','body-1','mane-1','mane-2','horn-r','horn-l','beard','jaw','mouth','head','brow','eye','pearl-flames','pearl','dancer-1-pants','dancer-1-shirt','dancer-1-face','dancer-1-hat','dancer-2-pants','dancer-2-shirt','dancer-2-face','dancer-2-hat','dancer-3-pants','dancer-3-shirt','dancer-3-face','dancer-3-hat','dancer-4-pants','dancer-4-shirt','dancer-4-face','dancer-4-hat','dancer-5-pants','dancer-5-shirt','dancer-5-face','dancer-5-hat','dancer-6-pants','dancer-6-shirt','dancer-6-face','dancer-6-hat','banner'],
    quest: {
      heading: 'A Friendly Dragon',
      author: 'China · Lunar New Year',
      lines: [
        'In China, I bring good {0}.',
        'My body is long and painted {1}.',
        'I dance through the streets at Lunar New {2}.',
      ],
      blanks: [
        { answer: 'luck', choices: ['luck', 'lunch',  'lemons', 'laundry'] },
        { answer: 'red',  choices: ['red',  'rusty',  'rainy',  'rolling'] },
        { answer: 'Year', choices: ['Year', 'Yam',    'Yacht',  'Yawn']    },
      ],
      voice: {
        // Festive, bouncy narrator
        hints: [/samantha/i, /allison/i, /karen/i, /ava/i, /microsoft (aria|jenny|zira)/i],
        rate: 0.86, pitch: 1.08,
      },
    },
  },
  {
    id: 'forbidden-city',
    title: 'The Forbidden City',
    subtitle: 'Beijing, 1420',
    collection: 'world',
    eraLabel: 'Ming Dynasty',
    eraColor: '#D4A02A',
    bgPreview: '#F2DC9C',
    fact: "The Forbidden City was the emperor's home for nearly 500 years. Legend says it has 9,999 rooms, but the real number is closer to 9,000. It has golden tile roofs, and stone lions guard its gates.",
    Component: ForbiddenCitySVG,
    readingLevel: { lexile: 800, gradeBand: '4–5', guidedReading: 'O', wordCount: 26, complexity: 'Challenging' },
    keyVocab: ['emperor', 'palace', 'dynasty', 'imperial', 'forbidden'],
    standards: ['RI.4.7', 'RI.4.4', 'RI.4.1', 'SL.4.2'],
    regions: ['sky','sun','cloud-l','cloud-r','hills','platform-1','platform-2','stairs','marble-ramp','wall','gate','gate-l','gate-r','window','roof-eave-lower','eave-tip-ll','eave-tip-lr','roof-mid-wall','roof-eave-upper','eave-tip-ul','eave-tip-ur','roof-peak','ridge-l','ridge-r','ridge-center','lantern-l','lantern-r','plaza','lion-l-body','lion-l-head','lion-l-base','lion-r-body','lion-r-head','lion-r-base','banner'],
    quest: {
      heading: 'Palace of the Emperor',
      author: 'Ming Dynasty · 1420',
      lines: [
        'I am a great palace with golden {0}.',
        'I was home to China\u2019s mighty {1}.',
        'I stand in the heart of the city of {2}.',
      ],
      blanks: [
        { answer: 'roofs',   choices: ['roofs',   'rugs',     'rocks',  'ropes']    },
        { answer: 'emperor', choices: ['emperor', 'elephant', 'engine', 'envelope'] },
        { answer: 'Beijing', choices: ['Beijing', 'Berry',    'Beanbag','Boots']    },
      ],
      voice: {
        // Stately ceremonial voice
        hints: [/daniel/i, /alex/i, /samantha/i, /serena/i, /microsoft (mark|aria|guy)/i],
        rate: 0.78, pitch: 0.92,
      },
    },
  },
];

if (window.PAGES_DATA && Array.isArray(window.PAGES_DATA)) {
  CHINA_PAGES.forEach(p => window.PAGES_DATA.push(p));
}

Object.assign(window, { ZhengHeShipSVG, TerracottaWarriorSVG, ChineseDragonSVG, ForbiddenCitySVG });
