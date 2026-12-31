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
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'twinkle 1.6s ease-in-out infinite' } : null}>
      <StarShape cx={90} cy={86} size={22} id="star-tl" fills={fills} onRegion={onRegion} />
      </g>
      <g style={alive ? { animation: 'twinkle 1.6s ease-in-out infinite', animationDelay: '0.4s' } : null}>
      <StarShape cx={510} cy={86} size={22} id="star-tr" fills={fills} onRegion={onRegion} />
      </g>
      <StarShape cx={58} cy={280} size={14} id="star-l" fills={fills} onRegion={onRegion} />
      <StarShape cx={542} cy={280} size={14} id="star-r" fills={fills} onRegion={onRegion} />
      {/* stand: a platform and two posts holding up the yoke */}
      <path d="M 48 514 L 552 514 L 552 560 L 48 560 Z" {...reg(fills, onRegion, 'ground')} />
      <path d="M 96 150 L 126 150 L 130 514 L 92 514 Z" {...reg(fills, onRegion, 'post-l')} />
      <path d="M 474 150 L 504 150 L 508 514 L 470 514 Z" {...reg(fills, onRegion, 'post-r')} />
      {/* the bell rocks on its yoke during the celebration */}
      <g style={alive ? { animation: 'wave-flag 1.8s ease-in-out infinite', transformOrigin: '300px 150px' } : null}>
      <path d="M 292 400 L 308 400 L 310 432 Q 324 440 322 456 Q 316 474 300 474 Q 284 474 278 456 Q 276 440 290 432 Z" {...reg(fills, onRegion, 'clapper')} />
      <path d="M 258 206 Q 254 160 280 158 L 320 158 Q 346 160 342 206 Z" {...reg(fills, onRegion, 'crown')} />
      <path d="M 276 204 Q 272 182 284 180 Q 292 182 290 204 M 310 204 Q 308 182 316 180 Q 328 182 324 204" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 223 236 C 222 300 206 350 160 408 L 440 408 C 394 350 378 300 377 236 Z" {...reg(fills, onRegion, 'body')} />
      <path d="M 252 200 L 348 200 Q 376 204 377 236 Q 300 248 223 236 Q 224 204 252 200 Z" {...reg(fills, onRegion, 'shoulder')} />
      <path d="M 223 236 Q 300 248 377 236 Q 378 260 381 282 Q 300 296 219 282 Q 222 260 223 236 Z" {...reg(fills, onRegion, 'band')} />
      <path d="M 184 374 Q 300 394 416 374 Q 426 392 440 408 Q 300 434 160 408 Q 174 392 184 374 Z" {...reg(fills, onRegion, 'rim')} />
      <path d="M 160 408 Q 300 434 440 408 L 446 424 Q 300 452 154 424 Z" {...reg(fills, onRegion, 'foot')} />
        {/* words that are cast on the real bell (it was made in 1753) */}
      <text x="300" y="269" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="15" fontWeight="800" textLength="138" lengthAdjust="spacingAndGlyphs" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>PROCLAIM LIBERTY</text>
      <text x="268" y="318" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13" fontWeight="800" textLength="88" lengthAdjust="spacingAndGlyphs" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>PASS AND STOW</text>
      <text x="268" y="336" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13" fontWeight="800" textLength="52" lengthAdjust="spacingAndGlyphs" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>PHILADA</text>
      <text x="268" y="354" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13" fontWeight="800" textLength="56" lengthAdjust="spacingAndGlyphs" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>MDCCLIII</text>
        {/* the crack: wide at the bottom, then a hairline up to the words */}
      <path d="M 336 438 L 340 414 L 334 392 L 340 366 L 332 342 L 336 314 L 341 314 L 338 341 L 347 366 L 341 392 L 347 414 L 343 437 Z" fill={STROKE} strokeWidth="1.5" style={{ pointerEvents: 'none' }} />
      <path d="M 338 314 L 346 298 L 341 286" fill="none" strokeWidth="2.4" style={{ pointerEvents: 'none' }} />
      </g>
      {/* yoke: the heavy wooden beam, with iron straps */}
      <path d="M 84 170 L 84 140 Q 160 136 206 108 Q 300 84 394 108 Q 440 136 516 140 L 516 170 Q 300 182 84 170 Z" {...reg(fills, onRegion, 'yoke')} />
      <path d="M 104 154 Q 180 152 224 126 M 496 154 Q 420 152 376 126 M 268 118 Q 300 112 332 118 M 270 150 Q 300 146 330 150" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      <path d="M 236 98 L 254 95 L 254 178 L 236 177 Z" {...reg(fills, onRegion, 'strap-l')} />
      <path d="M 346 95 L 364 98 L 364 177 L 346 178 Z" {...reg(fills, onRegion, 'strap-r')} />
      <path d="M 245 112 h 0.1 M 245 162 h 0.1 M 355 112 h 0.1 M 355 162 h 0.1" fill="none" strokeWidth="7" style={{ pointerEvents: 'none' }} />
      {/* banner with the date */}
      <path d="M 90 484 L 510 484 L 494 530 L 106 530 Z" {...reg(fills, onRegion, 'banner')} />
      <text x="300" y="518" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="30" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>JULY 4 · 1776</text>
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
      <rect x="20" y="20" width="560" height="560" rx="28" {...reg(fills, onRegion, 'sky')} />
      <g style={alive ? { animation: 'spin-slow 22s linear infinite', transformOrigin: '486px 66px' } : null}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 12;
          return <line key={i} x1={486 + Math.cos(a) * 33} y1={66 + Math.sin(a) * 33} x2={486 + Math.cos(a) * 42} y2={66 + Math.sin(a) * 42} strokeWidth="3" />;
        })}
      </g>
      <circle cx="486" cy="66" r="26" {...reg(fills, onRegion, 'sun')} />
      <path d="M 54 92 Q 54 70 76 70 Q 82 52 102 52 Q 122 52 126 70 Q 148 70 148 92 Z" {...reg(fills, onRegion, 'cloud-l')} />
      <path d="M 366 76 Q 366 60 382 60 Q 387 46 401 46 Q 415 46 418 60 Q 434 60 434 76 Z" {...reg(fills, onRegion, 'cloud-r')} />
      {/* the Lincoln Memorial behind him */}
      <path d="M 74 112 L 526 112 L 526 146 L 74 146 Z" {...reg(fills, onRegion, 'memorial-top')} />
      <path d="M 52 146 L 548 146 L 548 174 L 52 174 Z" {...reg(fills, onRegion, 'memorial-ledge')} />
      <path d="M 64 174 L 536 174 L 536 410 L 64 410 Z" {...reg(fills, onRegion, 'memorial-wall')} />
      <path d="M 73 186 L 103 186 L 106 410 L 70 410 Z M 68 174 L 108 174 L 108 186 L 68 186 Z" {...reg(fills, onRegion, 'column-1')} />
      <path d="M 83 192 L 82 404 M 93 192 L 94 404" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <path d="M 145 186 L 175 186 L 178 410 L 142 410 Z M 140 174 L 180 174 L 180 186 L 140 186 Z" {...reg(fills, onRegion, 'column-2')} />
      <path d="M 155 192 L 154 404 M 165 192 L 166 404" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <path d="M 217 186 L 247 186 L 250 410 L 214 410 Z M 212 174 L 252 174 L 252 186 L 212 186 Z" {...reg(fills, onRegion, 'column-3')} />
      <path d="M 353 186 L 383 186 L 386 410 L 350 410 Z M 348 174 L 388 174 L 388 186 L 348 186 Z" {...reg(fills, onRegion, 'column-4')} />
      <path d="M 425 186 L 455 186 L 458 410 L 422 410 Z M 420 174 L 460 174 L 460 186 L 420 186 Z" {...reg(fills, onRegion, 'column-5')} />
      <path d="M 435 192 L 434 404 M 445 192 L 446 404" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <path d="M 497 186 L 527 186 L 530 410 L 494 410 Z M 492 174 L 532 174 L 532 186 L 492 186 Z" {...reg(fills, onRegion, 'column-6')} />
      <path d="M 507 192 L 506 404 M 517 192 L 518 404" fill="none" strokeWidth="1.4" style={{ pointerEvents: 'none' }} />
      <path d="M 20 410 L 580 410 L 580 540 L 20 540 Z" {...reg(fills, onRegion, 'steps')} />
      <path d="M 20 430 L 580 430 M 20 450 L 580 450" fill="none" strokeWidth="1.6" style={{ pointerEvents: 'none' }} />
      {/* Dr. King, one hand raised */}
      <path d="M 278 270 L 322 270 L 326 312 L 274 312 Z" {...reg(fills, onRegion, 'neck')} />
      <path d="M 194 404 Q 196 340 226 322 L 276 302 L 300 330 L 324 302 L 374 322 Q 408 336 412 404 Z" {...reg(fills, onRegion, 'suit')} />
      <path d="M 276 302 L 300 332 L 324 302 L 334 330 L 306 404 L 294 404 L 266 330 Z" {...reg(fills, onRegion, 'shirt')} />
      <path d="M 292 326 L 308 326 L 306 340 L 313 390 L 300 404 L 287 390 L 294 340 Z" {...reg(fills, onRegion, 'tie')} />
      <path d="M 274 302 L 250 318 L 246 348 L 262 352 L 254 362 L 292 404 L 268 332 Z" {...reg(fills, onRegion, 'lapel-l')} />
      <path d="M 326 302 L 350 318 L 354 348 L 338 352 L 346 362 L 308 404 L 332 332 Z" {...reg(fills, onRegion, 'lapel-r')} />
      <path d="M 230 320 Q 196 334 168 326 L 160 262 L 114 264 Q 106 330 116 358 Q 128 384 160 386 L 208 384 Q 226 352 230 320 Z" {...reg(fills, onRegion, 'sleeve')} />
      <path d="M 166 328 Q 158 336 148 338" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 380 350 Q 388 372 386 392" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 121 246 Q 114 224 115 196 Q 120 187 126 196 L 127 184 Q 132 175 138 184 L 139 183 Q 144 175 149 185 L 150 194 Q 155 187 159 195 L 160 216 L 170 205 Q 179 203 177 213 L 160 238 L 155 248 Z" {...reg(fills, onRegion, 'hand')} />
      <path d="M 126 196 L 127 214 M 138 184 L 138 212 M 149.5 194 L 149 214" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 116 246 L 159 245 L 161 262 L 113 264 Z" {...reg(fills, onRegion, 'cuff')} />
      <path d="M 252 204 Q 238 196 239 214 Q 241 234 254 234 Z" {...reg(fills, onRegion, 'ear-l')} />
      <path d="M 348 204 Q 362 196 361 214 Q 359 234 346 234 Z" {...reg(fills, onRegion, 'ear-r')} />
      <path d="M 252 190 Q 249 240 262 262 Q 278 286 300 287 Q 322 286 338 262 Q 351 240 348 190 Q 344 158 300 156 Q 256 158 252 190 Z" {...reg(fills, onRegion, 'face')} />
      <path d="M 250 208 Q 236 136 300 134 Q 364 136 350 208 Q 347 188 336 174 Q 300 164 264 174 Q 253 188 250 208 Z" {...reg(fills, onRegion, 'hair')} />
      <circle cx="279" cy="211" r="4" fill={STROKE} stroke="none" />
      <circle cx="321" cy="211" r="4" fill={STROKE} stroke="none" />
      <path d="M 266 197 Q 278 189 290 197 M 310 197 Q 322 189 334 197" fill="none" strokeWidth="3.6" style={{ pointerEvents: 'none' }} />
      <path d="M 270 207 Q 279 201 288 208 M 312 208 Q 321 201 330 207" fill="none" strokeWidth="2" style={{ pointerEvents: 'none' }} />
      <path d="M 296 214 Q 294 228 289 234 Q 290 241 300 241 Q 310 241 311 234 Q 306 228 304 214" fill="none" strokeWidth="2.2" style={{ pointerEvents: 'none' }} />
      <path d="M 278 252 Q 290 244 300 247 Q 310 244 322 252 Q 310 251 300 252 Q 290 251 278 252 Z" fill={STROKE} strokeWidth="1.5" style={{ pointerEvents: 'none' }} />
      <path d="M 280 259 Q 300 256 320 259 Q 312 272 300 272 Q 288 272 280 259 Z" fill="none" strokeWidth="2.2" style={{ pointerEvents: 'none' }} />
      {/* lectern and microphones */}
      <path d="M 204 402 L 396 402 L 404 520 L 196 520 Z" {...reg(fills, onRegion, 'podium')} />
      <path d="M 186 388 L 414 388 L 414 404 L 186 404 Z" {...reg(fills, onRegion, 'podium-top')} />
      <path d="M 246 388 Q 244 372 252 364 M 354 388 Q 356 372 348 364" fill="none" strokeWidth="3" style={{ pointerEvents: 'none' }} />
      <path d="M 244 364 Q 240 340 252 338 Q 264 340 261 364 Z M 339 364 Q 336 340 348 338 Q 360 340 356 364 Z" {...reg(fills, onRegion, 'microphones')} />
      <rect x="240" y="418" width="120" height="42" rx="4" {...reg(fills, onRegion, 'podium-seal')} />
      <text x="300" y="447" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>1963</text>
      {/* the crowd, seen from behind, with signs for the march’s two goals */}
      <path d="M 88 470 L 88 540 M 500 470 L 500 540" fill="none" strokeWidth="6" style={{ pointerEvents: 'none' }} />
      <path d="M 40 424 L 136 424 L 136 474 L 40 474 Z" {...reg(fills, onRegion, 'sign-jobs')} />
      <text x="88" y="457" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="25" fontWeight="800" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>JOBS</text>
      <path d="M 434 424 L 566 424 L 566 474 L 434 474 Z" {...reg(fills, onRegion, 'sign-freedom')} />
      <text x="500" y="457" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="23" fontWeight="800" textLength="112" lengthAdjust="spacingAndGlyphs" fill={STROKE} stroke="none" style={{ pointerEvents: 'none' }}>FREEDOM</text>
      <path d="M 20 510 Q 40 482 62 502 Q 88 478 112 502 Q 140 480 164 504 Q 190 484 214 504 Q 240 482 264 502 Q 290 482 314 502 Q 340 482 364 502 Q 390 484 414 504 Q 440 480 464 502 Q 490 480 516 502 Q 544 480 580 508 L 580 580 L 20 580 Z" {...reg(fills, onRegion, 'crowd')} />
      <path d="M 22 580 Q 22 552 52 548 L 80 548 Q 110 552 110 580 Z" {...reg(fills, onRegion, 'coat-1')} />
      <path d="M 66 506 Q 89 507 88 530 Q 84 554 66 554 Q 48 554 44 530 Q 43 507 66 506 Z" {...reg(fills, onRegion, 'head-1')} />
      <path d="M 116 580 Q 116 552 146 548 L 174 548 Q 204 552 204 580 Z" {...reg(fills, onRegion, 'coat-2')} />
      <path d="M 160 506 Q 183 507 182 530 Q 178 554 160 554 Q 142 554 138 530 Q 137 507 160 506 Z" {...reg(fills, onRegion, 'head-2')} />
      <path d="M 124 528 Q 136 520 140 520 Q 142 496 160 496 Q 178 496 180 520 Q 184 520 196 528 Q 160 540 124 528 Z" {...reg(fills, onRegion, 'hat-2')} />
      <path d="M 210 580 Q 210 552 240 548 L 268 548 Q 298 552 298 580 Z" {...reg(fills, onRegion, 'coat-3')} />
      <path d="M 254 506 Q 277 507 276 530 Q 272 554 254 554 Q 236 554 232 530 Q 231 507 254 506 Z" {...reg(fills, onRegion, 'head-3')} />
      <path d="M 304 580 Q 304 552 334 548 L 362 548 Q 392 552 392 580 Z" {...reg(fills, onRegion, 'coat-4')} />
      <path d="M 348 506 Q 371 507 370 530 Q 366 554 348 554 Q 330 554 326 530 Q 325 507 348 506 Z" {...reg(fills, onRegion, 'head-4')} />
      <path d="M 398 580 Q 398 552 428 548 L 456 548 Q 486 552 486 580 Z" {...reg(fills, onRegion, 'coat-5')} />
      <path d="M 442 506 Q 465 507 464 530 Q 460 554 442 554 Q 424 554 420 530 Q 419 507 442 506 Z" {...reg(fills, onRegion, 'head-5')} />
      <path d="M 406 528 Q 418 520 422 520 Q 424 496 442 496 Q 460 496 462 520 Q 466 520 478 528 Q 442 540 406 528 Z" {...reg(fills, onRegion, 'hat-5')} />
      <path d="M 490 580 Q 490 552 520 548 L 548 548 Q 578 552 578 580 Z" {...reg(fills, onRegion, 'coat-6')} />
      <path d="M 534 506 Q 557 507 556 530 Q 552 554 534 554 Q 516 554 512 530 Q 511 507 534 506 Z" {...reg(fills, onRegion, 'head-6')} />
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

// Colors for the finished Dr. King picture on the home page (desktop and mobile).
const MLK_HOME_FILLS = {
  'sun': '#FFC857', 'sky': '#CFEAF8', 'face': '#8D5524', 'neck': '#8D5524', 'hand': '#8D5524', 'hair': '#241510', 'suit': '#2B2B33', 'sleeve': '#2B2B33', 'tie': '#1B1B1B', 'podium': '#7B4B25', 'steps': '#E4DCCB', 'crowd': '#3A0CA3', 'microphones': '#9AA5B1', 'cuff': '#FFFDF5', 'shirt': '#FFFDF5', 'ear-l': '#8D5524', 'ear-r': '#8D5524', 'lapel-l': '#3A3A46', 'lapel-r': '#3A3A46', 'podium-top': '#9C6636', 'podium-seal': '#F4A6BC', 'memorial-top': '#F3ECDD', 'memorial-ledge': '#E9DFCB', 'memorial-wall': '#CDBFA6', 'sign-jobs': '#FFF3C4', 'sign-freedom': '#FFF3C4', 'hat-2': '#F7E1A0', 'hat-5': '#F28482', 'column-1': '#FBF6EA', 'column-2': '#FBF6EA', 'column-3': '#FBF6EA', 'column-4': '#FBF6EA', 'column-5': '#FBF6EA', 'column-6': '#FBF6EA', 'head-1': '#3A1F0F', 'coat-1': '#E63946', 'head-2': '#1B1B1B', 'coat-2': '#48BFE3', 'head-3': '#241510', 'coat-3': '#FFC857', 'head-4': '#8B5E3C', 'coat-4': '#90BE6D', 'head-5': '#1B1B1B', 'coat-5': '#F4A6C0', 'head-6': '#3A1F0F', 'coat-6': '#F77F00',
};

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
    regions: ['sky','star-tl','star-tr','star-l','star-r','ground','post-l','post-r','clapper','crown','body','shoulder','band','rim','foot','yoke','strap-l','strap-r','banner'],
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
    regions: ['sky','sun','cloud-l','cloud-r','memorial-top','memorial-ledge','memorial-wall','column-1','column-2','column-3','column-4','column-5','column-6','steps','neck','suit','shirt','tie','lapel-l','lapel-r','sleeve','hand','cuff','ear-l','ear-r','face','hair','podium','podium-top','microphones','podium-seal','sign-jobs','sign-freedom','crowd','coat-1','head-1','coat-2','head-2','hat-2','coat-3','head-3','coat-4','head-4','coat-5','head-5','hat-5','coat-6','head-6'],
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
