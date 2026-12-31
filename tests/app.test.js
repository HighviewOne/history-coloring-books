// Browser tests for the built app (dist/). Run with `npm test` after `npm run build`.
// Serves the repo on a local port, blocks every outside request (Google Fonts),
// so it runs offline.
// Needs a Chromium for playwright-core: `npx playwright-core install chromium`.
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };

let server, base, browser;
let stalled = false; // true: accept requests but never answer, like Wi-Fi with no internet behind it

test.before(async () => {
  server = http.createServer((req, res) => {
    if (stalled) return;
    let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); // like GitHub Pages
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});

test.after(async () => {
  if (browser) await browser.close();
  if (server) server.close();
});

async function openApp(htmlFile, tweaks = {}, contextOptions = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...contextOptions });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await ctx.route('**/*', r => {
    const url = r.request().url();
    return url.startsWith(base) ? r.continue() : r.abort();
  });
  await ctx.addInitScript((tw) => {
    window.confirm = () => true;
    localStorage.setItem('hcb-tweaks-v1', JSON.stringify({ auto_narrate: false, ...tw }));
  }, tweaks);
  await page.goto(base + encodeURI(htmlFile));
  // The coloring apps are ready once their artwork has drawn; the start page has none.
  if (htmlFile !== 'index.html') await page.waitForFunction(() => document.querySelectorAll('svg').length > 20, null, { timeout: 30000 });
  return { ctx, page, errors };
}

// Saves wait for a pause in edits; 'pagehide' (leaving the page) saves right away.
const progress = (page, id) => page.evaluate((id) => {
  window.dispatchEvent(new Event('pagehide'));
  return (JSON.parse(localStorage.getItem('hcb-progress-v1') || '{}'))[id] || {};
}, id);
const bodyText = (page) => page.evaluate(() => document.body.innerText);
// Click the first button whose visible text matches `re` (Playwright's own
// click misses inside the 100vh overflow:hidden root).
const clickText = (page, re) => page.evaluate(([src, flags]) => {
  const re = new RegExp(src, flags);
  const el = [...document.querySelectorAll('button')].find(b => re.test(b.innerText.trim()));
  if (!el) throw new Error('no button matching ' + src);
  el.click();
}, [re.source, re.flags]);

// Color regions with the current crayon, one click at a time like a child would.
const colorRegions = (page, { skip = 0 } = {}) => page.evaluate(async (skip) => {
  const ids = [...new Set([...document.querySelectorAll('[data-region][tabindex]')].map(e => e.getAttribute('data-region')))];
  for (const id of ids.slice(0, ids.length - skip)) {
    document.querySelector(`[data-region="${id}"][tabindex]`).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await new Promise(r => setTimeout(r, 0));
  }
  return ids;
}, skip);
const typeInGate = async (page, text) => {
  await page.locator('[role="dialog"] input').fill(String(text));
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
};
const gateAnswer = async (page) => {
  const [a, b] = (await bodyText(page)).match(/(\d+) × (\d+)/).slice(1).map(Number);
  return a * b;
};
const openDashboard = async (page) => {
  await clickText(page, /Grown-Ups/);
  await page.waitForTimeout(200);
  await typeInGate(page, await gateAnswer(page));
};
const celebrated = (page) => page.waitForFunction(() => /woohoo/i.test(document.body.innerText), null, { timeout: 5000 });

test('every page: regions match the SVG and the Word Quest is solvable', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  const issues = await page.evaluate(async () => {
    const out = [];
    const ids = new Set();
    const host = document.createElement('div');
    document.body.appendChild(host);
    for (const pg of PAGES_DATA) {
      const bad = (m) => out.push(`${pg.id}: ${m}`);
      if (ids.has(pg.id)) bad('duplicate page id');
      ids.add(pg.id);
      for (const k of ['title', 'subtitle', 'eraLabel', 'eraColor', 'bgPreview', 'fact', 'Component', 'regions', 'quest', 'readingLevel']) if (!pg[k]) bad('missing ' + k);
      if (!['us', 'world'].includes(pg.collection)) bad('bad collection ' + pg.collection);
      const rootEl = ReactDOM.createRoot(host);
      await new Promise(r => { rootEl.render(React.createElement(pg.Component, { fills: {}, onRegion: () => {}, alive: false })); setTimeout(r, 20); });
      const inSvg = [...host.querySelectorAll('[data-region]')].map(e => e.getAttribute('data-region'));
      rootEl.unmount();
      const svgSet = new Set(inSvg);
      const missing = pg.regions.filter(r => !svgSet.has(r));
      if (missing.length) bad('listed regions missing from the SVG (page can never reach 100%): ' + missing.join(','));
      const uncounted = [...svgSet].filter(r => !pg.regions.includes(r));
      if (uncounted.length) bad('SVG regions not in the regions list: ' + uncounted.join(','));
      if (new Set(pg.regions).size !== pg.regions.length) bad('duplicate entries in regions list');
      const q = pg.quest;
      const nums = (q.lines.join(' ').match(/\{(\d+)\}/g) || []).map(t => +t.slice(1, -1));
      if (new Set(nums).size !== nums.length) bad('a blank placeholder is repeated');
      nums.forEach(n => { if (n >= q.blanks.length) bad(`{${n}} has no blank`); });
      q.blanks.forEach((b, i) => {
        if (!nums.includes(i)) bad(`blank ${i} has no {${i}} in the lines`);
        if (!b.choices.includes(b.answer)) bad(`blank ${i}: answer "${b.answer}" is not a choice`);
        if (new Set(b.choices).size !== b.choices.length) bad(`blank ${i}: duplicate choices`);
        // A picked word is crossed out everywhere, so two blanks can't share an answer.
        q.blanks.forEach((b2, j) => { if (j > i && b2.answer === b.answer) bad(`blanks ${i} and ${j} share the answer "${b.answer}"`); });
      });
    }
    return out;
  });
  assert.deepEqual(issues, []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('every region can be tapped: none is hidden behind other shapes, and art stays in the frame', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  const hidden = await page.evaluate(async () => {
    const out = [];
    const host = document.body.appendChild(document.createElement('div'));
    host.style.cssText = 'position:fixed;top:0;left:0;width:600px;height:600px;z-index:9999';
    for (const pg of PAGES_DATA) {
      const rootEl = ReactDOM.createRoot(host);
      await new Promise(r => { rootEl.render(React.createElement(pg.Component, { fills: {}, onRegion: () => {}, alive: false })); setTimeout(r, 20); });
      const tappable = (id) => [...host.querySelectorAll(`[data-region="${id}"]`)].some(el => {
        const q = el.getBoundingClientRect(), n = 24;
        for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
          const top = document.elementFromPoint(q.x + q.width * i / n, q.y + q.height * j / n);
          if (top && top.getAttribute('data-region') === id) return true;
        }
        return false;
      });
      pg.regions.filter(id => !tappable(id)).forEach(id => out.push(`${pg.id}: ${id}`));
      // The rounded frame cuts off square corners (page-frame.jsx)
      for (const [x, y] of [[23, 23], [577, 23], [23, 577], [577, 577]]) {
        const top = document.elementFromPoint(x, y);
        if (top && top.closest('[data-region]')) out.push(`${pg.id}: art sticks out past the frame corner at ${x},${y}`);
      }
      rootEl.unmount();
    }
    return out;
  });
  assert.deepEqual(hidden, []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('celebration: moving parts stay in place on every page', async () => {
  for (const html of ['History Coloring Books.html', 'History Coloring Books Mobile.html']) {
    const { ctx, page, errors } = await openApp(html);
    const moved = await page.evaluate(async () => {
      const out = [];
      const host = document.body.appendChild(document.createElement('div'));
      host.style.cssText = 'position:fixed;top:0;left:0;width:600px;height:600px;z-index:9999';
      for (const pg of PAGES_DATA) {
        const where = async (alive) => {
          const rootEl = ReactDOM.createRoot(host);
          await new Promise(r => { rootEl.render(React.createElement(pg.Component, { fills: {}, onRegion: null, alive })); setTimeout(r, 20); });
          const at = Object.fromEntries([...host.querySelectorAll('[data-region]')].map(e => { const b = e.getBoundingClientRect(); return [e.dataset.region, [b.x + b.width / 2, b.y + b.height / 2]]; }));
          rootEl.unmount();
          return at;
        };
        const still = await where(false), alive = await where(true);
        Object.keys(still).filter(id => Math.hypot(still[id][0] - alive[id][0], still[id][1] - alive[id][1]) > 40).forEach(id => out.push(`${pg.id}: ${id}`));
      }
      return out;
    });
    assert.deepEqual(moved, [], html);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

const VARIANTS = [
  { html: 'History Coloring Books.html', mobile: false, style: 'tap-choice' },
  { html: 'History Coloring Books.html', mobile: false, style: 'drag-drop' },
  { html: 'History Coloring Books Mobile.html', mobile: true, style: 'tap-choice' },
];

for (const v of VARIANTS) {
  test(`${v.mobile ? 'mobile' : 'desktop'} (${v.style}): color, celebrate, solve the Word Quest`, async () => {
    const { ctx, page, errors } = await openApp(v.html, { speech_game_style: v.style });
    const ID = 'liberty-bell';
    assert.equal(await page.locator('[data-region][tabindex]').count(), 0, 'library thumbnails take no keyboard focus');
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /Liberty Bell/.test(b.innerText) && b.querySelector('svg')).click());
    await page.waitForSelector('[data-region="body"]');

    // Keyboard: regions are focusable buttons; Enter fills with the current crayon
    const region = page.locator('[data-region="body"]').first();
    assert.equal(await region.getAttribute('tabindex'), '0');
    assert.equal(await region.getAttribute('aria-label'), 'body');
    await region.focus();
    await page.keyboard.press('Enter');
    assert.equal((await progress(page, ID)).fills.body, '#E63946', 'Enter fills a focused region');
    assert.equal(await region.getAttribute('aria-label'), 'body, colored');
    await clickText(page, /undo$/i);

    // Fill a region, then undo it
    await page.click('button[title="Sky"]');
    await page.locator('[data-region="body"]').first().dispatchEvent('click');
    assert.equal((await progress(page, ID)).fills.body, '#4361EE', 'fill a region');
    await clickText(page, /undo$/i);
    assert.equal((await progress(page, ID)).fills.body, undefined, 'undo removes the fill');

    // Brush with the white crayon rubs out; turning Erase off paints with Cherry
    await page.click('button[title="Cloud"]');
    await clickText(page, /brush$/i);
    const box = await page.locator('svg[viewBox="0 0 600 600"][style*="touch-action"]').boundingBox();
    const draw = async (x, y) => {
      await page.mouse.move(box.x + x, box.y + y); await page.mouse.down();
      await page.mouse.move(box.x + x + 80, box.y + y + 40, { steps: 5 }); await page.mouse.up();
    };
    await draw(100, 100);
    const strokes = async () => ((await progress(page, ID)).strokes || []);
    const undoOff = () => page.evaluate(() => [...document.querySelectorAll('button')].find(b => /undo$/i.test(b.innerText.trim())).disabled);
    assert.deepEqual(await strokes(), [], 'rubbing out where there is no paint saves nothing');
    assert.ok(await undoOff(), 'and uses no Undo step');
    await clickText(page, /eras/i);
    await draw(300, 300);
    assert.deepEqual((await strokes()).map(s => [s.mode, s.color]), [['paint', '#E63946']], 'erase off paints Cherry');
    await page.click('button[title="Cloud"]');
    await draw(100, 100);
    assert.equal((await strokes()).length, 1, 'rubbing out beside the paint saves nothing');
    await draw(300, 300);
    assert.deepEqual((await strokes()).map(s => s.mode), ['paint', 'erase'], 'white crayon + brush rubs out');
    await draw(300, 300);
    assert.equal((await strokes()).length, 2, 'rubbing out twice in the same place saves nothing more');
    await clickText(page, /undo$/i);
    await clickText(page, /eras/i);
    assert.equal((await strokes()).length, 1, 'undo removes the stroke');

    // Random is one undo step and doesn't finish the page; coloring over it does
    await clickText(page, /random$/i);
    await page.waitForTimeout(800);
    assert.ok(!/woohoo/i.test(await bodyText(page)), 'Random alone does not finish the page');
    assert.ok(!(await progress(page, ID)).completed);
    assert.match(await bodyText(page), /color over them/i, 'a tip says what to do next');
    await clickText(page, /undo$/i);
    assert.deepEqual((await progress(page, ID)).fills, {}, 'undo reverts Random');
    await clickText(page, /random$/i);
    await clickText(page, /fill$/i);
    await colorRegions(page);
    await celebrated(page);
    const done = await progress(page, ID);
    assert.ok(done.completed && done.celebrated, 'page marked complete');
    assert.ok(await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]')), 'focus moves into the celebration');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    assert.ok(!/woohoo/i.test(await bodyText(page)), 'Escape closes the celebration');
    await clickText(page, /undo$/i);
    await colorRegions(page);
    await page.waitForTimeout(700);
    assert.ok(!/woohoo/i.test(await bodyText(page)), 'no second celebration');

    // Word Quest
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b => b.innerText.includes('📜')).click());
    await page.waitForTimeout(500);
    const answers = await page.evaluate((id) => PAGES_DATA.find(p => p.id === id).quest.blanks.map(b => b.answer), ID);
    const pick = async (word) => {
      if (v.style === 'drag-drop') {
        await page.locator('div[draggable="true"]', { hasText: new RegExp('^' + word + '$') })
          .dragTo(page.locator('button', { hasText: /^_____$/ }).first());
      } else {
        await page.evaluate((w) => [...document.querySelectorAll('div,button')].filter(e => e.children.length === 0 && e.innerText === w).pop().click(), word);
      }
      await page.waitForTimeout(80);
    };
    await clickText(page, /hint/i);
    if (v.style === 'tap-choice') {
      // Pick the first answer from the keyboard
      await page.evaluate((w) => [...document.querySelectorAll('div,button')].filter(e => e.children.length === 0 && e.innerText === w).pop().focus(), answers[0]);
      await page.keyboard.press('Enter');
      await page.waitForTimeout(80);
      assert.equal((await progress(page, ID)).quest.correct, 1, 'Enter on a word chip answers the blank');
    } else {
      await pick(answers[0]);
    }
    if (v.mobile) {
      await page.locator('[role="dialog"]').evaluate(d => d.parentElement.click());
      await page.waitForTimeout(200);
      assert.equal(await page.locator('[role="dialog"]').count(), 1, 'tapping the backdrop keeps the Word Quest open');
    }
    assert.ok(!/starts with/i.test(await bodyText(page)), 'hint closes after a correct answer');
    if (v.style === 'tap-choice') {
      await page.evaluate((w) => [...document.querySelectorAll('button')].find(b => b.innerText === w).click(), answers[0]);
      assert.match(await bodyText(page), /blank #2/i, 'tapping a solved blank keeps focus on the next one');
    }
    for (const w of answers.slice(1)) await pick(w);
    await page.waitForTimeout(1300);
    const solved = await progress(page, ID);
    assert.ok(solved.questSolved, 'questSolved saved');
    assert.deepEqual(solved.quest, { correct: answers.length, wrong: 0, solved: true, first: { 0: 'hint', 1: 'right', 2: 'right' } });
    assert.match(await bodyText(page), /Junior Historian/);

    if (!v.mobile && v.style === 'tap-choice') {
      // Time-on-task doesn't count while the tab is hidden
      await clickText(page, /Done/);
      const setHidden = (h) => page.evaluate((h) => {
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
        document.dispatchEvent(new Event('visibilitychange'));
      }, h);
      await setHidden(true);
      await page.waitForTimeout(300);
      const t1 = (await progress(page, ID)).timeMs || 0;
      // An hour passes while hidden (a pretend clock, so a slow computer can't fail this)
      await page.evaluate(() => { const now = Date.now; Date.now = () => now() + 3600000; });
      await setHidden(false);
      await clickText(page, /Library$/);
      await page.waitForTimeout(300);
      const t2 = (await progress(page, ID)).timeMs || 0;
      assert.ok(t1 > 0 && t2 - t1 < 60000, `hidden time not counted (+${t2 - t1}ms)`);

      // Grown-ups dashboard: solve the gate, see the completed page
      await openDashboard(page);
      const txt = await bodyText(page);
      const total = await page.evaluate(() => PAGES_DATA.length);
      assert.match(txt, /Grown-Ups Dashboard/);
      assert.ok(txt.includes(`1/${total}`), 'dashboard shows 1 completed page');
      assert.match(txt, /2 of 3 blanks, plus 1 after a hint/);
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('reduced motion: celebration confetti finishes instantly', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /Liberty Bell/.test(b.innerText) && b.querySelector('svg')).click());
  await page.waitForSelector('[data-region="body"]');
  await colorRegions(page);
  await celebrated(page);
  const durations = await page.evaluate(() => [...document.querySelectorAll('[role="dialog"] ~ *, [role="dialog"] *, div')]
    .map(el => getComputedStyle(el)).filter(cs => cs.animationName !== 'none').map(cs => parseFloat(cs.animationDuration)));
  assert.ok(durations.length > 0, 'found animated elements');
  assert.ok(durations.every(d => d < 0.001), 'all animations shortened: ' + [...new Set(durations)].join(','));
  assert.deepEqual(errors, []);
  await ctx.close();
});

const openLibertyBell = async (page) => {
  await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /Liberty Bell/.test(b.innerText) && b.querySelector('svg')).click());
  await page.waitForSelector('[data-region="body"]');
};
const fillRegion = async (page, crayonTitle, region) => {
  await page.click(`button[title="${crayonTitle}"]`);
  await page.locator(`[data-region="${region}"]`).first().dispatchEvent('click');
};

for (const html of ['History Coloring Books.html', 'History Coloring Books Mobile.html']) {
  const kind = /Mobile/.test(html) ? 'mobile' : 'desktop';
  test(`${kind} finishing: white counts, erasing doesn't, and "I'm done" ends a page from halfway`, async () => {
    const { ctx, page, errors } = await openApp(html);
    await openLibertyBell(page);
    const pct = async () => +(await bodyText(page)).match(/(\d+)%/)[1];
    const hasDone = async () => /I'm done/.test(await bodyText(page));
    await fillRegion(page, 'Cloud', 'body');
    const white = await pct();
    assert.ok(white > 0, 'white counts as a color');
    await clickText(page, /eras/i);
    await page.locator('[data-region="body"]').first().dispatchEvent('click');
    assert.equal(await pct(), 0, 'erased regions do not count');
    assert.ok(!await hasDone(), 'no "I\'m done" on an empty page');
    await page.click('button[title="Cloud"]');
    await colorRegions(page, { skip: 1 });
    await page.waitForTimeout(700);
    assert.ok(!/woohoo/i.test(await bodyText(page)), 'one region left: not finished on its own');
    assert.ok(await hasDone());
    await clickText(page, /I'm done/);
    await celebrated(page);
    assert.ok((await progress(page, 'liberty-bell')).completed);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    assert.ok(!await hasDone(), '"I\'m done" goes away once the page is finished');
    assert.deepEqual(errors, []);
    await ctx.close();
  });
}

test('brush strokes count: scribbling over a region colors it, erasing takes it back', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  await openLibertyBell(page);
  await clickText(page, /brush$/i);
  await page.click('button[aria-label="Large brush"]');
  const box = await page.evaluate(() => {
    const el = document.querySelector('[data-region="body"]').getBoundingClientRect();
    return { x: el.x, y: el.y, w: el.width, h: el.height };
  });
  const scribble = async () => {
    await page.mouse.move(box.x, box.y); await page.mouse.down();
    for (let y = 0, side = 1; y <= box.h; y += 14, side = 1 - side) {
      await page.mouse.move(box.x + side * box.w, box.y + y, { steps: 4 });
      await page.mouse.move(box.x + side * box.w, box.y + y + 14);
    }
    await page.mouse.up();
  };
  await page.mouse.move(box.x + 5, box.y + 5); await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + 20, { steps: 3 }); await page.mouse.up();
  assert.deepEqual((await progress(page, 'liberty-bell')).brushed, [], 'one small line does not color a region');
  await scribble();
  assert.ok((await progress(page, 'liberty-bell')).brushed.includes('body'), 'a scribbled-over region counts');
  await clickText(page, /eras/i);
  await scribble();
  assert.ok(!(await progress(page, 'liberty-bell')).brushed.includes('body'), 'erasing takes it back');
  await clickText(page, /undo$/i);
  assert.ok((await progress(page, 'liberty-bell')).brushed.includes('body'), 'undo brings it back');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('read-aloud stops when muted, and when leaving the page', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books Mobile.html');
  // A stand-in voice that reads each line until told to, and reports a cut-off
  // line as an error a moment later, as Chrome does.
  await page.evaluate(() => {
    const fake = window.fakeVoice = { now: null, said: [] };
    const synth = Object.assign(new EventTarget(), {
      getVoices: () => [],
      speak(u) { fake.now = u; fake.said.push(u.text); setTimeout(() => u.onstart && u.onstart(), 0); },
      cancel() { const u = fake.now; fake.now = null; if (u) setTimeout(() => u.onerror && u.onerror({ error: 'interrupted' }), 0); },
    });
    fake.next = () => { const u = fake.now; fake.now = null; u.onend(); };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  });
  const talking = () => page.evaluate(() => !!window.fakeVoice.now);
  const sound = () => page.evaluate(() => [...document.querySelectorAll('.twk-row')].find(r => /sound/i.test(r.innerText)).querySelector('[role="switch"]').click());
  await page.evaluate(() => window.postMessage({ type: '__activate_edit_mode' }, '*')); // the settings panel stays open
  await page.waitForFunction(() => /Auto-narrate/.test(document.body.innerText));
  await openLibertyBell(page);

  await page.evaluate(() => [...document.querySelectorAll('button')].find(b => b.title === 'Word Quest').click());
  await page.waitForTimeout(100);
  const readButton = () => page.evaluate(() => [...document.querySelectorAll('[role="dialog"] button')].map(b => b.innerText.trim()).join('|'));
  const idle = await readButton();
  await page.evaluate(() => [...document.querySelectorAll('[role="dialog"] button')].find(b => /Play/.test(b.innerText)).click());
  await page.waitForTimeout(50);
  await page.evaluate(() => window.fakeVoice.next()); // heading done, now on the first line
  await page.waitForTimeout(50);
  assert.ok(await talking(), 'reading the first line');
  assert.notEqual(await readButton(), idle, 'the button offers to stop');
  const said = await page.evaluate(() => window.fakeVoice.said.length);
  await sound();
  await page.waitForTimeout(100);
  assert.ok(!await talking(), 'muting stops the reading');
  assert.equal(await page.evaluate(() => window.fakeVoice.said.length), said, 'and no further line starts');
  assert.equal(await readButton(), idle, 'the button is back to normal');
  await sound();
  await page.keyboard.press('Escape');

  await page.evaluate(() => window.speech.speakLines(['one', 'two']));
  await page.waitForTimeout(30);
  assert.ok(await talking());
  await page.evaluate(() => document.querySelector('button[aria-label="Back to library"]').click());
  await page.waitForTimeout(100);
  assert.ok(!await talking(), 'leaving the page stops the reading');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('accessible names, states, announcements and readable contrast', async () => {
  for (const html of ['History Coloring Books.html', 'History Coloring Books Mobile.html']) {
    const { ctx, page, errors } = await openApp(html);
    await openLibertyBell(page);
    const status = () => page.evaluate(() => [...document.querySelectorAll('[role="status"]')].pop().textContent);
    const pressed = (label) => page.getAttribute(`button[aria-label="${label}"]`, 'aria-pressed');
    await page.click('button[title="Sky"]');
    assert.equal(await pressed('Sky crayon'), 'true');
    assert.equal(await pressed('Cherry crayon'), 'false');
    await clickText(page, /brush$/i);
    for (const size of ['Small', 'Medium', 'Large']) assert.ok(await pressed(`${size} brush`), size + ' brush is named');
    await clickText(page, /random$/i);
    assert.match(await status(), /color over them/i, 'tips are announced');
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b => b.innerText.includes('📜')).click());
    await clickText(page, /hint/i);
    assert.match(await status(), /starts with/i, 'hints are announced');
    const wrong = await page.evaluate(() => { const b = PAGES_DATA.find(p => p.id === 'liberty-bell').quest.blanks[0]; return b.choices.find(c => c !== b.answer); });
    await page.evaluate((w) => [...document.querySelectorAll('[role="dialog"] *')].filter(e => e.children.length === 0 && e.innerText === w).pop().click(), wrong);
    assert.match(await status(), /try again/i, 'a wrong answer is announced');
    // The unsolved score numbers and white-on-accent buttons, in every theme
    const low = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('i'));
      const rgb = (c) => { probe.style.color = c; return getComputedStyle(probe).color.match(/[\d.]+/g).slice(0, 3).map(Number); };
      const lum = (c) => rgb(c).map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
      const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
      const out = [];
      const dot = [...document.querySelectorAll('[role="dialog"] span')].find(e => e.children.length === 0 && e.textContent === '1');
      const cs = getComputedStyle(dot);
      if (ratio(cs.color, cs.backgroundColor) < 4.5) out.push('score number');
      for (const [k, { vars }] of Object.entries(THEMES)) if (ratio('#fff', vars['--accent']) < 4.5) out.push(k + ' accent');
      return out;
    });
    assert.deepEqual(low, []);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

test('zoomed in: every celebration button can be reached', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html', {}, { viewport: { width: 640, height: 450 }, reducedMotion: 'reduce' });
  await openLibertyBell(page);
  await colorRegions(page);
  await celebrated(page);
  const hidden = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]'), box = d.getBoundingClientRect();
    return [...d.querySelectorAll('button')].filter(b => {
      b.scrollIntoView({ block: 'nearest' });
      const q = b.getBoundingClientRect();
      return getComputedStyle(d).overflowY !== 'auto' || q.bottom > box.bottom + 1 || q.top < box.top - 1 || q.right > box.right + 1 || q.left < box.left - 1;
    }).map(b => b.innerText);
  });
  assert.deepEqual(hidden, []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('saves wait for a pause in edits, then land', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  assert.match(await bodyText(page), /Welcome, explorer/i, 'first visit says Welcome');
  await openLibertyBell(page);
  await page.waitForTimeout(800);
  await fillRegion(page, 'Sky', 'body');
  const raw = () => page.evaluate(() => (JSON.parse(localStorage.getItem('hcb-progress-v1') || '{}'))['liberty-bell'] || {});
  assert.equal((await raw()).fills, undefined, 'not saved on every edit');
  await page.waitForTimeout(900);
  assert.equal((await raw()).fills.body, '#4361EE', 'saved after the pause');
  await clickText(page, /Library$/);
  assert.match(await bodyText(page), /Welcome back, explorer/i, 'returning visit says Welcome back');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('two open tabs merge their progress instead of overwriting it', async () => {
  // Two tabs on different pages (the case that used to lose work).
  const a = await openApp('History Coloring Books.html');
  const b = await a.ctx.newPage();
  await b.goto(a.page.url());
  await b.waitForFunction(() => document.querySelectorAll('svg').length > 20);
  await openLibertyBell(a.page);
  await b.evaluate(() => [...document.querySelectorAll('button')].find(el => /President Lincoln/.test(el.innerText) && el.querySelector('svg')).click());
  await b.waitForSelector('[data-region="coat"]');
  await fillRegion(a.page, 'Sky', 'body');
  await fillRegion(b, 'Cherry', 'coat');
  await a.page.waitForTimeout(1500);
  const saved = await a.page.evaluate(() => JSON.parse(localStorage.getItem('hcb-progress-v1')));
  assert.equal(saved['liberty-bell']?.fills?.body, '#4361EE', 'tab A edit kept');
  assert.equal(saved.lincoln?.fills?.coat, '#E63946', 'tab B edit kept');
  // Tab A's own state picked up tab B's page, so its next save won't drop it
  await fillRegion(a.page, 'Sky', 'yoke');
  await a.page.waitForTimeout(1000);
  const again = await a.page.evaluate(() => JSON.parse(localStorage.getItem('hcb-progress-v1')));
  assert.equal(again.lincoln?.fills?.coat, '#E63946', 'tab B edit survives tab A saving again');
  assert.deepEqual(a.errors, []);
  await a.ctx.close();
});

test('a cleared finished page keeps its sticker but is not shown as complete', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  await openLibertyBell(page);
  await colorRegions(page);
  await celebrated(page);
  await page.keyboard.press('Escape');
  await clickText(page, /clear$/i);
  await clickText(page, /Library$/);
  const txt = await bodyText(page);
  assert.match(txt, /STICKER EARNED/);
  assert.doesNotMatch(txt, /COMPLETE/);
  assert.match(txt, /\b1\s*\/\s*62\b/, 'sticker still counted');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('mobile page: framed preview on a wide screen, full screen on a phone', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books Mobile.html');
  const look = () => page.evaluate(() => ({
    statusBar: getComputedStyle(document.querySelector('.status-bar')).display,
    rootWidth: Math.round(document.getElementById('root').getBoundingClientRect().width),
    rootTop: Math.round(document.getElementById('root').getBoundingClientRect().top),
  }));
  const wide = await look();
  assert.notEqual(wide.statusBar, 'none', 'the preview draws a status bar');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  const phone = await look();
  assert.equal(phone.statusBar, 'none', 'no drawn status bar on a phone');
  assert.equal(phone.rootWidth, 390, 'the app fills the phone width');
  assert.equal(phone.rootTop, 0, 'the app starts at the top of the screen');
  const cardsRight = await page.evaluate(() => Math.max(...[...document.querySelectorAll('button')].filter(b => b.querySelector('[data-region]')).map(b => b.getBoundingClientRect().right)));
  assert.ok(cardsRight <= 390, `picture cards end at ${cardsRight}px on a 390px screen`);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('phone turned sideways: fills the screen, with a usable picture and every tool in view', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books Mobile.html', {}, { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
  await openLibertyBell(page);
  for (const size of [{ width: 844, height: 390 }, { width: 667, height: 331 }]) {
    await page.setViewportSize(size);
    await page.waitForTimeout(200);
    const r = await page.evaluate(() => {
      const art = document.querySelector('[data-region="body"]').closest('svg').getBoundingClientRect();
      const cutOff = [...document.querySelectorAll('button')].filter(b => {
        const q = b.getBoundingClientRect();
        return q.left < -2 || q.right > innerWidth + 2 || q.bottom > innerHeight + 2;
      }).map(b => b.title || b.innerText);
      return { root: document.getElementById('root').getBoundingClientRect().width, art: Math.min(art.width, art.height), artBottom: art.bottom, cutOff };
    });
    assert.equal(r.root, size.width, 'the app fills the width');
    assert.ok(r.art > size.height * 0.6, `picture is ${r.art}px on a ${size.height}px-high screen`);
    assert.ok(r.artBottom <= size.height, 'the whole picture shows');
    assert.deepEqual(r.cutOff, [], 'every crayon and tool is on screen');
  }
  // Halfway: "I'm done" joins the top bar without pushing anything off screen
  await colorRegions(page, { skip: 2 });
  const off = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => {
    const q = b.getBoundingClientRect();
    return q.right > innerWidth + 2 || q.bottom > innerHeight + 2;
  }).map(b => b.title || b.innerText));
  assert.match(await bodyText(page), /I'm done/);
  assert.deepEqual(off, []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('brush: two fingers draw two separate lines', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html', {}, { hasTouch: true });
  await openLibertyBell(page);
  await clickText(page, /brush$/i);
  const box = await page.evaluate(() => { const r = document.querySelector('[data-region="body"]').closest('svg').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width }; });
  const cdp = await ctx.newCDPSession(page);
  const touch = (type, ...pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([id, x, y]) => ({ id, x: box.x + x * box.w, y: box.y + y * box.w })) });
  await touch('touchStart', [1, 0.2, 0.2]);
  await touch('touchMove', [1, 0.2, 0.3]);
  await touch('touchStart', [1, 0.2, 0.3], [2, 0.8, 0.2]);
  for (const y of [0.4, 0.5, 0.6]) await touch('touchMove', [1, 0.2, y], [2, 0.8, y]);
  await touch('touchEnd');
  await page.waitForTimeout(200);
  const { strokes } = await progress(page, 'liberty-bell');
  assert.equal(strokes.length, 2, 'one line per finger');
  for (const s of strokes) {
    const xs = [...s.d.matchAll(/(-?[\d.]+) -?[\d.]+/g)].map(m => +m[1]);
    assert.ok(Math.max(...xs) - Math.min(...xs) < 60, 'the line stays under its own finger: ' + s.d);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('damaged saved progress: the app still opens and keeps the good pages', async () => {
  const good = '{"lincoln":{"completed":true},"liberty-bell":null,"mlk":7}';
  for (const [raw, stickers] of [['null', 0], ['[]', 0], ['{bad', 0], [good, 1]]) {
    const { ctx, page, errors } = await openApp('index.html');
    await page.evaluate(v => localStorage.setItem('hcb-progress-v1', v), raw);
    await page.goto(base + encodeURI('History Coloring Books.html'));
    await page.waitForFunction(() => document.querySelectorAll('svg').length > 20, null, { timeout: 5000 });
    assert.match(await bodyText(page), new RegExp(`\\b${stickers}\\s*/\\s*62\\b`), 'stickers after ' + raw);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

test('page count and grade levels agree everywhere', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  const pages = await page.evaluate(() => PAGES_DATA.map(p => p.readingLevel.gradeBand));
  assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), new RegExp(`> ${pages.length} coloring pages<`), 'start page count');
  await openDashboard(page);
  const txt = await bodyText(page);
  for (const band of new Set(pages)) {
    const n = pages.filter(p => p === band).length;
    assert.ok(txt.includes(`Grade ${band} · ${n} page`), `Reading Level Map lists ${n} pages for grade ${band}`);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('grown-ups gate: typed answer, a wait after three misses, locks again on leaving', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  const open = async () => /Grown-Ups Dashboard/.test(await bodyText(page));
  await openDashboard(page);
  assert.ok(await open());
  await clickText(page, /Back to Library/);
  await clickText(page, /Grown-Ups/);
  assert.ok(!await open(), 'locked again after leaving');
  for (let i = 0; i < 3; i++) await typeInGate(page, 1);
  assert.match(await bodyText(page), /Too many tries/);
  await clickText(page, /Back to coloring/);
  await clickText(page, /Grown-Ups/);
  assert.match(await bodyText(page), /Too many tries/, 'closing the box does not skip the wait');
  assert.ok(await page.locator('[role="dialog"] input').isDisabled());
  await page.evaluate(() => { const now = Date.now; Date.now = () => now() + 31000; });
  await page.waitForTimeout(700);
  await typeInGate(page, await gateAnswer(page));
  assert.ok(await open(), 'opens after the wait');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('grown-ups PIN: set, needed next time, hides the phone reset, can be removed', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  await openDashboard(page);
  await page.fill('input[aria-label="4-digit PIN"]', '4821');
  await clickText(page, /^Set PIN$/);
  assert.match(await bodyText(page), /PIN saved/);
  const phoneReset = async () => {
    const phone = await ctx.newPage();
    await phone.goto(base + encodeURI('History Coloring Books Mobile.html'));
    await phone.waitForFunction(() => document.querySelectorAll('svg').length > 20);
    await phone.evaluate(() => window.postMessage({ type: '__activate_edit_mode' }, '*'));
    await phone.waitForFunction(() => /Auto-narrate/.test(document.body.innerText));
    const shown = /Reset all progress/.test(await bodyText(phone));
    await phone.close();
    return shown;
  };
  assert.equal(await phoneReset(), false);
  await page.reload();
  await page.waitForFunction(() => document.querySelectorAll('svg').length > 20);
  await clickText(page, /Grown-Ups/);
  assert.doesNotMatch(await bodyText(page), /\d+ × \d+/, 'the PIN replaces the question');
  await typeInGate(page, '1111');
  assert.match(await bodyText(page), /PIN is not right/);
  await typeInGate(page, '4821');
  assert.match(await bodyText(page), /Grown-Ups Dashboard/);
  await clickText(page, /Remove PIN/);
  assert.equal(await phoneReset(), true);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('Word Quest score: only the first answer counts, not later guesses or replays', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  await openLibertyBell(page);
  const blanks = await page.evaluate(() => PAGES_DATA.find(p => p.id === 'liberty-bell').quest.blanks);
  const choose = async (w) => {
    await page.evaluate((w) => [...document.querySelectorAll('[role="dialog"] [role="button"]')].find(e => e.innerText === w).click(), w);
    await page.waitForTimeout(60);
  };
  const play = async (missFirst) => {
    await clickText(page, /Word Quest/);
    if (missFirst) await choose(blanks[0].choices.find(c => c !== blanks[0].answer));
    for (const b of blanks) await choose(b.answer);
    await page.waitForTimeout(1300);
    await clickText(page, /Done/);
  };
  await play(true);
  await play(false);
  assert.deepEqual((await progress(page, 'liberty-bell')).quest.first, { 0: 'wrong', 1: 'right', 2: 'right' });
  await clickText(page, /Library$/);
  await openDashboard(page);
  assert.match(await bodyText(page), /2 of 3 blanks/);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('printed report: one page, even with everything finished', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  const pdfPages = async () => ((await page.pdf({ format: 'Letter' })).toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const ids = await page.evaluate(() => PAGES_DATA.map(p => [p.id, p.regions[0]]));
  const fill = (done) => page.evaluate(([ids, done]) => {
    const first = { 0: 'right', 1: 'hint', 2: 'wrong' };
    localStorage.setItem('hcb-progress-v1', JSON.stringify(Object.fromEntries(ids.map(([id, region], i) => [id,
      { fills: { [region]: '#E63946' }, completed: i < done, questSolved: true, quest: { correct: 3, wrong: 1, solved: true, first }, timeMs: 90000 }]))));
  }, [ids, done]);
  for (const done of [62, 31]) {
    await page.goto(base); // the start page: the app itself would save over the test data on leaving
    await fill(done);
    await page.goto(base + encodeURI('History Coloring Books.html'));
    await page.waitForFunction(() => document.querySelectorAll('svg').length > 20);
    await openDashboard(page);
    await page.fill('label:has-text("Name for the printed report") input', 'Sam');
    assert.match(await page.evaluate(() => document.querySelector('.print-report').textContent), new RegExp(`${done} of 62`));
    assert.equal(await pdfPages(), 1);
  }
  await page.emulateMedia({ media: 'print' });
  const txt = await bodyText(page);
  assert.match(txt, /Name: Sam/);
  assert.match(txt, /31 of 62/);
  assert.match(txt, /62 of 186/);
  assert.match(txt, /1h 33m/);
  assert.doesNotMatch(txt, /Reset everything/, 'the dashboard itself is not printed');
  assert.ok(!await page.evaluate(() => JSON.stringify({ ...localStorage }).includes('Sam')), 'the name is not saved');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('assigned link: copied from the dashboard, opens that picture on each kind of screen', async () => {
  const a = await openApp('History Coloring Books.html', {}, { permissions: ['clipboard-read', 'clipboard-write'] });
  await openDashboard(a.page);
  await a.page.evaluate(() => document.querySelector('button[aria-label="Copy link to The Liberty Bell"]').click());
  await a.page.waitForFunction(() => /✓ Copied/.test(document.body.innerText));
  const link = await a.page.evaluate(() => navigator.clipboard.readText());
  assert.equal(link, base + '?page=liberty-bell');
  // Copying refused: the link is shown, selected, to copy by hand
  await a.page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error('no')); document.querySelector('button[aria-label="Copy link to President Lincoln"]').click(); });
  await a.page.waitForSelector('input[aria-label="Link to President Lincoln"]');
  assert.equal(await a.page.evaluate(() => getSelection().toString() || document.activeElement.value), base + '?page=lincoln');
  assert.deepEqual(a.errors, []);
  await a.ctx.close();

  for (const [size, opts, file] of [
    ['computer', {}, 'History Coloring Books.html'],
    ['tablet', { viewport: { width: 768, height: 1024 }, hasTouch: true }, 'History Coloring Books.html'],
    ['phone', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, 'History Coloring Books Mobile.html'],
    ['sideways phone', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }, 'History Coloring Books Mobile.html'],
  ]) {
    const { ctx, page, errors } = await openApp('index.html', {}, opts);
    await page.goto(link);
    await page.waitForSelector('[data-region="yoke"][tabindex]');
    const address = () => decodeURIComponent(page.url().slice(base.length));
    assert.equal(address(), file + '?page=liberty-bell', size);
    assert.equal((await progress(page, 'liberty-bell')).opens, 1, `${size}: counted as opened once`);
    // Reloading stays on the picture and keeps the coloring; leaving it clears the address
    await fillRegion(page, 'Sky', 'body');
    await page.reload();
    await page.waitForSelector('[data-region="yoke"][tabindex]');
    assert.equal((await progress(page, 'liberty-bell')).fills.body, '#4361EE', `${size}: coloring kept`);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /library/i.test(b.innerText + (b.getAttribute('aria-label') || ''))).click());
    await page.waitForFunction(() => document.querySelectorAll('svg').length > 20);
    assert.equal(address(), file, `${size}: address cleared`);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

test('QR codes: print on one page, scan to the right link, and leave the report alone', async () => {
  const { ctx, page, errors } = await openApp('History Coloring Books.html');
  await openDashboard(page);
  await page.addScriptTag({ path: path.join(root, 'node_modules/jsqr/dist/jsQR.js') });
  // Takes a picture of each visible code, white border included, and reads it like a camera would
  const scan = async (where) => {
    const found = [];
    for (const code of await page.locator(`${where} svg[role="img"]`).all()) {
      found.push(await page.evaluate(async (b64) => {
        const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
        const g = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height }).getContext('2d');
        g.drawImage(img, 0, 0);
        const read = jsQR(g.getImageData(0, 0, img.width, img.height).data, img.width, img.height);
        return read && read.data;
      }, (await code.screenshot()).toString('base64')));
    }
    return found;
  };
  const pdfPages = async (format) => ((await page.pdf({ format })).toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  const longest = await page.evaluate(() => [...PAGES_DATA].sort((a, b) => b.id.length - a.id.length)[0].id);
  for (const id of ['liberty-bell', longest]) {
    const title = await page.evaluate((id) => PAGES_DATA.find(p => p.id === id).title, id);
    await page.evaluate((t) => document.querySelector(`button[aria-label="QR code for ${t}"]`).click(), title);
    await page.waitForSelector('[role="dialog"] svg[role="img"]');
    assert.deepEqual(await scan('[role="dialog"]'), [base + '?page=' + id], 'the code on screen');
    for (const [button, codes] of [[/^One full page/, 1], [/^8 small cards/, 8]]) {
      await clickText(page, button);
      for (const format of ['Letter', 'A4']) assert.equal(await pdfPages(format), 1, `${button} fits one ${format} page`);
      await page.emulateMedia({ media: 'print' });
      assert.deepEqual(await scan('.print-qr'), Array(codes).fill(base + '?page=' + id), `${button}: every printed code scans`);
      assert.doesNotMatch(await bodyText(page), /progress report|Page-by-page/, 'only the handout prints');
      await page.emulateMedia({ media: 'screen' });
    }
    await page.keyboard.press('Escape');
    await page.waitForSelector('[role="dialog"]', { state: 'detached' });
  }
  await page.emulateMedia({ media: 'print' });
  assert.match(await bodyText(page), /progress report/, 'the report prints again once the code is closed');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('assigned link: a wrong page name opens the library with a friendly note', async () => {
  for (const html of ['History Coloring Books.html', 'History Coloring Books Mobile.html']) {
    const { ctx, page, errors } = await openApp(html + '?page=no-such-page');
    assert.match(await bodyText(page), /doesn't match a picture/);
    await openLibertyBell(page);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /library/i.test(b.innerText + (b.getAttribute('aria-label') || ''))).click());
    await page.waitForFunction(() => document.querySelectorAll('svg').length > 20);
    assert.doesNotMatch(await bodyText(page), /doesn't match a picture/);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

test('installable: manifest and icons load, and React comes from this site', async () => {
  const { ctx, page, errors } = await openApp('index.html');
  const res = await page.evaluate(async () => {
    const href = document.querySelector('link[rel=manifest]').href;
    const manifest = await (await fetch(href)).json();
    const icons = await Promise.all(manifest.icons.map(async i => (await fetch(new URL(i.src, href))).status));
    return { name: manifest.name, start: manifest.start_url, icons };
  }).catch(e => ({ error: e.message }));
  assert.equal(res.name, 'History Coloring Books');
  assert.equal(res.start, './');
  assert.ok(res.icons.every(s => s === 200), 'every icon loads: ' + res.icons);
  for (const html of ['History Coloring Books.html', 'History Coloring Books Mobile.html', 'index.html']) {
    const src = fs.readFileSync(path.join(root, html), 'utf8');
    assert.doesNotMatch(src, /<script src="https?:/, `${html} loads no outside scripts`);
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('offline: after one visit, the start page and both versions work with no connection', async () => {
  const { ctx, page, errors } = await openApp('index.html');
  // Wait until the service worker has cached the app and controls the page.
  const installed = await page.evaluate(() => Promise.race([
    navigator.serviceWorker.ready.then(() => true),
    new Promise(r => setTimeout(() => r(false), 15000)),
  ]));
  assert.ok(installed, 'the service worker installs (sw.js cached every file)');
  await page.reload();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
  await ctx.setOffline(true);
  for (const html of ['History Coloring Books.html', 'History Coloring Books Mobile.html']) {
    await page.goto(base + encodeURI(html));
    await page.waitForFunction(() => document.querySelectorAll('svg').length > 20, null, { timeout: 15000 });
  }
  await page.goto(base + '?page=liberty-bell');
  await page.waitForSelector('[data-region="yoke"][tabindex]', { timeout: 15000 }); // an assigned link works offline too
  await page.goto(base);
  assert.match(await bodyText(page), /Coloring/i);
  // An unknown page in the app falls back to the start page instead of the browser's offline error.
  await page.goto(base + 'no-such-page.html');
  assert.match(await bodyText(page), /Coloring/i);
  await ctx.setOffline(false);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('stalled connection: the cached app opens after a short wait, not a blank page', async () => {
  const { ctx, page, errors } = await openApp('index.html');
  try {
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await page.reload();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
    stalled = true;
    const t = Date.now();
    await page.goto(base + encodeURI('History Coloring Books.html'), { waitUntil: 'commit', timeout: 10000 });
    await page.waitForFunction(() => document.querySelectorAll('svg').length > 20, null, { timeout: 10000 });
    const ms = Date.now() - t;
    assert.ok(ms < 8000, `opened in ${ms} ms`);
    assert.deepEqual(errors, []);
  } finally {
    stalled = false;
    server.closeAllConnections();
    await ctx.close();
  }
});
