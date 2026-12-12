const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { pathToFileURL } = require('url');

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const projectDir = __dirname;
const htmlUrl = pathToFileURL(path.resolve(projectDir, 'index.html')).href;
const screenshotDir = path.join(projectDir, 'screenshots');

if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

class CDPClient {
  constructor(port = 9345) {
    this.port = port;
    this.ws = null;
    this.msgId = 1;
    this.pending = new Map();
    this.errors = [];
  }

  async connect() {
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${this.port}/json`);
        const tabs = await res.json();
        const pageTab = tabs.find((t) => t.type === 'page' && (t.url.includes('index.html') || t.url.includes('new') || t.url.startsWith('http')));
        if (pageTab && pageTab.webSocketDebuggerUrl) {
          return new Promise((resolve, reject) => {
            this.ws = new WebSocket(pageTab.webSocketDebuggerUrl);
            this.ws.onopen = () => resolve();
            this.ws.onerror = (e) => reject(e);
            this.ws.onmessage = (event) => {
              const data = JSON.parse(event.data);
              if (data.method === 'Runtime.exceptionThrown') {
                this.errors.push(data.params.exceptionDetails?.text || 'Runtime exception');
              }
              if (data.id && this.pending.has(data.id)) {
                const { resolve: resFn, reject: rejFn } = this.pending.get(data.id);
                this.pending.delete(data.id);
                if (data.error) rejFn(data.error);
                else resFn(data.result);
              }
            };
          });
        }
      } catch {}
      await new Promise((r) => setTimeout(r, 200));
    }
    throw new Error('Failed to connect to Chrome CDP within timeout');
  }

  send(method, params = {}, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const id = this.msgId++;
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP method ${method} timed out`));
        }
      }, timeoutMs);
      this.pending.set(id, {
        resolve: (val) => { clearTimeout(timer); resolve(val); },
        reject: (err) => { clearTimeout(timer); reject(err); }
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval exception: ${res.exceptionDetails.text} ${res.exceptionDetails.exception?.description || ''}`);
    }
    return res.result?.value;
  }

  async captureScreenshot(filename) {
    const res = await this.send('Page.captureScreenshot', { format: 'png', fromSurface: true }, 20000);
    fs.writeFileSync(path.join(screenshotDir, filename), Buffer.from(res.data, 'base64'));
    console.log(`Saved screenshot: ${filename}`);
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

function runStaticAudit() {
  const html = fs.readFileSync(path.join(projectDir, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(projectDir, 'styles.css'), 'utf8');
  const js = fs.readFileSync(path.join(projectDir, 'script.js'), 'utf8');
  const vercelIgnore = fs.readFileSync(path.join(projectDir, '.vercelignore'), 'utf8');

  // 1. Zero static inline style="" in index.html or script.js templates
  const htmlInlineStyles = html.match(/\sstyle\s*=\s*["'][^"']*["']/g) || [];
  assert(htmlInlineStyles.length === 0, `Static inline style="" found in index.html: ${htmlInlineStyles.join(', ')}`);
  const jsTemplateInlineStyles = js.match(/`[^`]*\sstyle\s*=\s*["'][^"']*["'][^`]*`/g) || [];
  assert(jsTemplateInlineStyles.length === 0, `Static inline style="" found in script.js templates`);

  // 2. Zero unused CSS classes
  const strippedCss = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '')
    .replace(/@keyframes\s+[^{]+\{[\s\S]*?\}\s*\}/g, '');

  const selectorMatches = strippedCss.match(/\.[a-zA-Z_-][a-zA-Z0-9_-]*/g) || [];
  const cssClasses = [...new Set(selectorMatches.map((s) => s.slice(1)))];
  const runtimeStateClasses = new Set([
    'js-ready', 'is-loaded', 'is-scrolled', 'is-ready', 'active',
    'is-bouncing', 'cutout-word-pop', 'is-lit',
    'modal-deck--emerald', 'modal-deck--sage', 'modal-deck--steel'
  ]);

  const unusedCss = cssClasses.filter((cls) => {
    if (runtimeStateClasses.has(cls)) return false;
    const escaped = cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-zA-Z0-9_-])${escaped}([^a-zA-Z0-9_-]|$)`);
    return !re.test(html) && !re.test(js);
  });
  assert(unusedCss.length === 0, `Unused CSS classes found (${unusedCss.length}): ${unusedCss.join(', ')}`);

  // 3. SEO / OG / JSON-LD / Print / .vercelignore checks
  assert(/<meta[^>]+name=["']description["']/.test(html), 'Missing meta description');
  assert(/<meta[^>]+property=["']og:image["']/.test(html), 'Missing og:image');
  assert(/<script[^>]+type=["']application\/ld\+json["']/.test(html), 'Missing JSON-LD');
  assert(/@media\s+print\b/.test(css), 'Missing @media print rule');
  assert(/screenshots/.test(vercelIgnore) && /test_portfolio\.js/.test(vercelIgnore), '.vercelignore missing scratch exclusions');
  assert(!/\/assets\//.test(vercelIgnore), '.vercelignore must keep assets/mark.svg & assets/og-card.png deployable');
  console.log(`Static audit passed: ${cssClasses.length} CSS classes checked, 0 unused, 0 inline style attrs.`);
}

async function run() {
  runStaticAudit();

  const port = 9345;
  const tmpUserDataDir = `/tmp/chrome-portfolio-test-${Date.now()}`;
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--no-sandbox',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpUserDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--autoplay-policy=no-user-gesture-required',
    '--window-size=1440,900',
    htmlUrl
  ]);

  try {
    const cdp = new CDPClient(port);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    await cdp.eval(`(async () => {
      const deadline = Date.now() + 6000;
      while (!document.body?.classList?.contains('is-loaded') && Date.now() < deadline) {
        await new Promise(r => setTimeout(r, 50));
      }
      await new Promise(r => setTimeout(r, 850));
    })()`);

    // 1. Structure, Hero Interactive Stage, Pixar Letters & Count-Up Parity
    const heroCheck = await cdp.eval(`(() => {
      const wordmarkText = (document.getElementById('wordmarkAnim')?.textContent || '').replace(/\\s+/g, ' ').trim();
      const sections = Array.from(document.querySelectorAll('#main > section')).map(s => s.id).filter(Boolean);
      const heroStageNodes = document.querySelectorAll('.hero-stage .hs-node').length;
      document.querySelector('.hs-node[data-hs-mode="foundation"]').click();
      const foundationCode = document.getElementById('hsStageCode')?.textContent || '';
      const foundationPhotoSrc = document.getElementById('hsPhoto')?.getAttribute('src') || '';
      document.querySelector('.hs-node[data-hs-mode="market"]').click();
      const heroCanvasOk = document.getElementById('heroStageCanvas')?.getBoundingClientRect().width > 100;
      const hsPhotoEl = document.getElementById('hsPhoto');
      const hsPhotoOk = !!hsPhotoEl && hsPhotoEl.getAttribute('src') === 'assets/photos/cavinkare.jpg' && hsPhotoEl.complete && hsPhotoEl.naturalWidth >= 2000;
      const proofs = Array.from(document.querySelectorAll('.proof-stat'));
      const proofVals = proofs.map(p => p.querySelector('strong')?.textContent.replace(/\\s+/g, ' ').trim());
      const countEl = document.querySelector('.count-up');
      const countStyle = countEl ? getComputedStyle(countEl) : null;
      const parentStyle = countEl?.parentElement ? getComputedStyle(countEl.parentElement) : null;
      const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
      const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
      const ariaValid = tabs.every(t => !!document.getElementById(t.getAttribute('aria-controls') || '')) &&
                        panels.every(p => !!document.getElementById(p.getAttribute('aria-labelledby') || ''));
      return {
        loaded: document.body.classList.contains('is-loaded'),
        noCursorHalo: !document.getElementById('cursorHalo'),
        wordmarkText,
        wmChars: document.querySelectorAll('#wordmarkAnim .wm-ch').length,
        hasWmDot: !!document.querySelector('#wordmarkAnim .wm-dot'),
        fkChars: document.querySelectorAll('#footerKinetic .fk-ch').length,
        hasFkBall: !!document.querySelector('#footerKinetic .fk-ball'),
        navSliderReady: !!document.getElementById('navSlider')?.classList.contains('is-ready'),
        sections,
        heroStageNodes,
        foundationCode,
        foundationPhotoSrc,
        heroCanvasOk,
        hsPhotoOk,
        workWindowsOk: document.querySelectorAll('#workGrid .sc-hud').length === 4,
        showcaseCount: document.querySelectorAll('#workGrid .showcase-card').length,
        proofVals,
        countFontMatches: !!countStyle && !!parentStyle && countStyle.fontSize === parentStyle.fontSize,
        tabCount: tabs.length,
        panelCount: panels.length,
        ariaValid
      };
    })()`);
    console.log('Hero & ARIA check:', heroCheck);
    assert(heroCheck.loaded, 'Page not loaded');
    assert(heroCheck.noCursorHalo, 'Removed #cursorHalo reappeared');
    assert(/Jayesh\s+Singh/.test(heroCheck.wordmarkText) && heroCheck.hasWmDot && heroCheck.wmChars === 11, `Wordmark unexpected: ${heroCheck.wordmarkText}`);
    assert(heroCheck.fkChars === 12 && heroCheck.hasFkBall, 'Footer Pixar letters/ball missing');
    assert(heroCheck.navSliderReady, 'Header navSlider not initialized');
    assert(heroCheck.sections.join(',') === 'overview,work,lab,skills,contact', `Sections order wrong: ${heroCheck.sections.join(',')}`);
    assert(heroCheck.heroStageNodes === 3 && /STAGE 01/.test(heroCheck.foundationCode) && heroCheck.foundationPhotoSrc === 'assets/photos/analytics.jpg' && heroCheck.heroCanvasOk && heroCheck.hsPhotoOk, `Hero stage invalid: ${JSON.stringify(heroCheck)}`);
    assert(heroCheck.showcaseCount === 4 && heroCheck.workWindowsOk, 'Showcase work cards or mockup windows missing');
    assert(/~300/.test(heroCheck.proofVals[0]) && /60,000/.test(heroCheck.proofVals[1]), `Proof stats mismatch: ${heroCheck.proofVals}`);
    assert(heroCheck.countFontMatches, 'Count-up fontSize mismatch with parent strong');
    assert(heroCheck.tabCount === 10 && heroCheck.panelCount === 4 && heroCheck.ariaValid, 'ARIA tablist/tabpanel wiring invalid');
    await cdp.captureScreenshot('v3_desktop_hero_light.png');

    // 2. Cutout Reel: 1.1s fast switching + ArrowRight keyboard navigation
    await cdp.eval(`document.querySelector('.reel-band').scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await new Promise((r) => setTimeout(r, 150));
    const slideBefore = await cdp.eval(`document.getElementById('cutoutMaskText')?.textContent`);
    await new Promise((r) => setTimeout(r, 1250));
    const slideAfter = await cdp.eval(`document.getElementById('cutoutMaskText')?.textContent`);
    assert(slideBefore !== slideAfter, `Reel band did not auto-switch within 1.25s (${slideBefore} -> ${slideAfter})`);

    await cdp.eval(`(() => {
      const t0 = document.getElementById('reelTab0');
      t0.click();
      t0.focus();
      t0.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    })()`);
    await cdp.eval(`new Promise((resolve) => {
      const deadline = Date.now() + 2500;
      const poll = () => {
        const img = document.getElementById('reelPhoto');
        if ((img && img.complete && img.naturalWidth >= 2000) || Date.now() > deadline) setTimeout(resolve, 60);
        else setTimeout(poll, 50);
      };
      poll();
    })`);
    const reelCheck = await cdp.eval(`(() => {
      const stEl = document.getElementById('cutoutStage');
      const sv = document.querySelector('#cutoutStage .cutout-svg')?.getBoundingClientRect();
      return {
        word: document.getElementById('cutoutMaskText')?.textContent,
        src: document.getElementById('reelPhoto')?.getAttribute('src'),
        ok: !!document.getElementById('reelPhoto')?.complete && document.getElementById('reelPhoto')?.naturalWidth >= 2000,
        fullBleedMask: !!stEl && !!sv && Math.abs(sv.width - stEl.clientWidth) <= 2 && Math.abs(sv.height - stEl.clientHeight) <= 2
      };
    })()`);
    assert(reelCheck.word === 'PM.' && reelCheck.src === 'assets/photos/bloom.jpg' && reelCheck.ok && reelCheck.fullBleedMask, `Reel ArrowRight/photo/mask failed: ${JSON.stringify(reelCheck)}`);
    await cdp.captureScreenshot('v3_desktop_reel.png');

    // 3. Work Grid: filtering, 2K bg photos loaded, clicking card, Prev/Next modal, 1280x720 laptop modal scroll
    await cdp.eval(`document.getElementById('work').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await cdp.eval(`new Promise((resolve) => {
      const deadline = Date.now() + 2500;
      const poll = () => {
        const imgs = Array.from(document.querySelectorAll('#workGrid .sc-bg-photo'));
        const ready = imgs.length === 4 && imgs.every(i => i.complete && i.naturalWidth >= 2000);
        if (ready || Date.now() > deadline) setTimeout(resolve, 150);
        else setTimeout(poll, 80);
      };
      poll();
    })`);
    const workPhotosOk = await cdp.eval(`Array.from(document.querySelectorAll('#workGrid .sc-bg-photo')).every(i => i.complete && i.naturalWidth >= 2000)`);
    assert(workPhotosOk, 'One or more #workGrid 2K photos failed to load');
    await cdp.captureScreenshot('v3_desktop_work_light.png');
    await cdp.eval(`document.querySelector('#workGrid .case-card:nth-child(3)')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await new Promise((r) => setTimeout(r, 120));
    await cdp.captureScreenshot('v3_desktop_work_lower_light.png');

    const filterRes = await cdp.eval(`(() => {
      document.getElementById('workTab1').click();
      const distCount = Array.from(document.querySelectorAll('#workGrid .case-card')).filter(c => !c.hidden).length;
      document.getElementById('workTab0').click();
      const allCount = Array.from(document.querySelectorAll('#workGrid .case-card')).filter(c => !c.hidden).length;

      // Switch to Vatsal-inspired Work Ledger and verify filtering + renumbering
      document.getElementById('workViewLedger').click();
      document.getElementById('workTab3').click();
      const sysLedgerIndices = Array.from(document.querySelectorAll('#workLedger .ledger-row'))
        .filter(r => !r.hidden)
        .map(r => r.querySelector('.ledger-idx')?.textContent.trim());
      document.getElementById('workTab0').click();
      const ledgerVisible = !document.getElementById('workLedger').hidden && document.getElementById('workGrid').hidden;
      return { distCount, allCount, ledgerVisible, sysLedgerIndices };
    })()`);
    assert(filterRes.distCount >= 1 && filterRes.allCount === 4 && filterRes.ledgerVisible && filterRes.sysLedgerIndices.join(',') === '01,02', `Work filter/ledger failed: ${JSON.stringify(filterRes)}`);

    // Scroll to #work and hover first ledger row to inspect phosphor bar reveal
    await cdp.eval(`document.getElementById('work').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await new Promise((r) => setTimeout(r, 150));
    const rowBox = await cdp.eval(`(() => {
      const r = document.querySelector('#workLedger .ledger-row[data-case="analytics"]').getBoundingClientRect();
      return { x: Math.round(r.left + r.width * 0.4), y: Math.round(r.top + r.height * 0.5) };
    })()`);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: rowBox.x, y: rowBox.y });
    await new Promise((r) => setTimeout(r, 260));
    await cdp.captureScreenshot('v3_desktop_work_ledger.png');
    await cdp.eval(`document.getElementById('workViewGallery').click()`);

    // Switch viewport to 1280x720 and inspect Case Modal
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
    await cdp.eval(`document.querySelector('.case-card[data-case="cavinkare"]').click()`);
    await new Promise((r) => setTimeout(r, 200));
    const modalCheck = await cdp.eval(`(() => {
      const modal = document.getElementById('caseModal');
      const box = modal.getBoundingClientRect();
      const rail = modal.querySelector('.split-modal__rail');
      const modalImg = modal.querySelector('.modal-photo-frame img');
      const modalCredit = modal.querySelector('.modal-photo-credit')?.textContent || '';
      const tradeoff = document.getElementById('caseModalTradeoff')?.textContent || '';
      const beforeTitle = document.getElementById('caseModalTitle')?.textContent;
      document.getElementById('caseNextBtn').click();
      const afterTitle = document.getElementById('caseModalTitle')?.textContent;
      document.getElementById('casePrevBtn').click();
      return {
        open: modal.open === true,
        fitsHeight: box.height <= 720 && rail.scrollHeight >= rail.clientHeight,
        modalPhotoOk: !!modalImg && modalImg.complete && modalImg.naturalWidth >= 2000,
        hasCredit: modalCredit.length > 10,
        hasTradeoff: tradeoff.length > 20,
        beforeTitle,
        afterTitle
      };
    })()`);
    console.log('Case Modal (1280x720) check:', modalCheck);
    assert(modalCheck.open && modalCheck.fitsHeight && modalCheck.modalPhotoOk && modalCheck.hasCredit && modalCheck.hasTradeoff && modalCheck.beforeTitle !== modalCheck.afterTitle, 'Case modal check failed');
    await cdp.captureScreenshot('v3_laptop_case_modal.png');
    await cdp.eval(`document.getElementById('caseModalClose').click()`);
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    // 4. Route & Terms Lab (2 modes)
    await cdp.eval(`document.getElementById('lab').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await new Promise((r) => setTimeout(r, 200));
    const labCheck = await cdp.eval(`(() => {
      document.querySelector('.lab-beat[data-lab-beat="3"]').click();
      const beatStatus = document.getElementById('labStageStatus')?.textContent;
      const canvas = document.getElementById('opsLabCanvas');
      const rect = canvas.getBoundingClientRect();
      canvas.dispatchEvent(new MouseEvent('click', {
        clientX: rect.left + rect.width * 0.36,
        clientY: rect.top + rect.height * 0.64,
        bubbles: true
      }));
      const canvasBeatStatus = document.getElementById('labStageStatus')?.textContent;
      document.getElementById('labTab1').click();
      const slider = document.getElementById('negotiationSlider');
      slider.value = '1';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      const lowCostWidth = document.getElementById('bloomBarCost')?.style.width;
      const tier1Badge = document.getElementById('bloomLeverBadge')?.textContent;
      slider.value = '3';
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      return { beatStatus, canvasBeatStatus, lowCostWidth, tier1Badge };
    })()`);
    await new Promise((r) => setTimeout(r, 240));
    await cdp.captureScreenshot('v3_desktop_lab_bloom.png');
    await cdp.eval(`(() => {
      document.getElementById('labTab0').click();
      document.querySelector('.lab-beat[data-lab-beat="0"]').click();
    })()`);
    await new Promise((r) => setTimeout(r, 240));
    const stickyHdrCheck = await cdp.eval(`(() => {
      const r = document.getElementById('siteHeader')?.getBoundingClientRect();
      return { top: r ? Math.round(r.top) : -999, height: r ? Math.round(r.height) : 0, scrolledClass: document.getElementById('siteHeader')?.classList.contains('is-scrolled') };
    })()`);
    console.log('Sticky header + Lab check:', stickyHdrCheck, labCheck);
    assert(stickyHdrCheck.top === 0 && stickyHdrCheck.height === 68 && stickyHdrCheck.scrolledClass, `Sticky header failed when scrolled: ${JSON.stringify(stickyHdrCheck)}`);
    assert(/BEAT 04/.test(labCheck.beatStatus) && /BEAT 02/.test(labCheck.canvasBeatStatus) && labCheck.lowCostWidth === '76%' && /Tier 1/.test(labCheck.tier1Badge), 'Interactive Lab mode check failed');
    await cdp.captureScreenshot('v3_desktop_lab_dispatch.png');

    // 5. Skills (7 octagonal badges + 4 hairline sweep rows + full cert IDs)
    await cdp.eval(`document.getElementById('skills').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await new Promise((r) => setTimeout(r, 200));
    const skillsCheck = await cdp.eval(`(() => ({
      octBadges: document.querySelectorAll('.oct-grid .oct-badge').length,
      sweepRows: document.querySelectorAll('.sweep-list .sweep-row').length,
      certButtons: document.querySelectorAll('.sweep-certs .copy-id-btn').length,
      certsText: Array.from(document.querySelectorAll('.sweep-certs .copy-id-btn')).map(b => b.textContent).join(' '),
      istClockText: document.getElementById('liveIstClock')?.textContent || '',
      hasTicker: !!document.querySelector('.footer-ticker .ticker-track')
    }))()`);
    assert(skillsCheck.octBadges === 7 && skillsCheck.sweepRows === 4 && skillsCheck.certButtons === 2 && /LE5RK2AIQXFP6/.test(skillsCheck.certsText) && /YKV48CR8ISLV3/.test(skillsCheck.certsText) && /\d{2}:\d{2}\s+IST/.test(skillsCheck.istClockText) && skillsCheck.hasTicker, `Skills/Ticker/IST check failed: ${JSON.stringify(skillsCheck)}`);
    await cdp.captureScreenshot('v3_desktop_skills_light.png');

    // 6. Contact & Gmail Delivery Bar
    await cdp.eval(`document.getElementById('contact').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await new Promise((r) => setTimeout(r, 200));
    await cdp.captureScreenshot('v3_desktop_contact_cta.png');
    await cdp.eval(`window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })`);
    const footerHopRes = await cdp.eval(`new Promise((resolve) => {
      const chars = Array.from(document.querySelectorAll('#footerKinetic .fk-ch'));
      const seen = new Set();
      const t0 = Date.now();
      document.getElementById('footerKinetic')?.click();
      const iv = setInterval(() => {
        chars.forEach((el, idx) => {
          if (el.getAnimations && el.getAnimations().length > 0) seen.add(idx);
        });
        if (seen.size === chars.length || Date.now() - t0 > 7600) {
          clearInterval(iv);
          resolve({ total: chars.length, hit: seen.size, missed: chars.map((_, i) => i).filter(i => !seen.has(i)) });
        }
      }, 60);
    })`);
    console.log('Footer Pixar all-char check:', footerHopRes);
    assert(footerHopRes.total === 12 && footerHopRes.hit === 12, `Footer ball skipped characters: ${JSON.stringify(footerHopRes)}`);
    await new Promise((r) => setTimeout(r, 600));
    await cdp.captureScreenshot('v3_desktop_contact_footer.png');

    // Also test header Jayesh Singh wordmark hops every visible letter without skipping
    const wmHopRes = await cdp.eval(`new Promise((resolve) => {
      const chars = Array.from(document.querySelectorAll('#wordmarkAnim .wm-ch'));
      const seen = new Set();
      const t0 = Date.now();
      document.querySelector('.wordmark')?.click();
      const iv = setInterval(() => {
        chars.forEach((el, idx) => {
          if (el.getAnimations && el.getAnimations().length > 0) seen.add(idx);
        });
        if (seen.size === chars.length || Date.now() - t0 > 6000) {
          clearInterval(iv);
          resolve({ total: chars.length, hit: seen.size, missed: chars.map((_, i) => i).filter(i => !seen.has(i)) });
        }
      }, 50);
    })`);
    console.log('Wordmark Pixar all-char check:', wmHopRes);
    assert(wmHopRes.total === 11 && wmHopRes.hit === 11, `Wordmark dot skipped characters: ${JSON.stringify(wmHopRes)}`);
    await new Promise((r) => setTimeout(r, 550));
    await cdp.eval(`(() => {
      document.querySelector('[data-open-contact]').click();
      document.getElementById('formName').value = 'Recruiter Test';
      document.getElementById('formEmail').value = 'talent@example.com';
      document.getElementById('formMsg').value = 'Interview invite for Product Operations';
      document.getElementById('contactForm').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    })()`);
    const contactRes = await cdp.eval(`(() => ({
      modalOpen: document.getElementById('contactModal').open === true,
      barVisible: !document.getElementById('contactDeliveryBar').hidden,
      gmailHref: document.getElementById('gmailComposeLink').href
    }))()`);
    assert(contactRes.modalOpen && contactRes.barVisible && /mail\.google\.com/.test(contactRes.gmailHref), `Contact modal delivery failed: ${JSON.stringify(contactRes)}`);
    await cdp.captureScreenshot('v3_desktop_contact_modal.png');
    await cdp.eval(`(() => {
      document.getElementById('contactModalClose').click();
      document.getElementById('toast').hidden = true;
    })()`);

    // Test Chapter-11 inline quick-prompt handoff to Contact modal
    const quickPromptRes = await cdp.eval(`(() => {
      const inp = document.getElementById('ctaQuickInput');
      const form = document.getElementById('ctaQuickForm');
      inp.value = 'Exploring Operations Lead roles in Mumbai';
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      const ok = document.getElementById('contactModal').open === true && /Operations Lead/.test(document.getElementById('formMsg').value);
      document.getElementById('contactModalClose').click();
      inp.value = '';
      document.getElementById('formMsg').value = '';
      return { ok };
    })()`);
    assert(quickPromptRes.ok, 'CTA quick prompt handoff failed');

    // 7. WCAG AA Contrast Check in Light & Dark Modes
    const contrastScript = `(() => {
      function parseRgb(str) {
        const m = str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
        return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] !== undefined ? +m[4] : 1 } : null;
      }
      function lum(c) {
        const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
        return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
      }
      function effectiveBg(el) {
        let cur = el;
        while (cur) {
          const c = parseRgb(getComputedStyle(cur).backgroundColor);
          if (c && c.a > 0.9) return c;
          cur = cur.parentElement;
        }
        return parseRgb(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
      }
      function ratio(sel) {
        const el = document.querySelector(sel);
        if (!el) return null;
        const fg = parseRgb(getComputedStyle(el).color);
        const bg = effectiveBg(el);
        const l1 = Math.max(lum(fg), lum(bg));
        const l2 = Math.min(lum(fg), lum(bg));
        return +((l1 + 0.05) / (l2 + 0.05)).toFixed(2);
      }
      return {
        theme: document.documentElement.getAttribute('data-theme') || 'light',
        reelBg: getComputedStyle(document.querySelector('.reel-band')).backgroundColor,
        octTop: ratio('.oct-top'),
        octLabel: ratio('.oct-item > span'),
        heroLead: ratio('.hero__lead'),
        scHook: ratio('.sc-hook'),
        faqP: ratio('.faq-item p'),
        skPill: ratio('.sk-pill'),
        ctaSub: ratio('.cta-sub'),
        ghostLink: ratio('.pill--ghost-link'),
        proofLabel: ratio('.proof-stat > span'),
        hsLive: ratio('.hs-live'),
        eyebrow: ratio('.hero__eyebrow')
      };
    })()`;

    const lightContrast = await cdp.eval(contrastScript);
    console.log('Light Contrast:', lightContrast);
    for (const [k, v] of Object.entries(lightContrast)) {
      if (typeof v === 'number') assert(v >= 4.5, `Light WCAG AA fail on ${k}: ${v}`);
    }

    await cdp.eval(`document.getElementById('themeToggleBtn').click()`);
    await new Promise((r) => setTimeout(r, 200));
    const darkContrast = await cdp.eval(contrastScript);
    console.log('Dark Contrast:', darkContrast);
    assert(darkContrast.theme === 'dark' && darkContrast.reelBg === 'rgb(10, 10, 11)', `Dark theme / locked reel-band bg fail: ${JSON.stringify(darkContrast)}`);
    for (const [k, v] of Object.entries(darkContrast)) {
      if (typeof v === 'number') assert(v >= 4.5, `Dark WCAG AA fail on ${k}: ${v}`);
    }
    await cdp.eval(`window.scrollTo({ top: 0, behavior: 'instant' })`);
    await new Promise((r) => setTimeout(r, 150));
    await cdp.captureScreenshot('v3_desktop_hero_dark.png');
    await cdp.eval(`document.getElementById('skills').scrollIntoView({ behavior: 'instant' })`);
    await new Promise((r) => setTimeout(r, 150));
    await cdp.captureScreenshot('v3_desktop_skills_dark.png');
    await cdp.eval(`document.getElementById('themeToggleBtn').click()`);

    // 8. Responsive Overflow & Mobile Header Fit (1440 down to 320px)
    const viewports = [
      { w: 1440, h: 900, mobile: false },
      { w: 1024, h: 768, mobile: false },
      { w: 960, h: 768, mobile: false },
      { w: 768, h: 1024, mobile: true },
      { w: 390, h: 844, mobile: true },
      { w: 360, h: 800, mobile: true },
      { w: 320, h: 568, mobile: true }
    ];
    for (const vp of viewports) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.mobile });
      await new Promise((r) => setTimeout(r, 100));
      const ov = await cdp.eval(`document.documentElement.scrollWidth > window.innerWidth`);
      assert(!ov, `Horizontal overflow at ${vp.w}x${vp.h}`);
      if (vp.w <= 390) {
        const hdrFit = await cdp.eval(`(() => {
          const b = document.getElementById('wordmarkAnim').getBoundingClientRect();
          const t = document.querySelector('.hdr__actions').getBoundingClientRect();
          return b.right < t.left;
        })()`);
        assert(hdrFit, `Mobile header collision at ${vp.w}px`);
      }
      if (vp.w === 390) {
        await cdp.eval(`window.scrollTo(0, 0)`);
        await new Promise((r) => setTimeout(r, 120));
        await cdp.captureScreenshot('v3_mobile_390.png');
        await cdp.eval(`document.getElementById('menuBtn').click(); document.querySelector('#mobileNav [data-open-contact]').click();`);
        const mobDrawerAutoClosed = await cdp.eval(`document.getElementById('mobileNav').hidden === true && document.getElementById('contactModal').open === true`);
        assert(mobDrawerAutoClosed, 'Mobile drawer stayed open behind Contact modal');
        await cdp.eval(`document.getElementById('contactModalClose').click()`);
        await cdp.eval(`document.getElementById('work').scrollIntoView({ behavior: 'instant', block: 'start' })`);
        await new Promise((r) => setTimeout(r, 120));
        await cdp.captureScreenshot('v3_mobile_work_390.png');
      }
    }

    // 9. Reduced Motion Verification
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await cdp.send('Page.reload', { ignoreCache: true });
    await new Promise((r) => setTimeout(r, 450));
    await cdp.eval(`(async () => {
      const deadline = Date.now() + 5000;
      while (!document.body?.classList?.contains('is-loaded') && Date.now() < deadline) {
        await new Promise(r => setTimeout(r, 50));
      }
      await new Promise(r => setTimeout(r, 120));
    })()`);
    const rmCheck = await cdp.eval(`(() => ({
      firstCount: document.querySelector('.count-up')?.textContent,
      revealVisible: Array.from(document.querySelectorAll('.reveal-clip > span')).every(el => getComputedStyle(el).opacity === '1')
    }))()`);
    assert(rmCheck.firstCount === '~300' && rmCheck.revealVisible, `Reduced motion check failed: ${JSON.stringify(rmCheck)}`);

    // 10. Serverless Resume API & Dynamic Fallback Download Check
    const resumeApiHandler = require('./api/resume.js');
    const mockRes = () => {
      const state = { statusCode: 200, headers: {}, body: null };
      const res = {
        status(code) { state.statusCode = code; return res; },
        setHeader(k, v) { state.headers[k.toLowerCase()] = v; },
        json(obj) { state.body = JSON.stringify(obj); return res; },
        send(buf) { state.body = buf; return res; },
        end() { return res; }
      };
      return { state, res };
    };

    const actualResumeFiles = fs.readdirSync(path.join(projectDir, 'resume')).filter((f) => !f.startsWith('.'));
    assert(actualResumeFiles.length > 0, 'No resume PDF found in resume/');
    const expectedResumeName = actualResumeFiles[0];

    const metaCall = mockRes();
    resumeApiHandler({ method: 'GET', query: { meta: '1' } }, metaCall.res);
    const metaJson = JSON.parse(metaCall.state.body);
    assert(metaJson.found === true && metaJson.file === expectedResumeName, `api/resume meta failed: ${metaCall.state.body}`);

    const dlCall = mockRes();
    resumeApiHandler({ method: 'GET', query: {} }, dlCall.res);
    assert(dlCall.state.statusCode === 200 && /attachment;/.test(dlCall.state.headers['content-disposition']) && Buffer.isBuffer(dlCall.state.body) && dlCall.state.body.slice(0, 5).toString() === '%PDF-', 'api/resume file invalid');

    const inlineCall = mockRes();
    resumeApiHandler({ method: 'GET', query: { inline: '1' } }, inlineCall.res);
    assert(inlineCall.state.statusCode === 200 && /^inline;/.test(inlineCall.state.headers['content-disposition']), 'api/resume inline invalid');

    const tmpDownloadDir = `/tmp/chrome-resume-dl-${Date.now()}`;
    fs.mkdirSync(tmpDownloadDir, { recursive: true });
    const samplePdfBytes = fs.readFileSync(path.join(projectDir, 'resume', expectedResumeName));
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      if (urlPath === '/api/resume') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        return res.end('<h1>404</h1>');
      }
      if (urlPath === '/resume/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end('<ul><li><a href="Arbitrary-Candidate-CV.pdf">Arbitrary-Candidate-CV.pdf</a></li></ul>');
      }
      if (urlPath === '/resume/Arbitrary-Candidate-CV.pdf') {
        res.writeHead(200, { 'Content-Type': 'application/pdf' });
        return res.end(samplePdfBytes);
      }
      const cleanRel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.resolve(projectDir, cleanRel);
      if (!fullPath.startsWith(projectDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        return res.end('Not Found');
      }
      const ext = path.extname(fullPath).toLowerCase();
      const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      return res.end(fs.readFileSync(fullPath));
    });

    try {
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      const serverPort = server.address().port;
      await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: tmpDownloadDir });
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${serverPort}/index.html#contact` });
      await cdp.eval(`new Promise((resolve) => {
        const deadline = Date.now() + 5000;
        const waitReady = () => {
          const ok = window.location.protocol === 'http:' && document.body?.classList?.contains('is-loaded') && !!document.getElementById('downloadResumeBtn');
          if (ok || Date.now() > deadline) setTimeout(resolve, 150);
          else setTimeout(waitReady, 80);
        };
        waitReady();
      })`);
      await cdp.eval(`document.getElementById('downloadResumeBtn').click()`);

      const expectedDownload = path.join(tmpDownloadDir, 'Arbitrary-Candidate-CV.pdf');
      for (let i = 0; i < 30; i++) {
        if (fs.existsSync(expectedDownload) && fs.statSync(expectedDownload).size === samplePdfBytes.length) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      assert(fs.existsSync(expectedDownload) && fs.statSync(expectedDownload).size === samplePdfBytes.length, 'Dynamic resume download failed');
      console.log('Dynamic resume download verified: Arbitrary-Candidate-CV.pdf');

      // 11. Reload / Scroll-to-Top Home Check
      await cdp.eval(`(() => {
        document.querySelector('#primaryNav a[href="#contact"]').click();
        history.replaceState(null, '', '#contact');
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      })()`);
      await new Promise((r) => setTimeout(r, 120));
      await cdp.send('Page.reload', { ignoreCache: false });
      await new Promise((r) => setTimeout(r, 350));
      const reloadState = await cdp.eval(`(() => ({
        scrollY: window.scrollY,
        hash: window.location.hash,
        overviewActive: document.querySelector('#primaryNav .nav__link[data-section="overview"]')?.classList.contains('active')
      }))()`);
      console.log('Reload Home check:', reloadState);
      assert(reloadState.scrollY === 0 && reloadState.hash === '' && reloadState.overviewActive, `Reload did not return to Home top: ${JSON.stringify(reloadState)}`);

      // Clicking nav link scrolls smoothly without leaving hash in URL bar
      await cdp.eval(`document.querySelector('#primaryNav a[href="#contact"]').click()`);
      await new Promise((r) => setTimeout(r, 250));
      assert((await cdp.eval(`window.location.hash`)) === '', 'Anchor click mutated URL hash');
    } finally {
      server.close();
      try { fs.rmSync(tmpDownloadDir, { recursive: true, force: true }); } catch {}
    }

    assert(cdp.errors.length === 0, `Runtime JS errors: ${cdp.errors.join(' | ')}`);
    cdp.close();
    console.log('ALL FINAL POLISHED CHECKS PASSED');
  } finally {
    if (chromeProc && !chromeProc.killed) chromeProc.kill('SIGKILL');
    try { fs.rmSync(tmpUserDataDir, { recursive: true, force: true }); } catch {}
  }
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
