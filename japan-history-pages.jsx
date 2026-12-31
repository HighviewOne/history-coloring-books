// =================================================================
// Japanese history coloring pages — 4 additions:
//   • The Samurai Warrior (Feudal Japan)
//   • Mount Fuji with the Chureito Pagoda
//   • The Torii Gate of Itsukushima
//   • Hokusai's "Great Wave off Kanagawa"
// =================================================================

// ----- 31. SAMURAI WARRIOR -----
function SamuraiSVG({ fills, onRegion, alive }) {
  // Five-petaled cherry blossom
  const blossom = (cx, cy, r) => Array.from({ length: 5 }, (_, i) => {
    const at = (k, d) => { const a = -Math.PI / 2 + (i + k) * Math.PI * 2 / 5; return `${(cx + Math.cos(a) * d).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)}`; };
    return `${i ? '' : `M ${at(-0.5, r * 0.5)} `}C ${at(-0.5, r * 1.15)} ${at(-0.2, r * 1.25)} ${at(0, r)} C ${at(0.2, r * 1.25)} ${at(0.5, r * 1.15)} ${at(0.5, r * 0.5)}`;
  }).join(' ') + ' Z';
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* paper screen */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'background')} />
      <path d="M 140 20 L 140 460 M 260 20 L 260 460 M 380 20 L 380 460 M 500 20 L 500 460 M 20 120 L 580 120 M 20 220 L 580 220 M 20 320 L 580 320 M 20 420 L 580 420" fill="none" strokeWidth="1.2" style={{ pointerEvents: 'none' }} />
      {/* tatami mats */}
      <path d="M 20 460 L 580 460 L 580 552 Q 580 580 552 580 L 48 580 Q 20 580 20 552 Z" {...reg(fills, onRegion, 'tatami')} />
      <path d="M 20 522 L 580 522 M 130 460 L 130 522 M 470 460 L 470 522" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* bamboo */}
      <path d="M 52 478 L 54 60 L 74 60 L 76 478 Z" {...reg(fills, onRegion, 'bamboo')} />
      <path d="M 88 478 L 90 130 L 106 130 L 108 478 Z" {...reg(fills, onRegion, 'bamboo-2')} />
      <path d="M 50 132 L 78 132 M 50 212 L 78 212 M 50 292 L 78 292 M 50 372 L 78 372 M 50 440 L 78 440 M 86 190 L 110 190 M 86 270 L 110 270 M 86 350 L 110 350 M 86 424 L 110 424" fill="none" strokeWidth="2.4" style={{ pointerEvents: 'none' }} />
      <path d="M 76 132 Q 100 84 140 82 Q 118 122 76 132 Z" {...reg(fills, onRegion, 'bamboo-leaf-1')} />
      <path d="M 76 134 Q 116 128 142 156 Q 104 164 76 134 Z" {...reg(fills, onRegion, 'bamboo-leaf-2')} />
      <path d="M 52 212 Q 26 206 26 168 Q 50 178 52 212 Z" {...reg(fills, onRegion, 'bamboo-leaf-3')} />
      <path d="M 108 350 Q 124 306 158 300 Q 144 340 108 350 Z" {...reg(fills, onRegion, 'bamboo-leaf-4')} />
      {/* cherry blossom branch */}
      <path d="M 580 78 Q 516 80 446 142 Q 442 152 452 152 Q 514 104 580 98 Z" {...reg(fills, onRegion, 'branch')} />
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite' } : null}>
      <path d={blossom(474, 128, 20)} {...reg(fills, onRegion, 'blossom-1')} />
      <circle cx="474" cy="128" r="2.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d={blossom(508, 86, 19)} {...reg(fills, onRegion, 'blossom-2')} />
      <circle cx="508" cy="86" r="2.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d={blossom(528, 122, 17)} {...reg(fills, onRegion, 'blossom-3')} />
      <circle cx="528" cy="122" r="2.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d={blossom(556, 74, 18)} {...reg(fills, onRegion, 'blossom-4')} />
      <circle cx="556" cy="74" r="2.6" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      </g>
      {/* ---- SAMURAI ---- */}
      {/* scabbard, worn at his left hip */}
      <path d="M 366 338 L 382 328 L 474 446 L 458 458 Z" {...reg(fills, onRegion, 'saya')} />
      {/* legs: wide trousers, shin guards and sandals */}
      <path d="M 238 498 L 276 498 L 280 516 L 224 516 Q 226 500 238 498 Z" {...reg(fills, onRegion, 'foot-l')} />
      <path d="M 238 498 L 276 498 L 280 516 L 224 516 Q 226 500 238 498 Z" transform="matrix(-1 0 0 1 600 0)" {...reg(fills, onRegion, 'foot-r')} />
      <path d="M 236 452 L 280 452 L 274 502 L 242 502 Z" {...reg(fills, onRegion, 'shin-l')} />
      <path d="M 236 452 L 280 452 L 274 502 L 242 502 Z" transform="matrix(-1 0 0 1 600 0)" {...reg(fills, onRegion, 'shin-r')} />
      <path d="M 224 388 L 299 390 L 290 460 Q 256 476 222 460 Z" {...reg(fills, onRegion, 'hakama-l')} />
      <path d="M 224 388 L 299 390 L 290 460 Q 256 476 222 460 Z" transform="matrix(-1 0 0 1 600 0)" {...reg(fills, onRegion, 'hakama-r')} />
      <path d="M 246 398 L 242 462 M 270 398 L 268 464 M 354 398 L 358 462 M 330 398 L 332 464 M 252 474 L 254 500 M 264 474 L 263 500 M 348 474 L 346 500 M 336 474 L 337 500" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* armor skirt: five hanging plates */}
      <path d="M 238.0 334 L 262.8 334 L 247.2 396 L 212.0 396 Z" {...reg(fills, onRegion, 'kusazuri-0')} />
      <path d="M 262.8 334 L 287.6 334 L 282.4 396 L 247.2 396 Z" {...reg(fills, onRegion, 'kusazuri-1')} />
      <path d="M 287.6 334 L 312.4 334 L 317.6 396 L 282.4 396 Z" {...reg(fills, onRegion, 'kusazuri-2')} />
      <path d="M 312.4 334 L 337.2 334 L 352.8 396 L 317.6 396 Z" {...reg(fills, onRegion, 'kusazuri-3')} />
      <path d="M 337.2 334 L 362.0 334 L 388.0 396 L 352.8 396 Z" {...reg(fills, onRegion, 'kusazuri-4')} />
      <path d="M 233 348 L 367 348 M 227 363 L 373 363 M 220 379 L 380 379" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* chest armor with a family crest */}
      <path d="M 246 228 Q 300 246 354 228 L 364 322 Q 300 336 236 322 Z" {...reg(fills, onRegion, 'do-plate')} />
      <path d="M 244 254 Q 300 270 356 254 M 241 282 Q 300 298 359 282 M 238 306 Q 300 322 362 306" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <circle cx="300" cy="278" r="19" {...reg(fills, onRegion, 'mon')} />
      <path d="M 300 278 m 0 -13 l 0 26 M 289 271.5 l 22 13 M 289 284.5 l 22 -13" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 235 318 Q 300 334 365 318 L 367 338 Q 300 354 233 338 Z" {...reg(fills, onRegion, 'obi')} />
      <path d="M 284 326 L 316 326 L 320 346 L 280 346 Z" {...reg(fills, onRegion, 'obi-knot')} />
      {/* sword in his right hand */}
      <path d="M 164 346 Q 162 214 130 96 Q 164 150 174 232 Q 182 290 180 346 Z" {...reg(fills, onRegion, 'katana-blade')} />
      <path d="M 188 306 Q 164 338 164 372 L 190 392 Q 214 356 230 318 Z" {...reg(fills, onRegion, 'arm-l')} />
      <path d="M 412 306 Q 432 340 424 380 L 400 384 Q 394 350 370 318 Z" {...reg(fills, onRegion, 'arm-r')} />
      <path d="M 164 354 L 180 354 L 184 428 L 168 428 Z" {...reg(fills, onRegion, 'tsuka')} />
      <path d="M 167 402 L 182 412 M 182 402 L 168 412 M 168 416 L 183 426 M 183 416 L 168 426" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <ellipse cx="172" cy="350" rx="21" ry="6" {...reg(fills, onRegion, 'tsuba')} />
      <circle cx="176" cy="384" r="14" {...reg(fills, onRegion, 'hand-l')} />
      <circle cx="412" cy="392" r="14" {...reg(fills, onRegion, 'hand-r')} />
      <path d="M 166 380 L 187 380 M 165 387 L 188 387" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      {/* shoulder guards */}
      <path d="M 252 224 Q 208 220 192 242 L 178 316 Q 206 330 234 324 Z" {...reg(fills, onRegion, 'sode-l')} />
      <path d="M 252 224 Q 208 220 192 242 L 178 316 Q 206 330 234 324 Z" transform="matrix(-1 0 0 1 600 0)" {...reg(fills, onRegion, 'sode-r')} />
      <path d="M 189 256 Q 216 268 246 256 M 186 274 Q 212 286 242 276 M 182 294 Q 208 308 238 300 M 411 256 Q 384 268 354 256 M 414 274 Q 388 286 358 276 M 418 294 Q 392 308 362 300" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* face, with an iron mask over the mouth */}
      <path d="M 274 206 L 326 206 L 334 236 Q 300 248 266 236 Z" {...reg(fills, onRegion, 'neck')} />
      <path d="M 266 154 L 334 154 L 334 190 Q 300 204 266 190 Z" {...reg(fills, onRegion, 'face')} />
      <path d="M 274 164 L 292 170 M 326 164 L 308 170" fill="none" strokeWidth="3.4" style={{ pointerEvents: 'none' }} />
      <path d="M 276 178 Q 285 171 294 179 M 324 178 Q 315 171 306 179" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <circle cx="286" cy="178" r="2.8" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <circle cx="314" cy="178" r="2.8" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }} />
      <path d="M 266 186 Q 284 196 294 184 L 300 178 L 306 184 Q 316 196 334 186 Q 334 220 300 230 Q 266 220 266 186 Z" {...reg(fills, onRegion, 'mempo')} />
      <path d="M 286 206 Q 300 200 314 206 M 288 214 L 312 214" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      {/* helmet */}
      <path d="M 246 148 L 270 158 L 268 212 L 218 218 Q 234 186 246 148 Z" {...reg(fills, onRegion, 'shikoro-l')} />
      <path d="M 246 148 L 270 158 L 268 212 L 218 218 Q 234 186 246 148 Z" transform="matrix(-1 0 0 1 600 0)" {...reg(fills, onRegion, 'shikoro-r')} />
      <path d="M 240 170 L 269 176 M 230 194 L 268 196 M 360 170 L 331 176 M 370 194 L 332 196" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 248 150 Q 246 82 300 76 Q 354 82 352 150 Z" {...reg(fills, onRegion, 'kabuto-dome')} />
      <path d="M 278 82 Q 266 108 266 142 M 322 82 Q 334 108 334 142" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 238 154 Q 300 124 362 154 L 354 170 Q 300 146 246 170 Z" {...reg(fills, onRegion, 'kabuto-brim')} />
      <g style={alive ? { animation: 'glow-pulse 2.6s ease-in-out infinite' } : null}>
      <path d="M 292 134 Q 236 116 234 36 Q 256 92 300 114 Z" {...reg(fills, onRegion, 'horn-l')} />
      <path d="M 292 134 Q 236 116 234 36 Q 256 92 300 114 Z" transform="matrix(-1 0 0 1 600 0)" {...reg(fills, onRegion, 'horn-r')} />
      </g>
      <circle cx="300" cy="118" r="16" {...reg(fills, onRegion, 'maedate')} />
      {/* banner */}
      <rect x="185" y="530" width="230" height="38" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="556" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>侍 · THE SAMURAI</text>
    </svg>
  );
}

// ----- 32. MOUNT FUJI WITH PAGODA & CHERRY BLOSSOMS -----
function MountFujiSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* rising sun */}
      <g style={alive ? { animation: 'sun-pulse 3s ease-in-out infinite', transformOrigin: '450px 130px' } : null}>
        <circle cx="450" cy="130" r="48" {...reg(fills, onRegion, 'sun')} />
      </g>
      {/* sun rays — non-colorable */}
      {Array.from({length:10}).map((_,i)=>{
        const a = -Math.PI/2 + i*0.32 - 0.8;
        const x1 = 450 + Math.cos(a)*60, y1 = 130 + Math.sin(a)*60;
        const x2 = 450 + Math.cos(a)*86, y2 = 130 + Math.sin(a)*86;
        return <line key={`sr-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={STROKE} strokeWidth="2" />;
      })}
      {/* clouds */}
      <path d="M 60 200 Q 60 178 86 178 Q 90 162 116 162 Q 142 162 146 178 Q 172 178 172 200 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 380 240 Q 380 220 402 220 Q 406 206 426 206 Q 446 206 450 220 Q 470 220 470 240 Z" {...reg(fills, onRegion, 'cloud-r')} />

      {/* foothills */}
      <path d="M 20 400 Q 100 360 200 396 Q 300 360 400 396 Q 500 360 580 400 L 580 460 L 20 460 Z" {...reg(fills, onRegion, 'hills')} />

      {/* ---- Mount Fuji ---- */}
      {/* main slope */}
      <path d="M 100 440 Q 180 380 240 320 L 360 320 Q 420 380 500 440 Z" {...reg(fills, onRegion, 'fuji-slope')} />
      {/* shaded side */}
      <path d="M 300 180 L 360 320 L 420 380 L 500 440 L 300 440 Z" {...reg(fills, onRegion, 'fuji-shade')} />
      {/* peak */}
      <path d="M 240 320 L 300 180 L 360 320 Z" {...reg(fills, onRegion, 'fuji-peak')} />
      {/* snow cap — three jagged streaks */}
      <path d="M 264 280 L 280 244 L 290 268 L 298 232 L 308 264 L 320 240 L 336 280 L 332 296 L 270 296 Z" {...reg(fills, onRegion, 'snow-cap')} />

      {/* lake reflection */}
      <path d="M 20 460 L 580 460 L 580 510 L 20 510 Z" {...reg(fills, onRegion, 'lake')} />
      <path d="M 60 482 Q 90 478 120 482" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 220 488 Q 250 484 280 488" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 380 482 Q 410 478 440 482" fill="none" stroke={STROKE} strokeWidth="1.4" />

      {/* near grass */}
      <path d="M 20 510 L 580 510 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'ground')} />

      {/* ---- Chureito pagoda — 5-tier ---- */}
      <g transform="translate(110, 410)">
        {/* spire */}
        <line x1="0" y1="-160" x2="0" y2="-186" stroke={STROKE} strokeWidth="2.4" />
        <circle cx="0" cy="-188" r="3" fill={STROKE} stroke="none" />
        {/* tier 1 (top) */}
        <polygon points="-22,-160 22,-160 14,-172 -14,-172" {...reg(fills, onRegion, 'pagoda-roof-1')} />
        <rect x="-10" y="-160" width="20" height="18" {...reg(fills, onRegion, 'pagoda-body-1')} />
        {/* tier 2 */}
        <polygon points="-30,-142 30,-142 20,-156 -20,-156" {...reg(fills, onRegion, 'pagoda-roof-2')} />
        <rect x="-13" y="-142" width="26" height="22" {...reg(fills, onRegion, 'pagoda-body-2')} />
        {/* tier 3 */}
        <polygon points="-38,-120 38,-120 26,-136 -26,-136" {...reg(fills, onRegion, 'pagoda-roof-3')} />
        <rect x="-16" y="-120" width="32" height="22" {...reg(fills, onRegion, 'pagoda-body-3')} />
        {/* tier 4 */}
        <polygon points="-46,-98 46,-98 32,-114 -32,-114" {...reg(fills, onRegion, 'pagoda-roof-4')} />
        <rect x="-19" y="-98" width="38" height="22" {...reg(fills, onRegion, 'pagoda-body-4')} />
        {/* tier 5 (bottom) */}
        <polygon points="-54,-76 54,-76 38,-92 -38,-92" {...reg(fills, onRegion, 'pagoda-roof-5')} />
        <rect x="-22" y="-76" width="44" height="28" {...reg(fills, onRegion, 'pagoda-body-5')} />
        {/* base */}
        <rect x="-28" y="-48" width="56" height="14" {...reg(fills, onRegion, 'pagoda-base')} />
        {/* door */}
        <rect x="-8" y="-72" width="16" height="24" fill={STROKE} stroke="none" opacity="0.6" />
      </g>

      {/* crane flying */}
      <g style={alive ? { animation: 'gentle-bob 2.6s ease-in-out infinite' } : null}>
        <path d="M 260 110 Q 268 102 280 110 Q 288 102 300 110 L 300 116 Q 288 112 280 116 Q 268 112 260 116 Z" {...reg(fills, onRegion, 'crane')} />
        {/* head & legs */}
        <line x1="300" y1="112" x2="316" y2="108" stroke={STROKE} strokeWidth="2" />
        <circle cx="316" cy="108" r="2" fill={STROKE} stroke="none" />
        <line x1="270" y1="116" x2="266" y2="124" stroke={STROKE} strokeWidth="1.4" />
        <line x1="276" y1="116" x2="272" y2="124" stroke={STROKE} strokeWidth="1.4" />
      </g>

      {/* cherry blossom branch — foreground bottom-right */}
      <path d="M 580 540 Q 510 520 460 540 Q 510 528 580 552 Z" {...reg(fills, onRegion, 'branch')} />
      <g style={alive ? { animation: 'wave-flag 3s ease-in-out infinite', transformOrigin: '500px 540px' } : null}>
        <circle cx="500" cy="526" r="10" {...reg(fills, onRegion, 'blossom-1')} />
        <circle cx="476" cy="544" r="10" {...reg(fills, onRegion, 'blossom-2')} />
        <circle cx="528" cy="544" r="9" {...reg(fills, onRegion, 'blossom-3')} />
        <circle cx="508" cy="556" r="8" {...reg(fills, onRegion, 'blossom-4')} />
        <circle cx="464" cy="528" r="7" {...reg(fills, onRegion, 'blossom-5')} />
        {[[500,526],[476,544],[528,544],[508,556],[464,528]].map((p,i)=>(
          <g key={`pm-${i}`}>
            {[0,1,2,3,4].map(k => {
              const a = (k * Math.PI * 2) / 5 - Math.PI/2;
              return <line key={k} x1={p[0]} y1={p[1]} x2={p[0]+Math.cos(a)*5} y2={p[1]+Math.sin(a)*5} stroke={STROKE} strokeWidth="1" />;
            })}
            <circle cx={p[0]} cy={p[1]} r="1.4" fill={STROKE} stroke="none" />
          </g>
        ))}
      </g>

      {/* banner */}
      <rect x="170" y="540" width="260" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="563" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>富士山 · MOUNT FUJI</text>
    </svg>
  );
}

// ----- 33. THE TORII GATE — Itsukushima Shrine -----
function ToriiGateSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* sun */}
      <g style={alive ? { animation: 'sun-pulse 2.8s ease-in-out infinite', transformOrigin: '120px 100px' } : null}>
        <circle cx="120" cy="100" r="38" {...reg(fills, onRegion, 'sun')} />
      </g>
      {/* clouds */}
      <path d="M 380 90 Q 380 70 402 70 Q 408 56 428 56 Q 448 56 452 70 Q 472 70 472 90 Z" {...reg(fills, onRegion, 'cloud-1')} />
      <path d="M 60 200 Q 60 184 80 184 Q 86 170 102 170 Q 118 170 122 184 Q 142 184 142 200 Z" {...reg(fills, onRegion, 'cloud-2')} />

      {/* far mountain (Mt. Misen behind shrine) */}
      <polygon points="20,360 140,200 260,360" {...reg(fills, onRegion, 'mountain-l')} />
      <polygon points="340,360 460,180 580,360" {...reg(fills, onRegion, 'mountain-r')} />
      {/* tree silhouettes on mountains */}
      {[80,110,170,200,420,460,510].map((x,i) => (
        <path key={`t-${i}`} d={`M ${x} 320 L ${x-6} 330 L ${x+6} 330 Z M ${x} 326 L ${x-8} 340 L ${x+8} 340 Z`} fill={STROKE} stroke="none" opacity="0.35" />
      ))}

      {/* sea */}
      <path d="M 20 360 L 580 360 L 580 520 L 20 520 Z" {...reg(fills, onRegion, 'sea')} />
      {/* sea wave lines — non-colorable */}
      <path d="M 40 400 Q 80 392 120 400 Q 160 408 200 400" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <path d="M 240 410 Q 280 402 320 410 Q 360 418 400 410" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <path d="M 440 400 Q 480 392 520 400 Q 540 408 560 400" fill="none" stroke={STROKE} strokeWidth="1.6" />
      <path d="M 60 450 Q 100 444 140 450 Q 180 456 220 450" fill="none" stroke={STROKE} strokeWidth="1.4" />
      <path d="M 360 460 Q 400 454 440 460 Q 480 466 520 460" fill="none" stroke={STROKE} strokeWidth="1.4" />

      {/* sandy bank */}
      <path d="M 20 520 L 580 520 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'shore')} />

      {/* ---- TORII GATE ---- */}
      {/* main upper crossbeam (kasagi) — curved with upturned ends */}
      <path d="M 130 218 Q 300 196 470 218 L 478 244 Q 300 222 122 244 Z" {...reg(fills, onRegion, 'kasagi')} />
      {/* kasagi upturned tips */}
      <path d="M 122 244 L 100 240 L 108 224 L 130 226 Z" {...reg(fills, onRegion, 'kasagi-tip-l')} />
      <path d="M 478 244 L 500 240 L 492 224 L 470 226 Z" {...reg(fills, onRegion, 'kasagi-tip-r')} />
      {/* nuki (second beam below) */}
      <rect x="156" y="262" width="288" height="22" {...reg(fills, onRegion, 'nuki')} />
      {/* center support post connecting beams */}
      {/* gakuzuka (center plaque between beams above nuki) */}
      <rect x="282" y="226" width="36" height="40" {...reg(fills, onRegion, 'plaque')} />
      <text x="300" y="248" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="900" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>神</text>

      {/* left pillar */}
      <path d="M 156 284 L 198 284 L 196 460 L 158 460 Z" {...reg(fills, onRegion, 'pillar-l')} />
      {/* right pillar */}
      <path d="M 402 284 L 444 284 L 442 460 L 404 460 Z" {...reg(fills, onRegion, 'pillar-r')} />
      {/* metal collar bands */}
      <rect x="156" y="288" width="42" height="8" {...reg(fills, onRegion, 'collar-l-top')} />
      <rect x="156" y="448" width="42" height="12" {...reg(fills, onRegion, 'collar-l-bot')} />
      <rect x="402" y="288" width="42" height="8" {...reg(fills, onRegion, 'collar-r-top')} />
      <rect x="402" y="448" width="42" height="12" {...reg(fills, onRegion, 'collar-r-bot')} />
      {/* small support struts (nukiae) on outer pillars */}
      <rect x="142" y="324" width="14" height="60" {...reg(fills, onRegion, 'strut-l')} />
      <rect x="444" y="324" width="14" height="60" {...reg(fills, onRegion, 'strut-r')} />

      {/* reflection in water — non-colorable strokes */}
      <g opacity="0.45">
        <line x1="158" y1="460" x2="160" y2="510" stroke={STROKE} strokeWidth="2" />
        <line x1="196" y1="460" x2="198" y2="510" stroke={STROKE} strokeWidth="2" />
        <line x1="404" y1="460" x2="402" y2="510" stroke={STROKE} strokeWidth="2" />
        <line x1="442" y1="460" x2="440" y2="510" stroke={STROKE} strokeWidth="2" />
      </g>

      {/* boat in distance */}
      <g style={alive ? { animation: 'gentle-bob 2.6s ease-in-out infinite' } : null} transform="translate(60, 444)">
        <path d="M 0 0 L 50 0 L 42 12 L 6 12 Z" {...reg(fills, onRegion, 'boat')} />
        <line x1="22" y1="0" x2="22" y2="-22" stroke={STROKE} strokeWidth="2" />
        <path d="M 22 -22 L 42 -2 L 22 -2 Z" {...reg(fills, onRegion, 'boat-sail')} />
      </g>

      {/* seagulls */}
      <path d="M 360 130 Q 368 122 376 130 Q 384 122 392 130" fill="none" stroke={STROKE} strokeWidth="2" />
      <path d="M 480 160 Q 486 154 492 160 Q 498 154 504 160" fill="none" stroke={STROKE} strokeWidth="2" />

      {/* banner */}
      <rect x="170" y="540" width="260" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="563" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>ITSUKUSHIMA SHRINE · 1168</text>
    </svg>
  );
}

// ----- 34. THE GREAT WAVE OFF KANAGAWA — Hokusai, c. 1831 -----
function GreatWaveSVG({ fills, onRegion, alive }) {
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" stroke={STROKE} strokeWidth={STROKE_W} strokeLinejoin="round" strokeLinecap="round">
      {/* sky panel */}
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      {/* small distant clouds */}
      <path d="M 380 90 Q 380 74 398 74 Q 404 62 422 62 Q 440 62 444 74 Q 462 74 462 90 Z" {...reg(fills, onRegion, 'cloud')} />

      {/* ---- Mount Fuji small in distance (center-back) ---- */}
      <polygon points="240,300 320,170 400,300" {...reg(fills, onRegion, 'fuji')} />
      <path d="M 290 230 L 304 198 L 314 220 L 322 188 L 330 218 L 340 198 L 354 232 L 348 248 L 296 248 Z" {...reg(fills, onRegion, 'fuji-snow')} />

      {/* sea base */}
      <path d="M 20 320 Q 200 332 400 318 Q 500 330 580 320 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'sea-base')} />

      {/* ---- The Great Wave (left side) ---- */}
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite' } : null}>
        {/* main wave body (the curling crest) */}
        <path d="M 20 380 Q 60 240 200 200 Q 340 180 440 280 Q 380 320 320 300 Q 260 280 240 320 Q 200 360 160 360 Q 110 360 84 396 Q 60 432 20 440 Z"
              {...reg(fills, onRegion, 'wave-body')} />
        {/* inner wave (lighter trough) */}
        <path d="M 200 232 Q 270 220 340 240 Q 380 260 360 290 Q 320 260 270 260 Q 220 260 200 290 Z"
              {...reg(fills, onRegion, 'wave-inner')} />

        {/* foam claws curling over (Hokusai's signature tendrils) */}
        <path d="M 420 274 Q 430 244 408 224 Q 416 250 400 268 Z" {...reg(fills, onRegion, 'foam-1')} />
        <path d="M 380 256 Q 386 232 370 218 Q 376 240 364 254 Z" {...reg(fills, onRegion, 'foam-2')} />
        <path d="M 336 248 Q 340 226 326 214 Q 330 234 322 246 Z" {...reg(fills, onRegion, 'foam-3')} />
        <path d="M 296 240 Q 298 218 286 208 Q 290 226 284 240 Z" {...reg(fills, onRegion, 'foam-4')} />
        <path d="M 256 240 Q 254 220 240 212 Q 246 230 244 242 Z" {...reg(fills, onRegion, 'foam-5')} />
        <path d="M 216 248 Q 210 230 196 222 Q 206 240 204 252 Z" {...reg(fills, onRegion, 'foam-6')} />
        <path d="M 176 264 Q 168 246 154 240 Q 166 258 164 268 Z" {...reg(fills, onRegion, 'foam-7')} />
        <path d="M 138 286 Q 128 270 114 264 Q 126 282 126 292 Z" {...reg(fills, onRegion, 'foam-8')} />
      </g>

      {/* secondary smaller wave on right */}
      <g style={alive ? { animation: 'gentle-bob 2.6s ease-in-out infinite', animationDelay: '0.3s' } : null}>
        <path d="M 420 380 Q 470 340 540 340 Q 580 350 580 380 Q 540 410 480 410 Q 440 410 420 380 Z" {...reg(fills, onRegion, 'wave-2')} />
        <path d="M 540 358 Q 552 348 568 354 Q 562 364 548 364 Z" {...reg(fills, onRegion, 'foam-r-1')} />
        <path d="M 500 364 Q 514 354 530 360 Q 522 372 508 372 Z" {...reg(fills, onRegion, 'foam-r-2')} />
      </g>

      {/* third wave further right */}
      <g style={alive ? { animation: 'gentle-bob 3s ease-in-out infinite', animationDelay: '0.6s' } : null}>
        <path d="M 360 460 Q 440 420 540 430 Q 580 438 580 460 Q 520 480 440 478 Q 380 478 360 460 Z" {...reg(fills, onRegion, 'wave-3')} />
      </g>

      {/* ---- Boats (oshiokuri-bune) with rowers ---- */}
      <g style={alive ? { animation: 'gentle-bob 2.8s ease-in-out infinite' } : null} transform="translate(140, 380)">
        {/* boat hull — long & slender */}
        <path d="M 0 0 Q 60 -10 130 0 L 124 18 Q 60 24 6 18 Z" {...reg(fills, onRegion, 'boat-1')} />
        {/* hull plank lines */}
        <line x1="6" y1="6" x2="124" y2="6" stroke={STROKE} strokeWidth="1.4" />
        <line x1="8" y1="12" x2="122" y2="12" stroke={STROKE} strokeWidth="1.4" />
        {/* rowers — 4 small huddled figures */}
        {[24,52,80,108].map((x,i) => (
          <g key={`r1-${i}`}>
            <ellipse cx={x} cy="-12" rx="6" ry="10" {...reg(fills, onRegion, `rower1-${i}`)} />
            <circle cx={x} cy="-22" r="4" fill={STROKE} stroke="none" />
          </g>
        ))}
      </g>

      <g style={alive ? { animation: 'gentle-bob 3.2s ease-in-out infinite', animationDelay: '0.4s' } : null} transform="translate(280, 430)">
        <path d="M 0 0 Q 50 -8 110 0 L 104 16 Q 50 22 6 16 Z" {...reg(fills, onRegion, 'boat-2')} />
        <line x1="6" y1="6" x2="104" y2="6" stroke={STROKE} strokeWidth="1.4" />
        {[22,48,74,98].map((x,i) => (
          <g key={`r2-${i}`}>
            <ellipse cx={x} cy="-10" rx="5" ry="8" {...reg(fills, onRegion, `rower2-${i}`)} />
            <circle cx={x} cy="-18" r="3" fill={STROKE} stroke="none" />
          </g>
        ))}
      </g>

      {/* tiny foam droplets in sky (Hokusai's flecks) */}
      {[[260,164],[300,156],[340,162],[380,160],[220,180],[180,176],[400,180],[420,196]].map((p,i)=>(
        <circle key={`fd-${i}`} cx={p[0]} cy={p[1]} r="2.4" fill={STROKE} stroke="none" />
      ))}

      {/* banner */}
      <rect x="160" y="540" width="280" height="34" rx="6" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="563" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="17" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>THE GREAT WAVE · 北斎</text>
    </svg>
  );
}

// ============================================================
// Page entries
// ============================================================
const JAPAN_PAGES = [
  {
    id: 'samurai',
    title: 'The Samurai',
    subtitle: 'Way of the Warrior',
    collection: 'world',
    eraLabel: 'Feudal Japan',
    eraColor: '#7A1A18',
    bgPreview: '#E8DDC8',
    fact: "Samurai trained from childhood in both sword-fighting and poetry. Their armor was made from hundreds of small iron plates laced together with silk cord, light enough to ride a horse in.",
    Component: SamuraiSVG,
    readingLevel: { lexile: 800, gradeBand: '4–5', guidedReading: 'O', wordCount: 26, complexity: 'Challenging' },
    keyVocab: ['samurai', 'katana', 'shogun', 'honor', 'kabuto'],
    standards: ['RI.4.4', 'RI.4.1', 'L.4.4', 'SL.4.2'],
    regions: ['background','tatami','bamboo','bamboo-2','bamboo-leaf-1','bamboo-leaf-2','bamboo-leaf-3','bamboo-leaf-4','branch','blossom-1','blossom-2','blossom-3','blossom-4','saya','foot-l','foot-r','shin-l','shin-r','hakama-l','hakama-r','kusazuri-0','kusazuri-1','kusazuri-2','kusazuri-3','kusazuri-4','do-plate','mon','obi','obi-knot','katana-blade','arm-l','arm-r','tsuka','tsuba','hand-l','hand-r','sode-l','sode-r','neck','face','mempo','shikoro-l','shikoro-r','kabuto-dome','kabuto-brim','horn-l','horn-r','maedate','banner'],
    quest: {
      heading: 'The Code of the Warrior',
      author: 'Feudal Japan · Bushidō',
      lines: [
        'I am a brave Japanese {0}.',
        'My sharp curved sword is called a {1}.',
        'My great helmet is the {2}.',
      ],
      blanks: [
        { answer: 'samurai', choices: ['samurai', 'sandwich', 'sailor',   'snowman'] },
        { answer: 'katana',  choices: ['katana',  'kitten',   'kayak',    'kazoo']   },
        { answer: 'kabuto',  choices: ['kabuto',  'koala',    'kimono',   'kiwi']    },
      ],
      voice: {
        // Stern, controlled, slightly formal
        hints: [/daniel/i, /alex/i, /tom/i, /bruce/i, /reed/i, /microsoft (mark|guy)/i],
        rate: 0.74, pitch: 0.84,
      },
    },
  },
  {
    id: 'mount-fuji',
    title: 'Mount Fuji',
    subtitle: 'Land of the Rising Sun',
    collection: 'world',
    eraLabel: 'Edo Period',
    eraColor: '#3B6BA5',
    bgPreview: '#F7DCDA',
    fact: "Mount Fuji is the tallest mountain in Japan and is actually a sleeping volcano. People have climbed its 12,388-foot peak for over 1,300 years to watch the sunrise from the summit.",
    Component: MountFujiSVG,
    readingLevel: { lexile: 720, gradeBand: '3–4', guidedReading: 'N', wordCount: 24, complexity: 'Moderate' },
    keyVocab: ['volcano', 'sacred', 'blossom', 'pagoda'],
    standards: ['RI.3.7', 'RI.3.4', 'RI.4.1', 'SL.3.2'],
    regions: ['sky','sun','cloud-l','cloud-r','hills','fuji-slope','fuji-shade','fuji-peak','snow-cap','lake','ground','pagoda-roof-1','pagoda-body-1','pagoda-roof-2','pagoda-body-2','pagoda-roof-3','pagoda-body-3','pagoda-roof-4','pagoda-body-4','pagoda-roof-5','pagoda-body-5','pagoda-base','crane','branch','blossom-1','blossom-2','blossom-3','blossom-4','blossom-5','banner'],
    quest: {
      heading: 'The Sacred Mountain',
      author: 'Japan · Edo Period',
      lines: [
        'I am the tallest mountain in {0}.',
        'My peak is covered in white {1}.',
        'In spring, pink {2} trees bloom at my feet.',
      ],
      blanks: [
        { answer: 'Japan',  choices: ['Japan',  'Jelly',    'June',     'Juice']   },
        { answer: 'snow',   choices: ['snow',   'soup',     'socks',    'song']    },
        { answer: 'cherry', choices: ['cherry', 'cheese',   'chocolate','chair']   },
      ],
      voice: {
        // Soft, calm, reverent
        hints: [/samantha/i, /karen/i, /ava/i, /allison/i, /microsoft (aria|jenny)/i, /susan/i],
        rate: 0.80, pitch: 1.00,
      },
    },
  },
  {
    id: 'torii-gate',
    title: 'The Floating Torii',
    subtitle: 'Itsukushima Shrine',
    collection: 'world',
    eraLabel: 'Shinto Tradition',
    eraColor: '#C8102E',
    bgPreview: '#D6E8EE',
    fact: "A great red torii gate has stood in the sea at Itsukushima Shrine for over 850 years. Today's gate was built in 1875. At low tide, you can walk right up to it; at high tide, it looks like it floats on the water.",
    Component: ToriiGateSVG,
    readingLevel: { lexile: 760, gradeBand: '3–4', guidedReading: 'N', wordCount: 30, complexity: 'Moderate' },
    keyVocab: ['shrine', 'sacred', 'torii', 'tide', 'Shinto'],
    standards: ['RI.4.7', 'RI.4.4', 'RI.3.7', 'SL.4.2'],
    regions: ['sky','sun','cloud-1','cloud-2','mountain-l','mountain-r','sea','shore','kasagi','kasagi-tip-l','kasagi-tip-r','nuki','plaque','pillar-l','pillar-r','collar-l-top','collar-l-bot','collar-r-top','collar-r-bot','strut-l','strut-r','boat','boat-sail','banner'],
    quest: {
      heading: 'Gate of the Spirits',
      author: 'Japan · Shinto Shrine',
      lines: [
        'I am a great wooden gate painted {0}.',
        'I stand in the salty {1}.',
        'I welcome visitors to a holy {2}.',
      ],
      blanks: [
        { answer: 'red',    choices: ['red',    'rainbow', 'rusty',  'rocky']  },
        { answer: 'sea',    choices: ['sea',    'snow',    'sand',   'street'] },
        { answer: 'shrine', choices: ['shrine', 'shoe',    'shovel', 'shark']  },
      ],
      voice: {
        // Gentle, ceremonial
        hints: [/samantha/i, /karen/i, /ava/i, /allison/i, /microsoft (aria|jenny|zira)/i],
        rate: 0.78, pitch: 0.98,
      },
    },
  },
  {
    id: 'great-wave',
    title: 'The Great Wave',
    subtitle: 'A Hokusai Masterpiece',
    collection: 'world',
    eraLabel: 'Edo Period Art',
    eraColor: '#1F4E7F',
    bgPreview: '#E8DCBE',
    fact: "Katsushika Hokusai drew “The Great Wave off Kanagawa” around 1831, and skilled carvers cut it into wooden blocks for printing. It is one of the most famous artworks in the world — and Mount Fuji is hiding right in the middle.",
    Component: GreatWaveSVG,
    readingLevel: { lexile: 820, gradeBand: '4–5', guidedReading: 'P', wordCount: 30, complexity: 'Challenging' },
    keyVocab: ['woodblock', 'print', 'crest', 'kana', 'masterpiece'],
    standards: ['RI.4.7', 'RI.4.4', 'L.4.4', 'SL.4.2'],
    regions: ['sky','cloud','fuji','fuji-snow','sea-base','wave-body','wave-inner','foam-1','foam-2','foam-3','foam-4','foam-5','foam-6','foam-7','foam-8','wave-2','foam-r-1','foam-r-2','wave-3','boat-1','rower1-0','rower1-1','rower1-2','rower1-3','boat-2','rower2-0','rower2-1','rower2-2','rower2-3','banner'],
    quest: {
      heading: 'A Print of the Sea',
      author: 'Katsushika Hokusai · c. 1831',
      lines: [
        'I am a famous print made by {0}.',
        'I crash near the country of {1}.',
        'Hidden behind me you can spot Mount {2}.',
      ],
      blanks: [
        { answer: 'Hokusai', choices: ['Hokusai', 'Hammer',  'Hamster', 'Hopscotch'] },
        { answer: 'Japan',   choices: ['Japan',   'Jelly',   'Jacket',  'Jeep']      },
        { answer: 'Fuji',    choices: ['Fuji',    'Fudge',   'Fern',    'Floor']     },
      ],
      voice: {
        // Awe-struck art-curator voice
        hints: [/daniel/i, /samantha/i, /alex/i, /ava/i, /microsoft (mark|aria)/i],
        rate: 0.78, pitch: 0.94,
      },
    },
  },
];

if (window.PAGES_DATA && Array.isArray(window.PAGES_DATA)) {
  JAPAN_PAGES.forEach(p => window.PAGES_DATA.push(p));
}

Object.assign(window, { SamuraiSVG, MountFujiSVG, ToriiGateSVG, GreatWaveSVG });
