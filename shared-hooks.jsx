// =================================================================
// shared-hooks.jsx — state + behavior shared by the desktop and mobile
// apps. Each screen keeps its own layout; the logic lives here so a fix
// lands in both versions at once.
// =================================================================

const PROGRESS_KEY = 'hcb-progress-v1';
const ERASER_HEX = '#FFFFFF';
const SAVE_DELAY_MS = 600;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Progress store ───────────────────────────────────────────
// progressMap: id -> { fills, strokes, completed, celebrated, midShown,
//                      questSolved, quest, opens, lastOpenedAt, timeMs,
//                      dice: regions filled by Random and not colored over yet,
//                      brushed: regions mostly covered by brush strokes }
// quest: { correct, wrong, solved, first: { blank number: 'right' | 'hint' | 'wrong' } }
//   first = the first answer ever given for that blank ('hint' = right, after a hint).
//   Later guesses and replays don't change it.

// How many regions the child colored: filled by hand (white counts) or mostly
// brushed over. Random's fills don't count until they are colored over.
function countColored(page, progress) {
  const fills = progress?.fills || {};
  const dice = progress?.dice || [];
  const brushed = progress?.brushed || [];
  return page.regions.filter(r => brushed.includes(r) || (fills[r] && fills[r] !== ERASER_HEX && !dice.includes(r))).length;
}

function hasStarted(progress) {
  return !!progress && (!!progress.completed || Object.keys(progress.fills || {}).length > 0 || (progress.strokes || []).length > 0);
}

// Saved progress -> map. Damaged data (not a map, or a page that isn't an
// object) is dropped instead of crashing every screen that reads it.
function parseProgress(raw) {
  let data;
  try { data = JSON.parse(raw); } catch (e) { return {}; }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return Object.fromEntries(Object.entries(data).filter(([, p]) => p && typeof p === 'object'));
}

function useProgressStore() {
  const [progressMap, setProgressMap] = React.useState(() => {
    try { return parseProgress(localStorage.getItem(PROGRESS_KEY)); }
    catch (e) { return {}; } // storage turned off
  });
  const [saveFailed, setSaveFailed] = React.useState(false);

  // Saving re-serializes every page (brush strokes included), so it waits
  // until edits pause for SAVE_DELAY_MS instead of running on every stroke.
  // Leaving or hiding the page saves right away.
  const latest = React.useRef(progressMap);
  const timer = React.useRef(null);
  // Pages changed in this tab since the last save, so a save from another
  // tab (desktop + mobile open at once) can be merged instead of overwriting.
  // The merge is per page: if both tabs edit the same page at the same time,
  // the last one to save wins for that page. '*' means "everything" (Reset all).
  const dirty = React.useRef(new Set());

  const flush = React.useCallback(() => {
    clearTimeout(timer.current);
    timer.current = null;
    const json = JSON.stringify(latest.current);
    try {
      // Skip identical writes: they would echo back to the other tab forever.
      if (localStorage.getItem(PROGRESS_KEY) !== json) localStorage.setItem(PROGRESS_KEY, json);
      dirty.current.clear();
      setSaveFailed(false);
    } catch (e) { setSaveFailed(true); }
  }, []);

  React.useEffect(() => {
    latest.current = progressMap;
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, SAVE_DELAY_MS);
  }, [progressMap]);

  React.useEffect(() => {
    const onHide = () => { if (document.hidden) flush(); };
    // Another tab saved: take its pages, but keep the ones changed here
    // that haven't been saved yet.
    const onStorage = (e) => {
      if (e.key !== PROGRESS_KEY && e.key !== null) return; // null = storage cleared
      const theirs = parseProgress(e.newValue);
      setProgressMap(ours => {
        if (dirty.current.has('*')) return ours;
        const next = { ...theirs };
        dirty.current.forEach(id => { if (id in ours) next[id] = ours[id]; else delete next[id]; });
        return next;
      });
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('storage', onStorage);
      flush();
    };
  }, []);

  // Every change goes through edit() so the page is marked as changed here.
  const edit = (id, fn) => { dirty.current.add(id); setProgressMap(fn); };
  const patch = (id, fields) => edit(id, m => ({ ...m, [id]: { ...(m[id] || {}), ...fields } }));

  const actions = {
    markOpened(id) {
      edit(id, m => {
        const cur = m[id] || {};
        return { ...m, [id]: { ...cur, opens: (cur.opens || 0) + 1, lastOpenedAt: Date.now() } };
      });
    },
    // Replace a page's progress wholesale (the coloring screen builds the full object).
    update(id, prog) { edit(id, m => ({ ...m, [id]: prog })); },
    patch,
    markComplete(id) { patch(id, { completed: true, celebrated: true }); },
    addTime(id, ms) {
      edit(id, m => {
        const cur = m[id] || {};
        return { ...m, [id]: { ...cur, timeMs: (cur.timeMs || 0) + ms } };
      });
    },
    // Called by the Word Quest on every blank answered (correct or wrong) and on solve.
    recordQuestEvent(id, type, { blank, hinted } = {}) {
      edit(id, m => {
        const cur = m[id] || {};
        const q = cur.quest || { correct: 0, wrong: 0, solved: false };
        const next = { ...q };
        if (blank !== undefined && !q.solved && !(q.first && q.first[blank])) {
          next.first = { ...q.first, [blank]: type === 'wrong' ? 'wrong' : hinted ? 'hint' : 'right' };
        }
        if (type === 'correct') next.correct = q.correct + 1;
        else if (type === 'wrong') next.wrong = q.wrong + 1;
        else if (type === 'solved') next.solved = true;
        const extra = type === 'solved' ? { questSolved: true } : {};
        return { ...m, [id]: { ...cur, ...extra, quest: next, lastOpenedAt: Date.now() } };
      });
    },
    resetPage(id) {
      edit(id, m => {
        const n = { ...m };
        delete n[id];
        return n;
      });
    },
    resetAll() {
      edit('*', () => ({}));
      try { localStorage.removeItem(PROGRESS_KEY); } catch (e) {}
    },
  };

  return [progressMap, actions, saveFailed];
}

// Push the sound + voice Tweaks into the audio module.
function useAudioTweaks(tweaks) {
  React.useEffect(() => {
    if (window.setMuted) window.setMuted(!tweaks.sound_on);
  }, [tweaks.sound_on]);
  React.useEffect(() => {
    window.__voiceOverrides = {
      name: tweaks.voice_override || 'auto',
      rateMul: (tweaks.voice_rate || 100) / 100,
      pitchMul: (tweaks.voice_pitch || 100) / 100,
    };
  }, [tweaks.voice_override, tweaks.voice_rate, tweaks.voice_pitch]);
}

function applyTheme(themeKey) {
  const t = THEMES[themeKey] || THEMES['warm-classroom'];
  Object.entries(t.vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
}

// Track time-on-task while a page is open in the coloring screen. Committed
// every 30s and when leaving, not on every tick: each commit re-saves the
// whole progress map (brush strokes included) to localStorage.
// Time while the tab is hidden (another tab, laptop closed) is not counted,
// and hiding the tab commits right away, so closing it rarely loses time.
function useTimeOnTask(active, pageId, addTime) {
  React.useEffect(() => {
    if (!active || !pageId) return;
    let last = document.hidden ? null : Date.now();
    const commit = () => {
      if (last === null) return;
      const now = Date.now();
      const delta = now - last;
      last = now;
      if (delta > 0) addTime(pageId, delta);
    };
    const onVisibility = () => {
      if (document.hidden) { commit(); last = null; }
      else last = Date.now();
    };
    document.addEventListener('visibilitychange', onVisibility);
    const handle = setInterval(commit, 30000);
    return () => {
      clearInterval(handle);
      document.removeEventListener('visibilitychange', onVisibility);
      commit();
    };
  }, [active, pageId]);
}

// ── Grown-ups PIN ────────────────────────────────────────────
// Optional 4 digits, set in the dashboard and kept only on this device. It
// keeps children out; it is not real security (browser tools can read it).
const PIN_KEY = 'hcb-parent-pin';
function getParentPin() {
  try { const p = localStorage.getItem(PIN_KEY); return /^\d{4}$/.test(p) ? p : null; } catch (e) { return null; }
}
function setParentPin(pin) { // null removes it; false = this browser can't save
  try { if (pin) localStorage.setItem(PIN_KEY, pin); else localStorage.removeItem(PIN_KEY); return true; } catch (e) { return false; }
}

// ── Brush coverage ───────────────────────────────────────────
// Points spread over the 600×600 picture, each tagged with the region that
// shows there (the last one drawn wins, so a cloud hides the sky behind it).
function sampleRegions(svg) {
  const rootM = svg.getScreenCTM();
  if (!rootM) return [];
  const pt = svg.createSVGPoint();
  const shapes = [...svg.querySelectorAll('[data-region]')].filter(el => el.isPointInFill && el.getScreenCTM()).map(el => {
    const b = el.getBBox();
    const toSvg = rootM.inverse().multiply(el.getScreenCTM());
    const corners = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => {
      pt.x = x; pt.y = y;
      const q = pt.matrixTransform(toSvg);
      return [q.x, q.y];
    });
    const xs = corners.map(c => c[0]), ys = corners.map(c => c[1]);
    return { el, id: el.getAttribute('data-region'), toLocal: toSvg.inverse(),
      x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  });
  const samples = [];
  const add = (x, y) => {
    for (let i = shapes.length - 1; i >= 0; i--) {
      const s = shapes[i];
      if (x < s.x0 || x > s.x1 || y < s.y0 || y > s.y1) continue;
      pt.x = x; pt.y = y;
      if (s.el.isPointInFill(pt.matrixTransform(s.toLocal))) { samples.push({ id: s.id, x, y }); return; }
    }
  };
  for (let y = 5; y < 600; y += 10) for (let x = 5; x < 600; x += 10) add(x, y);
  // Extra points inside each shape, so small ones (stars, buttons) get some too
  shapes.forEach(s => {
    for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) add(s.x0 + (s.x1 - s.x0) * i / 6, s.y0 + (s.y1 - s.y0) * j / 6);
  });
  return samples;
}

// Draws the strokes in order on an off-screen canvas, so erasing takes paint
// away again. Returns its RGBA pixels. With `under`, keeps only the paint that
// lies under that stroke.
const COVER_N = 300; // half the picture's units: plenty for "mostly covered"
function strokePixels(strokes, under) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = COVER_N;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.scale(COVER_N / 600, COVER_N / 600);
  ctx.lineCap = ctx.lineJoin = 'round';
  const draw = (s, how) => {
    ctx.globalCompositeOperation = how;
    ctx.lineWidth = s.width;
    ctx.stroke(new Path2D(s.d));
  };
  strokes.forEach(s => draw(s, s.mode === 'erase' ? 'destination-out' : 'source-over'));
  if (under) draw(under, 'destination-in');
  return ctx.getImageData(0, 0, COVER_N, COVER_N).data;
}

function touchesPaint(strokes, eraseStroke) {
  if (!strokes.some(s => s.mode !== 'erase')) return false;
  const px = strokePixels(strokes, eraseStroke);
  for (let i = 3; i < px.length; i += 4) if (px[i] > 127) return true;
  return false;
}

// Regions at least half covered by brush paint.
function brushedRegions(samples, strokes) {
  if (!samples.length || !strokes.some(s => s.mode !== 'erase')) return [];
  const N = COVER_N;
  const px = strokePixels(strokes);
  const tally = {};
  samples.forEach(({ id, x, y }) => {
    const t = tally[id] || (tally[id] = { all: 0, hit: 0 });
    t.all += 1;
    const col = Math.min(N - 1, Math.max(0, Math.floor(x * N / 600)));
    const row = Math.min(N - 1, Math.max(0, Math.floor(y * N / 600)));
    if (px[(row * N + col) * 4 + 3] > 127) t.hit += 1;
  });
  return Object.keys(tally).filter(id => tally[id].hit / tally[id].all >= 0.5);
}

// Spoken by screen readers when the text changes; not shown.
function ScreenReaderStatus({ children }) {
  return (
    <div role="status" aria-live="polite" style={{
      position: 'absolute', width: 1, height: 1, margin: -1, padding: 0, border: 0,
      overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap',
    }}>{children}</div>
  );
}

// ── Links to one assigned page ───────────────────────────────
// A link like …/history-coloring-books/?page=liberty-bell opens that picture.
// index.html reads it and sends phones and bigger screens to their own version,
// with the same ?page= on the end. The link holds only the page id, nothing about a child.
const assignedLink = (id) => new URL('./?page=' + encodeURIComponent(id), location.href).href;

function useAssignedPage(markOpened) {
  const [start] = React.useState(() => {
    const id = new URLSearchParams(location.search).get('page');
    if (!id) return { id: null, bad: false };
    const found = PAGES_DATA.some(p => p.id === id);
    return { id: found ? id : null, bad: !found };
  });
  const [badLink, setBadLink] = React.useState(start.bad);
  React.useEffect(() => { if (start.id) markOpened(start.id); }, []);
  // Once the child moves on, a reload should not jump back to the assigned page.
  const clearLink = () => {
    setBadLink(false);
    if (location.search) try { history.replaceState(null, '', location.pathname); } catch (e) {}
  };
  return { assignedId: start.id, badLink, clearLink };
}

function BadLinkNotice() {
  return (
    <div role="status" style={{
      position: 'absolute', bottom: 16, left: 0, right: 0, margin: '0 auto', width: 'fit-content', zIndex: 190, pointerEvents: 'none',
      maxWidth: 'min(92%, 520px)', padding: '10px 16px',
      background: 'var(--ink)', color: 'var(--paper)',
      border: '2.5px solid var(--paper)', borderRadius: 12,
      fontSize: 15, fontWeight: 700, lineHeight: 1.4, textAlign: 'center',
    }}>That link doesn't match a picture. Pick any one you like!</div>
  );
}

// ── Coloring ─────────────────────────────────────────────────
function useColoring({ page, progress, onProgress, onComplete, defaultBrushWidth = 12, clearPrompt }) {
  const [color, setColor] = React.useState(CRAYONS[0].hex);
  const [crayonName, setCrayonName] = React.useState(CRAYONS[0].name);
  const [history, setHistory] = React.useState([]); // the picture before each change, newest last
  const [hint, setHint] = React.useState(null); // null | 'halfway' | 'dice'
  const [floatBurst, setFloatBurst] = React.useState(null); // {key,color}
  const [mode, setMode] = React.useState('fill'); // 'fill' | 'brush'
  const [brushMode, setBrushMode] = React.useState('paint'); // 'paint' | 'erase'
  const [brushWidth, setBrushWidth] = React.useState(defaultBrushWidth);
  const fills = progress?.fills || {};
  const strokes = progress?.strokes || [];
  const total = page.regions.length;
  const colored = countColored(page, progress);
  const pct = total ? Math.round((colored / total) * 100) : 0;

  // Tip the user when they pass halfway
  React.useEffect(() => {
    if (pct >= 50 && pct < 100 && !progress?.midShown) {
      setHint('halfway');
      onProgress(page.id, { ...progress, midShown: true, fills });
    }
  }, [pct]);

  // Auto-prompt for celebration when 100%
  React.useEffect(() => {
    if (colored >= total && total > 0 && !progress?.celebrated) {
      // small delay to let last fill render
      const t = setTimeout(() => onComplete(page.id), 480);
      return () => clearTimeout(t);
    }
  }, [colored, total]);

  // Brush paint is blended onto the page, so white paint wouldn't show. The
  // white crayon rubs brush paint back to white instead, like the eraser.
  const rubsOut = (hex) => hex === ERASER_HEX || hex === WHITE_HEX;

  const pickCrayon = (c) => {
    if (window.sfx) window.sfx.pop();
    setColor(c.hex); setCrayonName(c.name);
    setBrushMode(rubsOut(c.hex) ? 'erase' : 'paint');
  };
  const pickFirstCrayon = () => { setColor(CRAYONS[0].hex); setCrayonName(CRAYONS[0].name); };

  const selectMode = (m) => {
    setMode(m);
    setBrushMode(rubsOut(color) ? 'erase' : 'paint');
    if (window.sfx) window.sfx.pop();
  };

  const toggleErase = () => {
    if (mode !== 'brush') {
      if (color === ERASER_HEX) pickFirstCrayon();
      else { setColor(ERASER_HEX); setCrayonName('Eraser'); }
      return;
    }
    if (brushMode === 'erase') {
      setBrushMode('paint');
      // Leaving erase with the eraser or white picked: switch to a crayon that
      // paints, so the crayon box matches what the brush does.
      if (rubsOut(color)) pickFirstCrayon();
    } else {
      setBrushMode('erase');
    }
  };

  // Undo puts back the whole picture as it was before the change.
  const remember = () => {
    const before = { fills, strokes, dice: progress?.dice || [], brushed: progress?.brushed || [] };
    setHistory(h => [...h.slice(-59), before]);
  };

  // Leaving the page stops anything being read aloud from it.
  React.useEffect(() => () => { if (window.speech) window.speech.stop(); }, [page.id]);

  // Put on the element holding the picture; brush coverage is measured from it.
  const artRef = React.useRef(null);
  const samplesRef = React.useRef(null); // the picture's shapes don't move, so sample them once
  const measureBrushed = (strokes) => {
    const region = artRef.current && artRef.current.querySelector('[data-region]');
    if (!region) return [];
    if (!samplesRef.current || samplesRef.current.id !== page.id) samplesRef.current = { id: page.id, samples: sampleRegions(region.ownerSVGElement) };
    return brushedRegions(samplesRef.current.samples, strokes);
  };

  const handleRegion = (id) => {
    if (mode !== 'fill') return; // brush mode owns the canvas
    const prev = fills[id] || ERASER_HEX;
    const dice = progress?.dice || [];
    if (prev === color && !dice.includes(id)) return; // no-op
    remember();
    onProgress(page.id, { ...progress, fills: { ...fills, [id]: color }, dice: dice.filter(d => d !== id) });
    // crayon scribble sound + small fill tick
    if (window.sfx) {
      window.sfx.scribble();
      setTimeout(() => window.sfx.fill(), 110);
    }
    // floaty crayon dot
    setFloatBurst({ key: Math.random(), color });
    setTimeout(() => setFloatBurst(null), 800);
  };

  const handleStroke = (stroke) => {
    // Rubbing where there is no brush paint changes nothing: no saved stroke, no Undo step
    if (stroke.mode === 'erase' && !touchesPaint(strokes, stroke)) return;
    remember();
    const next = [...strokes, stroke];
    onProgress(page.id, { ...progress, fills, strokes: next, brushed: measureBrushed(next) });
  };

  const handleUndo = () => {
    if (!history.length) return;
    onProgress(page.id, { ...progress, ...history[history.length - 1] });
    setHistory(h => h.slice(0, -1));
  };

  // Fill every empty region with a random crayon (one undo step). These don't
  // count toward finishing: the child colors over them.
  const handleRandom = () => {
    const palette = CRAYONS.filter(c => c.hex !== WHITE_HEX);
    const next = { ...fills };
    const dice = [...(progress?.dice || [])];
    page.regions.forEach(r => {
      if (!next[r] || next[r] === ERASER_HEX) {
        next[r] = palette[Math.floor(Math.random() * palette.length)].hex;
        if (!dice.includes(r)) dice.push(r);
      }
    });
    if (dice.length === (progress?.dice || []).length) return; // nothing was empty
    remember();
    onProgress(page.id, { ...progress, fills: next, strokes, dice });
    setHint('dice');
  };

  const handleClear = () => {
    if (!confirm(clearPrompt || 'Erase all colors and brush strokes?')) return;
    setHistory([]);
    onProgress(page.id, { ...progress, fills: {}, strokes: [], dice: [], brushed: [], midShown: false, celebrated: false });
  };

  // From halfway on, the child decides when the picture is done.
  const canFinish = pct >= 50 && colored < total && !progress?.celebrated;
  const finish = () => { if (canFinish) onComplete(page.id); };

  const closeHint = () => { if (window.speech) window.speech.stop(); setHint(null); };
  const tip = hint === 'halfway' ? { title: 'halfway there!', text: page.fact }
    : hint === 'dice' ? { title: 'surprise colors!', text: 'Now color over them your way to finish the page.' }
    : null;

  return {
    color, crayonName, mode, brushMode, brushWidth, setBrushWidth,
    fills, strokes, pct, floatBurst, tip, closeHint, artRef,
    canFinish, finish,
    status: tip ? `${tip.title} ${tip.text}` : canFinish ? 'You can press I’m done whenever you like.' : '',
    erasing: mode === 'brush' ? brushMode === 'erase' : color === ERASER_HEX,
    canUndo: history.length > 0,
    canClear: Object.keys(fills).length > 0 || strokes.length > 0,
    // The eraser and white never paint: in brush mode they rub out (see pickCrayon).
    brushColor: rubsOut(color) ? CRAYONS[0].hex : color,
    pickCrayon, selectMode, toggleErase,
    handleRegion, handleStroke, handleUndo, handleRandom, handleClear,
  };
}

// ── Dialog focus ─────────────────────────────────────────────
// For overlays (celebration, Word Quest): moves keyboard focus into the
// dialog, keeps Tab inside it, closes on Escape, and puts focus back where
// it was (e.g. the region just colored) when the dialog closes.
// Spread the returned props on the dialog panel.
function useDialog(onClose) {
  const ref = React.useRef(null);
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  React.useEffect(() => {
    const prev = document.activeElement;
    const el = ref.current;
    if (el) el.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeRef.current && closeRef.current(); return; }
      if (e.key !== 'Tab' || !el) return;
      const items = [...el.querySelectorAll('button, input, [tabindex="0"]')].filter(n => !n.disabled && n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !el.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (prev && prev.isConnected && prev.focus) prev.focus({ preventScroll: true });
    };
  }, []);
  return { ref, role: 'dialog', 'aria-modal': true, tabIndex: -1 };
}

// ── Read-aloud helpers ───────────────────────────────────────
function questFullLines(quest) {
  return quest.lines.map(l => l.replace(/\{(\d+)\}/g, (_m, n) => {
    const b = quest.blanks[parseInt(n, 10)];
    return (b && b.answer) || '';
  }));
}

// "Hear the famous words": heading + author, then the full text.
function speakFamousWords(page) {
  if (!window.speech) return;
  const quest = page.quest;
  const voice = quest.voice || {};
  window.speech.speak(`${quest.heading}. ${quest.author}.`, {
    rate: (voice.rate || 0.86) + 0.04,
    pitch: voice.pitch || 1.0,
    voiceHints: voice.hints,
    onEnd: () => window.speech.speakLines(questFullLines(quest), {
      rate: voice.rate || 0.82,
      pitch: voice.pitch || 0.96,
      voiceHints: voice.hints,
    }),
  });
}

// ── Word Quest ───────────────────────────────────────────────
function useWordQuest({ page, tweaks, onSolved, onQuestEvent }) {
  const quest = page.quest;
  const [picks, setPicks] = React.useState({}); // bi -> word
  const [focusIdx, setFocusIdx] = React.useState(0);
  const [wrongIdx, setWrongIdx] = React.useState(null);
  const [solved, setSolved] = React.useState(false);
  const [wrongCount, setWrongCount] = React.useState(0);
  const [showHint, setShowHint] = React.useState(false);
  const [playingLine, setPlayingLine] = React.useState(null);
  const [isReading, setIsReading] = React.useState(false);
  const hinted = React.useRef(new Set()); // blanks a hint was shown for
  const [result, setResult] = React.useState(''); // latest news for screen readers

  // Speakable version of each line — fill blanks with the picked word or
  // "blank" if unfilled, so the rhythm makes sense.
  const speakableLines = React.useMemo(() => quest.lines.map(line => line.replace(/\{(\d+)\}/g, (_, n) => picks[parseInt(n, 10)] || 'blank')), [quest, picks]);

  const playSpeech = () => {
    if (!window.speech) return;
    setIsReading(true);
    const voice = quest.voice || {};
    // small announcement first
    window.speech.speak(quest.heading, {
      rate: voice.rate || 0.9,
      pitch: voice.pitch || 1.0,
      voiceHints: voice.hints,
      onEnd: () => {
        window.speech.speakLines(speakableLines, {
          rate: voice.rate || 0.82,
          pitch: voice.pitch || 0.96,
          voiceHints: voice.hints,
          onLine: (idx) => setPlayingLine(idx),
          onEnd: () => { setPlayingLine(null); setIsReading(false); },
        });
      },
    });
  };

  const stopSpeech = () => {
    if (window.speech) window.speech.stop();
    setPlayingLine(null);
    setIsReading(false);
  };

  // Auto-narrate on first open if tweak enabled
  React.useEffect(() => {
    if (tweaks.auto_narrate) {
      const t = setTimeout(playSpeech, 380);
      return () => { clearTimeout(t); stopSpeech(); };
    }
    return () => stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A solved blank can't be refocused: its answer chip is already crossed
  // out, so every tap there would count as a wrong try.
  const focusBlank = (bi) => { if (!picks[bi]) setFocusIdx(bi); };

  // Answer blank `bi` (defaults to the focused one) with `word`.
  const pickWord = (word, bi = focusIdx) => {
    if (!word || picks[bi]) return;
    setFocusIdx(bi);
    if (word === quest.blanks[bi].answer) {
      if (window.sfx) window.sfx.correct();
      if (onQuestEvent) onQuestEvent(page.id, 'correct', { blank: bi, hinted: hinted.current.has(bi) });
      const next = { ...picks, [bi]: word };
      setPicks(next);
      setShowHint(false);
      // advance to next unfilled blank
      const nextEmpty = quest.blanks.findIndex((_, i) => !next[i]);
      if (nextEmpty === -1) {
        setSolved(true);
        setResult(`${word} is right. You solved the Word Quest!`);
        if (window.sfx) window.sfx.cheer();
        setTimeout(() => onSolved && onSolved(page.id), 1100);
      } else {
        setFocusIdx(nextEmpty);
        setResult(`${word} is right. Now blank ${nextEmpty + 1}.`);
      }
    } else {
      if (window.sfx) window.sfx.wrong();
      if (onQuestEvent) onQuestEvent(page.id, 'wrong', { blank: bi });
      setWrongIdx(bi);
      setResult(`${word} is not the word for blank ${bi + 1}. Try again.${wrongCount % 2 ? '\u00A0' : ''}`); // the extra space makes a repeated message read out again
      setWrongCount(n => n + 1);
      setTimeout(() => setWrongIdx(null), 360);
    }
  };

  const currentBlank = quest.blanks[focusIdx];
  const hintLetters = currentBlank.answer.replace(/[^\p{L}]/gu, '').length;
  React.useEffect(() => {
    if (!showHint) return;
    hinted.current.add(focusIdx);
    setResult(`Hint: the word starts with ${currentBlank.answer[0]} and has ${hintLetters} letters.`);
  }, [showHint, focusIdx]);
  return {
    quest, picks, focusIdx, focusBlank, wrongIdx, solved, wrongCount,
    showHint, setShowHint, playingLine, isReading, playSpeech, stopSpeech,
    pickWord, currentBlank,
    usedWords: new Set(Object.values(picks)),
    hintLetters,
    status: result,
  };
}

Object.assign(window, {
  shuffle, useProgressStore, useAudioTweaks, applyTheme, useTimeOnTask,
  getParentPin, setParentPin, assignedLink, useAssignedPage, BadLinkNotice,
  useColoring, countColored, hasStarted, ScreenReaderStatus, useWordQuest, speakFamousWords, questFullLines, useDialog,
});
