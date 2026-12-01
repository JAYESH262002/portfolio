const { spawn } = require('child_process');
const fs = require('fs');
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
    for (let i = 0; i < 30; i++) {
      try {
        const res = await fetch(`http://localhost:${this.port}/json`);
        const tabs = await res.json();
        const pageTab = tabs.find(t => t.type === 'page' && (t.url.includes('index.html') || t.url.includes('new')));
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
                const { resolve, reject } = this.pending.get(data.id);
                this.pending.delete(data.id);
                if (data.error) reject(data.error);
                else resolve(data.result);
              }
            };
          });
        }
      } catch {}
      await new Promise(r => setTimeout(r, 200));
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
      throw new Error(`Eval exception: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  }

  async captureScreenshot(filename) {
    const res = await this.send('Page.captureScreenshot', { format: 'png' });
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

async function run() {
  const port = 9345;
  const tmpUserDataDir = `/tmp/chrome-portfolio-test-${Date.now()}`;
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--no-sandbox',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpUserDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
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
      deviceScaleFactor: 2,
      mobile: false
    });

    await new Promise(r => setTimeout(r, 1100));

    // 1. Hero + Seamless Full-Color Portrait + Kinetic Portrait Canvas Verification
    const heroCheck = await cdp.eval(`(() => {
      const img = document.querySelector('.portrait-stage__img');
      const pCanvas = document.getElementById('portraitCanvas');
      return {
        mode: document.documentElement.dataset.mode,
        loaded: document.body.classList.contains('is-loaded'),
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        hasRing: !!document.querySelector('.portrait-card__ring'),
        imgLoaded: !!(img && img.complete && img.naturalWidth > 0),
        portraitCanvasW: pCanvas?.width || 0,
        proofCount: document.querySelectorAll('.proof-cell').length,
        istTime: document.getElementById('istTime')?.textContent,
        roleWord: document.getElementById('roleTickerWord')?.textContent
      };
    })()`);
    console.log('Hero & Portrait check:', heroCheck);
    assert(heroCheck.mode === 'light' && heroCheck.loaded, 'Light mode or load animation failed');
    assert(!heroCheck.overflowX, 'Horizontal overflow on desktop');
    assert(!heroCheck.hasRing && heroCheck.imgLoaded && heroCheck.portraitCanvasW > 0, 'Portrait or kinetic canvas missing');
    assert(heroCheck.proofCount === 4, 'Editorial proof strip should have 4 cells');
    assert(heroCheck.istTime && heroCheck.istTime !== '--:--', 'IST clock not running');

    // Capture resting hero cleanly first, then hover/click shoulder rim
    await cdp.captureScreenshot('polished-01-light-hero.png');
    const pBox = await cdp.eval('(() => { const r = document.getElementById("portraitCard").getBoundingClientRect(); return { x: r.left + r.width*0.62, y: r.top + r.height*0.68 }; })()');
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pBox.x, y: pBox.y });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pBox.x, y: pBox.y, button: 'left', clickCount: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pBox.x, y: pBox.y, button: 'left', clickCount: 1 });
    await new Promise(r => setTimeout(r, 320));

    // Check scroll-driven portrait particle dispersion + proof strip view
    await cdp.eval('window.scrollTo({ top: 280, behavior: "instant" })');
    await new Promise(r => setTimeout(r, 320));
    const dispVal = await cdp.eval('parseFloat(getComputedStyle(document.getElementById("portraitCard")).getPropertyValue("--hero-disp") || "0")');
    assert(dispVal > 0.25, `Portrait dispersion did not respond to scroll: ${dispVal}`);
    await cdp.captureScreenshot('polished-12-hero-dispersion.png');
    await cdp.eval('window.scrollTo({ top: 0, behavior: "instant" })');
    await new Promise(r => setTimeout(r, 250));

    // Light-by-default & Theme Lifecycle checks:
    // 1. Reload from default light stays light
    await cdp.send('Page.reload', { ignoreCache: false });
    await new Promise(r => setTimeout(r, 700));
    const afterDefaultReload = await cdp.eval('document.documentElement.dataset.mode');
    assert(afterDefaultReload === 'light', 'Reloading default light mode switched theme unexpectedly');

    // 2. Manual toggle switches to dark mode (and swaps moon -> sun icon)
    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 450));
    assert((await cdp.eval('document.documentElement.dataset.mode')) === 'dark', 'Dark mode switch failed');
    const darkIconCheck = await cdp.eval(`(() => ({
      moonDisplay: getComputedStyle(document.querySelector('.theme-moon')).display,
      sunDisplay: getComputedStyle(document.querySelector('.theme-sun')).display
    }))()`);
    assert(darkIconCheck.moonDisplay === 'none' && darkIconCheck.sunDisplay !== 'none', 'Theme icon did not switch to sun in dark mode');
    await cdp.captureScreenshot('polished-02-dark-hero.png');

    // 3. Reloading after manually enabling dark mode keeps dark mode
    await cdp.send('Page.reload', { ignoreCache: false });
    await new Promise(r => setTimeout(r, 700));
    const afterDarkReload = await cdp.eval('document.documentElement.dataset.mode');
    assert(afterDarkReload === 'dark', 'Manual dark mode reverted to light on page reload');

    // 4. Opening the URL again via navigation resets back to light mode
    await cdp.send('Page.navigate', { url: htmlUrl });
    await new Promise(r => setTimeout(r, 900));
    const afterReopenUrl = await cdp.eval('document.documentElement.dataset.mode');
    const reopenNavType = await cdp.eval('performance.getEntriesByType("navigation")[0]?.type');
    console.log('Reopen URL debug:', { afterReopenUrl, reopenNavType });
    assert(afterReopenUrl === 'light', 'Re-opening URL did not start in light mode');

    // 5. Toggling dark -> light -> reload stays light
    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 250));
    assert((await cdp.eval('document.documentElement.dataset.mode')) === 'dark', 'Second dark switch failed');
    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 250));
    assert((await cdp.eval('document.documentElement.dataset.mode')) === 'light', 'Switching back to light failed');
    await cdp.send('Page.reload', { ignoreCache: false });
    await new Promise(r => setTimeout(r, 700));
    assert((await cdp.eval('document.documentElement.dataset.mode')) === 'light', 'Manual switch back to light did not stick across reload');
    console.log('Theme lifecycle check:', { afterDefaultReload, afterDarkReload, afterReopenUrl });

    // 1b. Perspective & Approach section: morphing canvas, tabs, and accordion
    await cdp.eval('document.getElementById("approach").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 500));
    await cdp.eval('document.querySelector(\'[data-perspective="1"]\').click()');
    await new Promise(r => setTimeout(r, 300));
    await cdp.eval('document.querySelector(\'[data-acc-index="1"] .acc-trigger\').click()');
    await new Promise(r => setTimeout(r, 300));
    const approachCheck = await cdp.eval(`(() => ({
      canvasW: document.getElementById('perspectiveCanvas')?.width || 0,
      shape: document.getElementById('perspectiveShapeLabel')?.textContent,
      accOpen: document.querySelector('[data-acc-index="1"]')?.classList.contains('is-open')
    }))()`);
    console.log('Approach check:', approachCheck);
    assert(approachCheck.canvasW > 0 && approachCheck.shape === 'Outreach Ripples' && approachCheck.accOpen, 'Perspective showcase or accordion failed');
    await cdp.captureScreenshot('polished-13-approach.png');

    // 2. Original Clock Animation & Header Scrolled Elevation
    await cdp.eval('document.getElementById("experience").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 700));
    const isScrolled = await cdp.eval('document.getElementById("siteHeader").classList.contains("is-scrolled")');
    assert(isScrolled, 'Header did not gain .is-scrolled class');

    const clockCheck = await cdp.eval(`(() => ({
      canvasW: document.getElementById('chronoCanvas')?.width || 0,
      pillCount: document.querySelectorAll('.chrono__pill').length,
      chapterCount: document.querySelectorAll('.ch').length,
      initialDigits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join(''),
      activeTone: document.getElementById('experience')?.dataset.activeTone
    }))()`);
    console.log('Clock check:', clockCheck);
    assert(clockCheck.canvasW > 0 && clockCheck.pillCount === 4 && clockCheck.chapterCount === 4, 'Clock missing elements');
    assert(clockCheck.activeTone === 'mint', 'Initial active era tone should be mint');
    await cdp.captureScreenshot('polished-03-clock-2026.png');

    // Click '25 CavinKare pill
    await cdp.eval('document.querySelector(\'.chrono__pill[data-era="1"]\').click()');
    await new Promise(r => setTimeout(r, 850));
    const clock2025 = await cdp.eval(`(() => ({
      digits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join(''),
      storyCount: document.getElementById('storyCount')?.textContent,
      activeTone: document.getElementById('experience')?.dataset.activeTone,
      ariaSelected: document.querySelector('.chrono__pill[data-era="1"]')?.getAttribute('aria-selected'),
      valueText: document.getElementById('chronoDial')?.getAttribute('aria-valuetext')
    }))()`);
    assert(clock2025.digits === '2025' && clock2025.storyCount === '02', 'Clock did not wind to 2025');
    assert(clock2025.activeTone === 'coral' && clock2025.ariaSelected === 'true', 'Active chapter tone or aria-selected did not update');
    assert(clock2025.valueText && clock2025.valueText.includes('2025'), 'Slider aria-valuetext did not update');
    await cdp.captureScreenshot('polished-04-clock-2025.png');

    // 3. Credentials: Skill filter + active context note + filter resets hidden active chip + Cert copy
    await cdp.eval('document.getElementById("credentials").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 650));

    await cdp.eval('document.querySelector(".skill-chip").click()');
    await new Promise(r => setTimeout(r, 250));
    assert(await cdp.eval('document.getElementById("skillContext").classList.contains("is-active-note")'), 'Skill context active highlight missing');
    await cdp.captureScreenshot('polished-05-credentials.png');

    await cdp.eval('document.querySelector(\'[data-skill-filter="operations"]\').click()');
    await new Promise(r => setTimeout(r, 300));
    assert(!(await cdp.eval('document.getElementById("skillContext").classList.contains("is-active-note")')), 'Stale skill context remained active after filtering group away');
    await cdp.eval('document.querySelector(\'[data-skill-filter="all"]\').click()');
    await new Promise(r => setTimeout(r, 250));

    // 4. Contact, Copy Icon & Modal (with focus restoration)
    await cdp.eval('document.getElementById("contact").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 650));
    const copyBox = await cdp.eval('(() => { const r = document.querySelector(".copy-icon-btn").getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2 }; })()');
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: copyBox.x, y: copyBox.y, button: 'left', clickCount: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: copyBox.x, y: copyBox.y, button: 'left', clickCount: 1 });
    await new Promise(r => setTimeout(r, 250));
    assert(await cdp.eval('document.querySelector(".copy-icon-btn").classList.contains("is-copied")'), 'Copy icon did not toggle .is-copied');
    await cdp.captureScreenshot('polished-06-contact.png');
    await cdp.eval('document.getElementById("toast").hidden = true');

    await cdp.eval('(() => { const btn = document.querySelector(\'[data-open-contact]\'); btn.focus(); btn.click(); })()');
    await new Promise(r => setTimeout(r, 350));
    assert(await cdp.eval('document.getElementById("contactModal").open'), 'Contact modal failed to open');
    await cdp.captureScreenshot('polished-07-modal.png');
    await cdp.eval('document.getElementById("contactModalClose").click()');
    await new Promise(r => setTimeout(r, 150));
    assert(await cdp.eval('document.activeElement === document.querySelector(\'[data-open-contact]\')'), 'Focus did not return after closing contact modal');

    // 5. Tablet Viewport Check (768x1024)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 768,
      height: 1024,
      deviceScaleFactor: 2,
      mobile: true
    });
    await cdp.eval('window.scrollTo(0, 0)');
    await new Promise(r => setTimeout(r, 350));
    assert(!(await cdp.eval('document.documentElement.scrollWidth > window.innerWidth')), 'Tablet horizontal overflow detected');

    // 6. Mobile Viewport (390x844)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await cdp.eval('window.scrollTo(0, 0)');
    await new Promise(r => setTimeout(r, 450));
    assert(!(await cdp.eval('document.documentElement.scrollWidth > window.innerWidth')), 'Mobile horizontal overflow detected');
    await cdp.captureScreenshot('polished-08-mobile-hero.png');

    await cdp.eval('document.getElementById("experience").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 450));
    await cdp.captureScreenshot('polished-11-mobile-clock.png');

    await cdp.eval('document.getElementById("credentials").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 450));
    await cdp.captureScreenshot('polished-09-mobile-credentials.png');

    await cdp.eval('document.getElementById("menuBtn").click()');
    await new Promise(r => setTimeout(r, 300));
    assert(await cdp.eval('!document.getElementById("mobileNav").hidden'), 'Mobile drawer failed to open');
    await cdp.captureScreenshot('polished-10-mobile-drawer.png');
    await cdp.eval('document.getElementById("mobileNavClose").click()');

    assert(cdp.errors.length === 0, `Runtime errors captured: ${cdp.errors.join('; ')}`);

    cdp.close();
    console.log('ALL FINAL POLISHED CHECKS PASSED');
  } finally {
    if (chromeProc && !chromeProc.killed) chromeProc.kill('SIGKILL');
    try { fs.rmSync(tmpUserDataDir, { recursive: true, force: true }); } catch {}
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
