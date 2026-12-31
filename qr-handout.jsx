// =================================================================
// Printable QR codes: a sheet or cards that open one assigned page.
// Opened from the "QR code" button on each row of the Grown-Ups dashboard.
// `qrcode` is the qrcode-generator library, added by build.mjs.
// =================================================================
const { useState: useStateQR } = React;

function QrCode({ text, label }) {
  const qr = qrcode(0, 'M'); // 0: smallest size that fits; M: still scans with some of it smudged
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.isDark(r, c)) continue;
      const from = c;
      while (c + 1 < n && qr.isDark(r, c + 1)) c++;
      d += `M${from} ${r}h${c + 1 - from}v1h${from - c - 1}z`;
    }
  }
  // Scanners need the 4-square white border
  return (
    <svg role="img" aria-label={label} viewBox={`-4 -4 ${n + 8} ${n + 8}`} width="100%" height="100%" shapeRendering="crispEdges" style={{ display: 'block' }}>
      <rect x="-4" y="-4" width={n + 8} height={n + 8} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}

const QR_CARDS = 8;

// Only on paper. While this is on the page, PrintReport must not be:
// each prints everything it holds.
function PrintQr({ page, layout }) {
  const link = assignedLink(page.id);
  const code = <div className="qr"><QrCode text={link} label={`QR code for ${page.title}`} /></div>;
  const address = link.replace(/^https?:\/\//, '');
  return ReactDOM.createPortal(
    <div className="print-qr">
      <style>{`
        .print-qr { display: none; }
        @media print {
          @page { margin: 12mm; }
          html, body { height: auto !important; background: #fff !important; }
          #root { display: none !important; }
          .print-qr { display: block; color: #000; font: 11pt/1.35 Nunito, Arial, sans-serif; }
          .print-qr h1, .print-qr h2 { font-family: Fraunces, Georgia, serif; font-weight: 800; line-height: 1.15; margin: 0; }
          .print-qr p { margin: 0; }
          .print-qr .address { font-size: 9pt; overflow-wrap: anywhere; }
          .print-qr .sheet { text-align: center; }
          .print-qr .sheet h1 { font-size: 26pt; }
          .print-qr .sheet .picture { width: 150mm; height: 150mm; margin: 3mm auto; }
          .print-qr .sheet .scan { display: flex; align-items: center; justify-content: center; gap: 6mm; text-align: left; }
          .print-qr .sheet .qr { width: 52mm; height: 52mm; flex: none; }
          .print-qr .sheet .scan > div:last-child { max-width: 90mm; }
          .print-qr .sheet .scan h2 { font-size: 16pt; margin-bottom: 2mm; }
          .print-qr .cards { display: grid; grid-template-columns: 1fr 1fr; }
          .print-qr .card { height: 60mm; box-sizing: border-box; border: 1px dashed #777; padding: 2mm 3mm; display: flex; align-items: center; gap: 3mm; break-inside: avoid; }
          .print-qr .card .qr { width: 44mm; height: 44mm; flex: none; }
          .print-qr .card h2 { font-size: 13pt; margin-bottom: 2mm; }
          .print-qr .card .address { font-size: 7pt; margin-top: 2mm; }
        }
      `}</style>
      {layout === 'cards' ? (
        <div className="cards">
          {Array.from({ length: QR_CARDS }).map((_, i) => (
            <div className="card" key={i}>
              {code}
              <div><h2>{page.title}</h2><p>Scan to color this picture.</p><p className="address">{address}</p></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="sheet">
          <h1>{page.title}</h1>
          <p>{page.subtitle}</p>
          <div className="picture"><page.Component fills={{}} onRegion={null} alive={false} /></div>
          <div className="scan">
            {code}
            <div>
              <h2>Color it on a screen</h2>
              <p>Point a phone or tablet camera at the code, then tap the link.</p>
              <p className="address" style={{ marginTop: '2mm' }}>Or type: {address}</p>
            </div>
          </div>
        </div>
      )}
    </div>, document.body);
}

function QrDialog({ page, onClose }) {
  const [layout, setLayout] = useStateQR('sheet'); // 'sheet' | 'cards'
  const dialog = useDialog(onClose);
  const choice = (value, title, text) => (
    <button onClick={() => setLayout(value)} aria-pressed={layout === value} style={{
      flex: '1 1 170px', textAlign: 'left', padding: '10px 14px',
      background: layout === value ? 'var(--ink)' : 'var(--paper)', color: layout === value ? 'var(--paper)' : 'var(--ink)',
      border: '2.5px solid var(--ink)', borderRadius: 12,
    }}>
      <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15 }}>{title}</span>
      <span style={{ fontSize: 12 }}>{text}</span>
    </button>
  );
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 90, padding: 24,
      background: 'rgba(20, 14, 8, 0.78)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <PrintQr page={page} layout={layout} />
      <div {...dialog} aria-label={`QR code for ${page.title}`} onClick={e => e.stopPropagation()} style={{
        width: 'min(460px, 100%)', maxHeight: '100%', overflowY: 'auto', padding: 24, outline: 'none',
        background: 'var(--paper)', border: '3px solid var(--ink)', borderRadius: 22, boxShadow: '8px 8px 0 var(--ink)',
      }}>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, lineHeight: 1.15 }}>{page.title}</h2>
        <p style={{ margin: '4px 0 14px', fontSize: 13, color: 'var(--ink-soft)', lineHeight: 1.45 }}>Scanning this with a phone or tablet camera opens the picture. It holds only the web address, nothing about a child.</p>
        <div style={{ width: 210, height: 210, margin: '0 auto 16px', border: '2.5px solid var(--ink)', borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
          <QrCode text={assignedLink(page.id)} label={`QR code for ${page.title}`} />
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          {choice('sheet', 'One full page', 'The picture to color on paper, with the code below it')}
          {choice('cards', `${QR_CARDS} small cards`, 'The same code on every card, to cut out and hand around')}
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{
            padding: '10px 16px', background: 'var(--paper)', color: 'var(--ink)', border: '2.5px solid var(--ink)', borderRadius: 12,
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15,
          }}>Close</button>
          <button onClick={() => window.print()} style={{
            padding: '10px 18px', background: 'var(--accent)', color: '#fff', border: '2.5px solid var(--ink)', borderRadius: 12, boxShadow: '3px 3px 0 var(--ink)',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15,
          }}>🖨 Print</button>
        </div>
      </div>
    </div>
  );
}
