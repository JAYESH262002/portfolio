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

    // 1. Hero + No Circle Portrait Verification
    const heroCheck = await cdp.eval(`(() => ({
      mode: document.documentElement.dataset.mode,
      loaded: document.body.classList.contains('is-loaded'),
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      hasRing: !!document.querySelector('.portrait-card__ring'),
      clipPath: getComputedStyle(document.querySelector('.portrait-card__img--color')).clipPath,
      istTime: document.getElementById('istTime')?.textContent
    }))()`);
    console.log('Hero & Portrait check:', heroCheck);
    assert(heroCheck.mode === 'light' && heroCheck.loaded, 'Light mode or load animation failed');
    assert(!heroCheck.overflowX, 'Horizontal overflow on desktop');
    assert(!heroCheck.hasRing && heroCheck.clipPath === 'none', 'Circle ring or clip-path still present on portrait');
    assert(heroCheck.istTime && heroCheck.istTime !== '--:--', 'IST clock not running');

    // Hover portrait via real mouse pointermove (Input.dispatchMouseEvent) to verify no circle appears
    const pBox = await cdp.eval('(() => { const r = document.getElementById("portraitCard").getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2 }; })()');
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pBox.x, y: pBox.y });
    await new Promise(r => setTimeout(r, 500));
    const colorOpacityHover = await cdp.eval('getComputedStyle(document.querySelector(".portrait-card__img--color")).opacity');
    assert(colorOpacityHover === '1', `Expected full color opacity 1 on hover, got ${colorOpacityHover}`);
    await cdp.captureScreenshot('final-01-light-hero-hover.png');

    // Dark mode check
    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 450));
    assert((await cdp.eval('document.documentElement.dataset.mode')) === 'dark', 'Dark mode switch failed');
    await cdp.captureScreenshot('final-02-dark-hero.png');
    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 450));

    // 2. Original Clock Animation Verification
    await cdp.eval('document.getElementById("experience").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 700));

    const clockCheck = await cdp.eval(`(() => ({
      canvasW: document.getElementById('chronoCanvas')?.width || 0,
      pillCount: document.querySelectorAll('.chrono__pill').length,
      chapterCount: document.querySelectorAll('.ch').length,
      initialDigits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join('')
    }))()`);
    console.log('Original clock check:', clockCheck);
    assert(clockCheck.canvasW > 0 && clockCheck.pillCount === 4 && clockCheck.chapterCount === 4, 'Clock canvas or chapters missing');
    assert(clockCheck.initialDigits === '2026', `Expected initial year 2026, got ${clockCheck.initialDigits}`);
    await cdp.captureScreenshot('final-03-clock-2026.png');

    // Click '25 CavinKare pill to wind clock to 2025
    await cdp.eval('document.querySelector(\'.chrono__pill[data-era="1"]\').click()');
    await new Promise(r => setTimeout(r, 800));
    const clock2025 = await cdp.eval(`(() => ({
      digits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join(''),
      eraTitle: document.getElementById('chronoEraTitle')?.textContent,
      storyCount: document.getElementById('storyCount')?.textContent
    }))()`);
    console.log('Clock after era 1 click:', clock2025);
    assert(clock2025.digits === '2025' && clock2025.storyCount === '02', 'Clock did not wind to 2025 / 02');
    await cdp.captureScreenshot('final-04-clock-2025.png');

    // 3. Credentials & Contact
    await cdp.eval('document.getElementById("credentials").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 700));
    await cdp.captureScreenshot('final-05-credentials.png');

    await cdp.eval('document.getElementById("contact").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 700));
    const copyBtns = await cdp.eval('document.querySelectorAll(".copy-icon-btn").length');
    assert(copyBtns === 2, `Expected 2 copy icon buttons in contact grid, got ${copyBtns}`);
    const copyBox = await cdp.eval('(() => { const r = document.querySelector(".copy-icon-btn").getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2 }; })()');
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: copyBox.x, y: copyBox.y, button: 'left', clickCount: 1 });
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: copyBox.x, y: copyBox.y, button: 'left', clickCount: 1 });
    await new Promise(r => setTimeout(r, 250));
    const copyState = await cdp.eval(`(() => ({
      isCopied: document.querySelector(".copy-icon-btn").classList.contains("is-copied"),
      toastText: document.getElementById("toastText")?.textContent
    }))()`);
    console.log('Copy icon click check:', copyState);
    assert(copyState.isCopied && copyState.toastText === 'Email copied', 'Copy icon click failed');
    await cdp.captureScreenshot('final-06-contact.png');
    await cdp.eval('document.getElementById("toast").hidden = true');

    // 4. Mobile Viewport (390x844)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await cdp.eval('window.scrollTo(0, 0)');
    await new Promise(r => setTimeout(r, 450));
    assert(!(await cdp.eval('document.documentElement.scrollWidth > window.innerWidth')), 'Mobile horizontal overflow detected');
    await cdp.captureScreenshot('final-07-mobile-hero.png');

    await cdp.eval('document.getElementById("experience").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 500));
    await cdp.captureScreenshot('final-08-mobile-clock.png');

    assert(cdp.errors.length === 0, `Runtime errors captured: ${cdp.errors.join('; ')}`);

    cdp.close();
    console.log('ALL FINAL CLOCK & PORTRAIT CHECKS PASSED');
  } finally {
    if (chromeProc && !chromeProc.killed) chromeProc.kill('SIGKILL');
    try { fs.rmSync(tmpUserDataDir, { recursive: true, force: true }); } catch {}
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
