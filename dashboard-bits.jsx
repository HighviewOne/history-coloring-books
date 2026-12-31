// =================================================================
// Dashboard helpers — small building blocks used by DashboardScreen.
// Kept in a separate file so the main dashboard.jsx stays readable.
// =================================================================
const { useState: useStateDB, useEffect: useEffectDB, useMemo: useMemoDB } = React;

// -----------------------------------------------------------------
// Parent gate: kids shouldn't wander in. Asks for the PIN if one is set,
// otherwise a typed sum that is hard to guess. Three misses = a short wait.
// -----------------------------------------------------------------
const GATE_TRIES = 3, GATE_WAIT_S = 30;
const gate = { misses: 0, openAt: 0 }; // kept outside the component so closing the box doesn't reset it

function ParentGate({ onUnlock, onCancel }) {
  const newSum = () => ({ a: 12 + Math.floor(Math.random() * 8), b: 6 + Math.floor(Math.random() * 4) }); // 12–19 × 6–9
  const [pin] = useStateDB(getParentPin);
  const [sum, setSum] = useStateDB(newSum);
  const [text, setText] = useStateDB('');
  const [message, setMessage] = useStateDB('');
  const [shake, setShake] = useStateDB(false);
  const [forgot, setForgot] = useStateDB(false);
  const secondsLeft = () => Math.max(0, Math.ceil((gate.openAt - Date.now()) / 1000));
  const [wait, setWait] = useStateDB(secondsLeft);
  const dialog = useDialog(onCancel);
  const input = React.useRef(null);

  useEffectDB(() => {
    if (!wait) { if (input.current) input.current.focus(); return; }
    const t = setInterval(() => setWait(secondsLeft()), 500);
    return () => clearInterval(t);
  }, [wait > 0]);

  const submit = (e) => {
    e.preventDefault();
    if (wait || !text) return;
    if (text === (pin || String(sum.a * sum.b))) { gate.misses = 0; onUnlock(); return; }
    gate.misses += 1;
    setText('');
    setSum(newSum());
    setShake(true); setTimeout(() => setShake(false), 360);
    if (gate.misses >= GATE_TRIES) {
      gate.misses = 0;
      gate.openAt = Date.now() + GATE_WAIT_S * 1000;
      setMessage('');
      setWait(GATE_WAIT_S);
    } else {
      setMessage(pin ? 'That PIN is not right. Try again.' : 'Not quite. Here is a new one.');
    }
  };

  const label = pin ? 'Grown-ups PIN' : `${sum.a} × ${sum.b} = ?`;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 90,
      background: 'rgba(20, 14, 8, 0.78)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }}>
      <div {...dialog} aria-label="Just for grown-ups" style={{
        width: 'min(440px, 100%)', maxHeight: '100%', overflowY: 'auto',
        background: 'var(--paper)',
        border: '3px solid var(--ink)',
        borderRadius: 22,
        boxShadow: '8px 8px 0 var(--accent-2)',
        padding: '28px 28px 22px',
        animation: shake ? 'shake 320ms ease-out' : 'none',
      }} className="paper-grain">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'var(--accent-2)', color: '#fff',
            border: '2.5px solid var(--ink)', boxShadow: '3px 3px 0 var(--ink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22,
          }}>🔒</div>
          <div>
            <div style={{ fontFamily: 'var(--font-hand)', fontSize: 20, color: 'var(--ink-soft)', lineHeight: 1 }}>just for grown-ups</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, lineHeight: 1.1 }}>{pin ? 'Enter your PIN' : 'Quick check'}</div>
          </div>
        </div>
        <p style={{ margin: '8px 0 14px', color: 'var(--ink-soft)', fontSize: 14, lineHeight: 1.5 }}>
          {pin ? 'Type the 4-digit PIN' : 'Solve this'} to open the parent &amp; teacher dashboard. Kids — go pick a coloring page!
        </p>
        <form onSubmit={submit}>
          <label style={{
            display: 'block', padding: '16px 22px', marginBottom: 12, textAlign: 'center',
            background: 'var(--paper-2)', border: '2.5px dashed var(--rule)', borderRadius: 14,
            fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: pin ? 16 : 36, letterSpacing: '0.04em',
          }}>
            {label}
            <input ref={input} value={text} disabled={wait > 0}
              onChange={e => setText(e.target.value.replace(/\D/g, '').slice(0, 4))}
              type={pin ? 'password' : 'text'} inputMode="numeric" autoComplete="off"
              style={{
                display: 'block', width: 150, margin: '10px auto 0', padding: '8px 10px',
                background: 'var(--paper)', color: 'var(--ink)',
                border: '2.5px solid var(--ink)', borderRadius: 12, textAlign: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: pin ? '0.3em' : 0,
              }} />
          </label>
          <div role="alert" style={{ minHeight: 20, marginBottom: 8, textAlign: 'center', fontSize: 14, fontWeight: 700, color: 'var(--accent)' }}>
            {wait > 0 ? 'Too many tries. Wait a moment, then try again.' : message}
          </div>
          <button type="submit" disabled={wait > 0 || !text} style={{
            width: '100%', padding: '12px 0',
            background: 'var(--accent-2)', color: '#fff',
            border: '2.5px solid var(--ink)', borderRadius: 12,
            boxShadow: '4px 4px 0 var(--ink)', opacity: wait > 0 || !text ? 0.55 : 1,
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18,
          }}>{wait > 0 ? `Wait ${wait}s` : 'Open'}</button>
        </form>
        {pin && (forgot ? (
          <p style={{ margin: '14px 0 0', fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.5 }}>
            The PIN is saved only in this browser, so nobody can send it to you. Clearing this site's data in the
            browser settings removes it, and also erases all coloring progress.
          </p>
        ) : (
          <button onClick={() => setForgot(true)} style={{
            display: 'block', margin: '12px auto 0', padding: 6, background: 'transparent', border: 'none',
            color: 'var(--ink-soft)', textDecoration: 'underline', fontSize: 13,
          }}>Forgot the PIN?</button>
        ))}
        <button onClick={onCancel} style={{
          marginTop: 14, width: '100%',
          padding: '10px 14px',
          background: 'transparent', color: 'var(--ink-soft)',
          border: '2px dashed var(--rule)', borderRadius: 12,
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13,
        }}>← Back to coloring</button>
      </div>
    </div>
  );
}

// Set, change or remove the PIN (shown in the dashboard, so already unlocked).
function PinSettings() {
  const [saved, setSaved] = useStateDB(() => !!getParentPin());
  const [text, setText] = useStateDB('');
  const [message, setMessage] = useStateDB('');
  const store = (pin) => {
    if (!setParentPin(pin)) { setMessage('This browser is not saving data, so a PIN can\u2019t be set.'); return; }
    setSaved(!!pin); setText('');
    setMessage(pin ? 'PIN saved. You\u2019ll need it next time.' : 'PIN removed.');
  };
  const button = {
    padding: '8px 14px', background: 'var(--ink)', color: 'var(--paper)',
    border: '2px solid var(--ink)', borderRadius: 999,
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13,
  };
  return (
    <form onSubmit={e => { e.preventDefault(); if (text.length === 4) store(text); }} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <input value={text} onChange={e => setText(e.target.value.replace(/\D/g, '').slice(0, 4))}
        aria-label={saved ? 'New 4-digit PIN' : '4-digit PIN'} placeholder={saved ? 'New PIN' : '4 digits'}
        inputMode="numeric" autoComplete="off" style={{
          width: 96, padding: '8px 12px', background: 'var(--paper)', color: 'var(--ink)',
          border: '2px solid var(--ink)', borderRadius: 10, fontFamily: 'var(--font-body)', fontSize: 14,
        }} />
      <button type="submit" disabled={text.length !== 4} style={{ ...button, opacity: text.length === 4 ? 1 : 0.5 }}>{saved ? 'Change PIN' : 'Set PIN'}</button>
      {saved && <button type="button" onClick={() => store(null)} style={{ ...button, background: 'var(--paper)', color: 'var(--ink)' }}>Remove PIN</button>}
      <span role="status" style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-soft)' }}>{message}</span>
    </form>
  );
}

// -----------------------------------------------------------------
// Numbers shared by the cards, the table and the printed report
// -----------------------------------------------------------------
function formatDuration(ms) {
  const s = Math.round((ms || 0) / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m ${s % 60}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
}

// First answers only: { right, hint, total }
function firstTries(quest) {
  const all = Object.values(quest?.first || {});
  return { right: all.filter(v => v === 'right').length, hint: all.filter(v => v === 'hint').length, total: all.length };
}

function progressStats(pages, progressMap) {
  const out = { n: pages.length, inProgress: 0, completed: 0, questsSolved: 0, right: 0, hint: 0, total: 0, timeMs: 0 };
  pages.forEach(p => {
    const pr = progressMap[p.id];
    if (!pr) return;
    if (pr.completed) out.completed += 1;
    else if (hasStarted(pr)) out.inProgress += 1;
    if (pr.questSolved) out.questsSolved += 1;
    const f = firstTries(pr.quest);
    out.right += f.right; out.hint += f.hint; out.total += f.total;
    out.timeMs += pr.timeMs || 0;
  });
  out.firstTryPct = out.total ? Math.round((out.right / out.total) * 100) : null;
  return out;
}

// -----------------------------------------------------------------
// Printed report: one page, shown only on paper. It sits outside #root so the
// app's fixed-height, scrolling layout can't cut it off.
// -----------------------------------------------------------------
function PrintReport({ pages, progressMap, name }) {
  const stats = progressStats(pages, progressMap);
  const done = pages.filter(p => progressMap[p.id]?.completed);
  const going = pages.filter(p => !progressMap[p.id]?.completed && hasStarted(progressMap[p.id]));
  const line = (p) => {
    const q = progressMap[p.id]?.quest;
    const f = firstTries(q);
    return f.total ? `${f.right}/${f.total}${progressMap[p.id].questSolved ? ' ★' : ''}` : progressMap[p.id]?.questSolved ? '★' : '–';
  };
  const list = (items) => (
    <ul>{items.map(p => <li key={p.id}><span>{p.title}</span><b>{line(p)}</b></li>)}</ul>
  );
  return ReactDOM.createPortal(
    <div className="print-report">
      <style>{`
        .print-report { display: none; }
        @media print {
          @page { margin: 14mm; }
          html, body { height: auto !important; background: #fff !important; }
          #root { display: none !important; }
          .print-report { display: block; color: #000; font: 10pt/1.35 Nunito, Arial, sans-serif; }
          .print-report h1 { font: 800 18pt/1.2 Fraunces, Georgia, serif; margin: 0; }
          .print-report h2 { font: 800 12pt/1.2 Fraunces, Georgia, serif; margin: 12pt 0 4pt; border-bottom: 1px solid #000; }
          .print-report p { margin: 3pt 0; }
          .print-report table { width: calc(100% - 2px); margin-left: 1px; border-collapse: collapse; margin-top: 10pt; }
          .print-report td { border: 1px solid #000; padding: 5pt 8pt; width: 25%; vertical-align: top; }
          .print-report td b { display: block; font-size: 15pt; }
          .print-report ul { columns: 3; column-gap: 14pt; list-style: none; margin: 0; padding: 0; font-size: 9pt; }
          .print-report li { display: flex; justify-content: space-between; gap: 6pt; break-inside: avoid; }
          .print-report li b { white-space: nowrap; }
          .print-report small { font-size: 8pt; }
        }
      `}</style>
      <h1>History Coloring Books: progress report</h1>
      <p>Name: {name.trim() || '______________________________'} &nbsp; Date: {new Date().toLocaleDateString()}</p>
      <table><tbody><tr>
        <td><b>{stats.completed} of {stats.n}</b>pages finished ({stats.inProgress} in progress)</td>
        <td><b>{stats.questsSolved}</b>Word Quests solved</td>
        <td><b>{stats.total ? `${stats.right} of ${stats.total}` : '–'}</b>blanks right on the first try, no hint</td>
        <td><b>{formatDuration(stats.timeMs)}</b>on the coloring screen</td>
      </tr></tbody></table>
      <h2>Finished</h2>
      {done.length ? list(done) : <p>None yet.</p>}
      {going.length > 0 && <><h2>In progress</h2>{list(going)}</>}
      <p><small>Numbers beside a page: Word Quest blanks right on the first try without a hint. ★ = Word Quest solved, with
        as many tries as needed. This shows activity in this browser, which may include more than one child. It is not a test score.</small></p>
    </div>, document.body);
}

// -----------------------------------------------------------------
// KPI stat card
// -----------------------------------------------------------------
function KpiCard({ value, label, sub, accent, icon }) {
  return (
    <div style={{
      flex: '1 1 180px',
      minWidth: 0,
      padding: '18px 20px',
      background: 'var(--paper)',
      border: '2.5px solid var(--ink)',
      borderRadius: 18,
      boxShadow: '5px 5px 0 var(--ink)',
      display: 'flex', flexDirection: 'column', gap: 4,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', right: -6, top: -8,
        width: 64, height: 64, borderRadius: 16,
        background: accent || 'var(--accent-3)',
        opacity: 0.18,
        transform: 'rotate(8deg)',
      }} />
      <div style={{ fontSize: 22, lineHeight: 1, marginBottom: 2 }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 36, lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginTop: 1 }}>{sub}</div>}
    </div>
  );
}

// -----------------------------------------------------------------
// Reading-level map — axis 400–1100 Lexile, pages plotted as chips.
// -----------------------------------------------------------------
function ReadingLevelMap({ pages, progressMap }) {
  // Axis span
  const MIN = 400, MAX = 1100;
  const pct = (l) => Math.max(0, Math.min(1, (l - MIN) / (MAX - MIN))) * 100;
  // Cut-offs match the gradeBand in each page's readingLevel, which the rest of the dashboard shows
  const bands = [
    { from: 400, to: 550, label: 'K–1',   tint: 'rgba(144, 190, 109, 0.30)' },
    { from: 550, to: 680, label: '2–3',   tint: 'rgba(72, 191, 227, 0.28)' },
    { from: 680, to: 800, label: '3–4',   tint: 'rgba(255, 200, 87, 0.32)' },
    { from: 800, to: 1000, label: '4–5',  tint: 'rgba(247, 127, 0, 0.28)' },
    { from: 1000, to: 1100, label: '6+',  tint: 'rgba(200, 16, 46, 0.26)' },
  ];
  const lex = (p) => p.readingLevel?.lexile || 600;
  const bandOf = (l) => bands.find(b => l < b.to) || bands[bands.length - 1];
  // One dot per reading level; many pages share one
  const levels = [...new Set(pages.map(lex))].sort((a, b) => a - b).map(lexile => {
    const list = pages.filter(p => lex(p) === lexile);
    return { lexile, list, allDone: list.every(p => progressMap?.[p.id]?.completed) };
  });

  return (
    <div style={{
      background: 'var(--paper)',
      border: '2.5px solid var(--ink)',
      borderRadius: 20,
      boxShadow: '5px 5px 0 var(--ink)',
      padding: '22px 26px 18px',
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-hand)', fontSize: 20, color: 'var(--ink-soft)', lineHeight: 1 }}>where each page fits</div>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900 }}>Reading Level Map</h3>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>
          A rough guide: our own estimates, not official Lexile scores.
        </div>
      </div>

      {/* Axis numbers at their real positions, then one dot per reading level, then the grade bands */}
      <div style={{ position: 'relative', height: 132, marginTop: 8 }}>
        {[400, 550, 680, 800, 1000].map((l, i) => (
          <span key={l} style={{
            position: 'absolute', top: 0, left: pct(l) + '%',
            transform: i === 0 ? 'none' : 'translateX(-50%)',
            fontSize: 'clamp(9px, 1.1vw, 11px)', color: 'var(--ink-soft)', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.08em',
          }}>{l}L</span>
        ))}
        {levels.map(({ lexile, list, allDone }) => (
          <div key={lexile} title={list.map(p => p.title).join('\n')} style={{
            position: 'absolute', top: 22, left: `calc(${pct(lexile)}% - 12px)`,
            width: 24, height: 24, borderRadius: 999, zIndex: 1,
            background: allDone ? '#2D6A4F' : list[0].eraColor,
            border: '2.5px solid var(--ink)', boxShadow: '2px 2px 0 var(--ink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 11, fontWeight: 900, fontFamily: 'var(--font-display)',
          }}>{allDone ? '✓' : (list.length > 1 ? list.length : '')}</div>
        ))}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 36, height: 96, border: '2px solid var(--ink)', borderRadius: 10, overflow: 'hidden', background: 'var(--paper-2)' }}>
          {bands.map((b, i) => (
            <div key={i} style={{
              position: 'absolute', top: 0, bottom: 0,
              left: pct(b.from) + '%',
              width: (pct(b.to) - pct(b.from)) + '%',
              background: b.tint,
              borderRight: i < bands.length - 1 ? '1.5px dashed rgba(0,0,0,0.18)' : 'none',
              display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
              padding: '4px 0 6px',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(8px, 1.2vw, 12px)', color: 'var(--ink)',
              letterSpacing: '0.04em', whiteSpace: 'nowrap', overflow: 'hidden',
            }}>Grade {b.label}</div>
          ))}
        </div>
      </div>

      {/* Every page by name, grouped by grade band */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px 18px', marginTop: 16 }}>
        {bands.map(b => ({ b, list: pages.filter(p => bandOf(lex(p)) === b) })).filter(g => g.list.length).map(({ b, list }) => (
          <div key={b.label}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 13, padding: '3px 8px', borderRadius: 6, background: b.tint, border: '1.5px solid var(--ink)', marginBottom: 6 }}>
              Grade {b.label} · {list.length} {list.length === 1 ? 'page' : 'pages'}
            </div>
            {[...list].sort((x, y) => lex(x) - lex(y)).map(p => (
              <div key={p.id} style={{ display: 'flex', gap: 6, fontSize: 12, lineHeight: 1.7, color: 'var(--ink)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 999, background: p.eraColor, border: '1px solid var(--ink)', flexShrink: 0, marginTop: 6 }} />
                <span style={{ flex: 1 }}>{p.title.replace(/^The /, '')}{progressMap?.[p.id]?.completed ? ' ✓' : ''}</span>
                <span style={{ color: 'var(--ink-soft)', fontVariantNumeric: 'tabular-nums' }}>{lex(p)}L</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------
// Per-page row
// -----------------------------------------------------------------
// Copies a link that opens this one picture. If the browser won't copy,
// the link is shown ready to copy by hand.
function CopyLinkButton({ page }) {
  const [state, setState] = useStateDB(null); // null | 'copied' | 'manual'
  const link = assignedLink(page.id);
  useEffectDB(() => {
    if (state !== 'copied') return;
    const t = setTimeout(() => setState(null), 2500);
    return () => clearTimeout(t);
  }, [state]);
  const copy = () => {
    if (!navigator.clipboard) { setState('manual'); return; }
    navigator.clipboard.writeText(link).then(() => setState('copied'), () => setState('manual'));
  };
  return (
    <>
      <button onClick={copy} aria-label={`Copy link to ${page.title}`} style={{
        padding: '6px 10px', minWidth: 88,
        background: state === 'copied' ? '#2D6A4F' : 'var(--paper)', color: state === 'copied' ? '#fff' : 'var(--ink)',
        border: '2px solid var(--ink)', borderRadius: 8,
        fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12,
      }}>{state === 'copied' ? '✓ Copied' : 'Copy link'}</button>
      <ScreenReaderStatus>{state === 'copied' ? `Link to ${page.title} copied` : ''}</ScreenReaderStatus>
      {state === 'manual' && (
        <input readOnly autoFocus value={link} aria-label={`Link to ${page.title}`} onFocus={e => e.target.select()} style={{
          order: 1, flexBasis: '100%', width: 220, padding: '6px 8px',
          background: 'var(--paper)', color: 'var(--ink)', border: '2px solid var(--ink)', borderRadius: 8, fontSize: 12,
        }} />
      )}
    </>
  );
}

function PageRow({ page, progress, onOpen, onReset, onQr }) {
  const total = page.regions.length;
  const fills = progress?.fills || {};
  const colored = countColored(page, progress);
  const pct = total ? Math.round((colored / total) * 100) : 0;
  const status = progress?.completed ? 'Complete' : (hasStarted(progress) ? 'In progress' : 'Not started');
  const statusColor = status === 'Complete' ? '#2D6A4F' : (status === 'In progress' ? '#C8102E' : '#7A8593');
  const quest = progress?.quest || { correct: 0, wrong: 0, solved: false };
  const first = firstTries(quest);
  const timeLabel = progress?.timeMs ? formatDuration(progress.timeMs) : '—';
  const lastOpenedLabel = (() => {
    const t = progress?.lastOpenedAt;
    if (!t) return '—';
    const dt = Date.now() - t;
    if (dt < 60000) return 'just now';
    if (dt < 3600000) return Math.round(dt / 60000) + 'm ago';
    if (dt < 86400000) return Math.round(dt / 3600000) + 'h ago';
    return Math.round(dt / 86400000) + 'd ago';
  })();

  const rl = page.readingLevel || {};
  return (
    <tr style={{ borderBottom: '1.5px dashed var(--rule)' }}>
      <td style={{ padding: '12px 8px', width: 64 }}>
        <div style={{ width: 56, height: 56, borderRadius: 10, background: page.bgPreview, border: '2px solid var(--ink)', overflow: 'hidden' }}>
          <div style={{ width: '100%', height: '100%', padding: 4, position: 'relative' }}>
            <page.Component fills={fills} onRegion={null} alive={false} />
            <StrokesLayer strokes={progress?.strokes || []} />
          </div>
        </div>
      </td>
      <td style={{ padding: '12px 8px', minWidth: 200 }}>
        <div style={{
          display: 'inline-block', background: page.eraColor, color: '#fff',
          borderRadius: 999, padding: '1px 8px',
          fontSize: 11, fontWeight: 800, letterSpacing: '0.08em',
          textTransform: 'uppercase', marginBottom: 4,
        }}>{page.eraLabel}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, lineHeight: 1.1 }}>{page.title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-soft)' }}>{page.subtitle}</div>
      </td>
      <td style={{ padding: '12px 8px', whiteSpace: 'nowrap' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16 }}>{rl.lexile ? `~${rl.lexile}L` : '—'}</div>
        <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>Gr {rl.gradeBand || '—'}</div>
      </td>
      <td style={{ padding: '12px 8px', minWidth: 130 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 8, background: 'var(--paper-2)', border: '1.5px solid var(--ink)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: pct + '%', height: '100%', background: 'var(--accent-3)' }} />
          </div>
          <span style={{ fontSize: 11, fontWeight: 800, width: 30, textAlign: 'right' }}>{pct}%</span>
        </div>
        <div style={{ fontSize: 11, color: statusColor, fontWeight: 800, marginTop: 4, letterSpacing: '0.04em' }}>{status}</div>
      </td>
      <td style={{ padding: '12px 8px', whiteSpace: 'nowrap' }}>
        {first.total > 0 || quest.correct + quest.wrong > 0 ? (
          <>
            {first.total > 0 && (
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16 }}>
                {first.right}/{first.total} <span style={{ fontSize: 11, color: 'var(--ink-soft)' }}>first try{first.hint ? ` · ${first.hint} with a hint` : ''}</span>
              </div>
            )}
            <div style={{ fontSize: 11, color: quest.solved ? '#2D6A4F' : 'var(--ink-soft)', fontWeight: 700 }}>
              {quest.solved ? '★ Solved' : 'Started'}
            </div>
          </>
        ) : (
          <span style={{ color: 'var(--ink-soft)', fontSize: 12 }}>Not yet</span>
        )}
      </td>
      <td style={{ padding: '12px 8px', whiteSpace: 'nowrap', fontSize: 12, color: 'var(--ink-soft)' }}>
        <div>{timeLabel}</div>
        <div style={{ fontSize: 11 }}>{lastOpenedLabel}</div>
      </td>
      <td style={{ padding: '12px 8px', whiteSpace: 'nowrap' }}>
        <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 6, width: 296 }}>
          <button onClick={() => onOpen(page.id)} style={{
            padding: '6px 10px',
            background: 'var(--ink)', color: 'var(--paper)',
            border: '2px solid var(--ink)', borderRadius: 8,
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12,
          }}>Open</button>
          <CopyLinkButton page={page} />
          <button onClick={() => onQr(page)} aria-label={`QR code for ${page.title}`} style={{
            padding: '6px 10px',
            background: 'var(--paper)', color: 'var(--ink)',
            border: '2px solid var(--ink)', borderRadius: 8,
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12,
          }}>QR code</button>
          <button onClick={() => onReset(page.id)} style={{
            padding: '6px 10px',
            background: 'var(--paper)', color: 'var(--ink-soft)',
            border: '2px dashed var(--rule)', borderRadius: 8,
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12,
          }}>Reset</button>
        </div>
      </td>
    </tr>
  );
}

window.ParentGate = ParentGate;
window.KpiCard = KpiCard;
window.ReadingLevelMap = ReadingLevelMap;
window.PageRow = PageRow;
window.PrintReport = PrintReport;
window.PinSettings = PinSettings;
