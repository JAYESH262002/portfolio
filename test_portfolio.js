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
      throw new Error(`Eval exception: ${res.exceptionDetails.text} ${res.exceptionDetails.exception?.description || ''}`);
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

    await cdp.eval(`new Promise((resolve) => {
      const deadline = Date.now() + 4500;
      const check = () => {
        const loaded = !!document.body?.classList?.contains('is-loaded');
        const nums = Array.from(document.querySelectorAll('.proof-cell__num')).map(el => el.textContent.trim());
        if ((loaded && nums[0] === '~₹60,000' && nums[1] === '~50/day') || Date.now() > deadline) {
          setTimeout(resolve, 250);
        } else {
          setTimeout(check, 80);
        }
      };
      check();
    })`);

    // 1. Hero + Seamless Natural Portrait + Proof Strip Verification
    const heroCheck = await cdp.eval(`(() => {
      const img = document.querySelector('.portrait-stage__img');
      const stage = document.getElementById('portraitCard');
      const bgFx = document.getElementById('heroBgFx');
      const hasOnlySolar = /only\\s*solar/i.test(document.documentElement.innerHTML);
      const hasPandasCert = /Data Analysis with Python and Pandas/i.test(document.body.innerText);
      const proofNums = Array.from(document.querySelectorAll('.proof-cell__num')).map(el => el.textContent.trim());
      return {
        mode: document.documentElement.dataset.mode,
        loaded: document.body.classList.contains('is-loaded'),
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        hasPortraitBorder: stage ? getComputedStyle(stage).borderTopStyle !== 'none' : true,
        hasPortraitFx: !!(document.getElementById('portraitCanvas') || document.querySelector('.cal-bracket')),
        imgLoaded: !!(img && img.complete && img.naturalWidth > 0),
        heroBgFxW: bgFx?.width || 0,
        proofCount: document.querySelectorAll('.proof-cell').length,
        proofNums,
        istTime: document.getElementById('istTime')?.textContent,
        roleWord: document.getElementById('roleTickerWord')?.textContent,
        hasOnlySolar,
        hasPandasCert
      };
    })()`);
    console.log('Hero & Portrait check:', heroCheck);
    assert(heroCheck.mode === 'light' && heroCheck.loaded, 'Light mode or load animation failed');
    assert(!heroCheck.overflowX, 'Horizontal overflow on desktop');
    assert(!heroCheck.hasPortraitBorder && !heroCheck.hasPortraitFx && heroCheck.imgLoaded && heroCheck.heroBgFxW > 0, 'Seamless portrait or hero ambient canvas check failed');
    assert(!heroCheck.hasOnlySolar, 'Only Solar text still present in DOM');
    assert(heroCheck.hasPandasCert, 'December LinkedIn Learning certificate missing');
    assert(heroCheck.proofCount === 4, 'Editorial proof strip should have 4 cells');
    assert(heroCheck.proofNums[0] === '~₹60,000' && heroCheck.proofNums[1] === '~50/day', `Proof numbers did not settle cleanly: ${heroCheck.proofNums.join(', ')}`);
    assert(heroCheck.istTime && heroCheck.istTime !== '--:--', 'IST clock not running');

    // Capture resting hero cleanly and verify scroll view
    await cdp.captureScreenshot('polished-01-light-hero.png');
    await cdp.eval('window.scrollTo({ top: 280, behavior: "instant" })');
    await new Promise(r => setTimeout(r, 320));
    await cdp.captureScreenshot('polished-12-hero-dispersion.png');
    await cdp.eval('window.scrollTo({ top: 0, behavior: "instant" })');
    await new Promise(r => setTimeout(r, 250));

    // Light-by-default & Theme Lifecycle checks:
    await cdp.send('Page.reload', { ignoreCache: false });
    await new Promise(r => setTimeout(r, 700));
    const afterDefaultReload = await cdp.eval('document.documentElement.dataset.mode');
    assert(afterDefaultReload === 'light', 'Reloading default light mode switched theme unexpectedly');

    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 450));
    assert((await cdp.eval('document.documentElement.dataset.mode')) === 'dark', 'Dark mode switch failed');
    const darkIconCheck = await cdp.eval(`(() => ({
      moonDisplay: getComputedStyle(document.querySelector('.theme-moon')).display,
      sunDisplay: getComputedStyle(document.querySelector('.theme-sun')).display
    }))()`);
    assert(darkIconCheck.moonDisplay === 'none' && darkIconCheck.sunDisplay !== 'none', 'Theme icon did not switch to sun in dark mode');
    await cdp.captureScreenshot('polished-02-dark-hero.png');

    await cdp.send('Page.reload', { ignoreCache: false });
    await new Promise(r => setTimeout(r, 700));
    const afterDarkReload = await cdp.eval('document.documentElement.dataset.mode');
    assert(afterDarkReload === 'dark', 'Manual dark mode reverted to light on page reload');

    await cdp.send('Page.navigate', { url: htmlUrl });
    await new Promise(r => setTimeout(r, 900));
    const afterReopenUrl = await cdp.eval('document.documentElement.dataset.mode');
    const reopenNavType = await cdp.eval('performance.getEntriesByType("navigation")[0]?.type');
    console.log('Reopen URL debug:', { afterReopenUrl, reopenNavType });
    assert(afterReopenUrl === 'light', 'Re-opening URL did not start in light mode');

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

    // 1b. Perspective & Approach section: structured lens panels, tabs, and accordion
    await cdp.eval('document.getElementById("approach").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 500));
    await cdp.eval('document.querySelector(\'[data-perspective="1"]\').click()');
    await new Promise(r => setTimeout(r, 300));
    await cdp.eval('document.querySelector(\'[data-acc-index="1"] .acc-trigger\').click()');
    await new Promise(r => setTimeout(r, 300));
    const approachCheck = await cdp.eval(`(() => {
      const nodes = Array.from(document.querySelectorAll('[data-lens-panel="1"] .lens-node'));
      const heights = nodes.map(n => Math.round(n.getBoundingClientRect().height));
      return {
        shape: document.getElementById('perspectiveShapeLabel')?.textContent,
        lensPanelVisible: !document.querySelector('[data-lens-panel="1"]')?.hidden,
        accOpen: document.querySelector('[data-acc-index="1"]')?.classList.contains('is-open'),
        equalNodeHeights: heights.length === 3 && Math.max(...heights) - Math.min(...heights) <= 1
      };
    })()`);
    console.log('Approach check:', approachCheck);
    assert(approachCheck.lensPanelVisible && approachCheck.shape === 'Campus Commerce' && approachCheck.accOpen, 'Perspective showcase or accordion failed');
    assert(approachCheck.equalNodeHeights, 'Approach lens flow node heights were uneven');
    await cdp.captureScreenshot('polished-13-approach.png');

    // 2. Chronometer Dial & Header Scrolled Elevation
    await cdp.eval('document.getElementById("experience").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 700));
    const isScrolled = await cdp.eval('document.getElementById("siteHeader").classList.contains("is-scrolled")');
    assert(isScrolled, 'Header did not gain .is-scrolled class');

    const clockCheck = await cdp.eval(`(() => ({
      canvasW: document.getElementById('chronoCanvas')?.width || 0,
      pillCount: document.querySelectorAll('.chrono__pill').length,
      chapterCount: document.querySelectorAll('.ch').length,
      hasScrubHint: !!document.querySelector('.chrono__scrub-hint') || /DRAG BEZEL OR CLICK/i.test(document.getElementById('chronoDial')?.innerText || ''),
      initialDigits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join('')
    }))()`);
    console.log('Clock check:', clockCheck);
    assert(clockCheck.canvasW > 0 && clockCheck.pillCount === 3 && clockCheck.chapterCount === 3 && !clockCheck.hasScrubHint, 'Clock elements invalid or scrub hint still present');
    await cdp.captureScreenshot('polished-03-clock-2026.png');

    await cdp.eval('document.querySelector(\'.chrono__pill[data-era="1"]\').click()');
    await new Promise(r => setTimeout(r, 950));
    const clock2025 = await cdp.eval(`(() => ({
      digits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join(''),
      storyCount: document.getElementById('storyCount')?.textContent,
      ariaSelected: document.querySelector('.chrono__pill[data-era="1"]')?.getAttribute('aria-selected'),
      valueText: document.getElementById('chronoDial')?.getAttribute('aria-valuetext'),
      clearsHeader: document.getElementById('ch-1').getBoundingClientRect().top > document.querySelector('.hdr__bar').getBoundingClientRect().bottom + 12
    }))()`);
    assert(clock2025.digits === '2025' && clock2025.storyCount === '02', 'Clock did not wind to 2025');
    assert(clock2025.ariaSelected === 'true', 'Active chapter pill aria-selected did not update');
    assert(clock2025.valueText && clock2025.valueText.includes('2025'), 'Slider aria-valuetext did not update');
    assert(clock2025.clearsHeader, 'Selected CavinKare chapter card clipped beneath floating header');
    await cdp.captureScreenshot('polished-04-clock-2025.png');

    await cdp.eval('document.querySelector(\'.chrono__pill[data-era="2"]\').click()');
    await new Promise(r => setTimeout(r, 950));
    const clock2024 = await cdp.eval(`(() => ({
      digits: Array.from(document.querySelectorAll('.story__yr .dg__c')).map(c => c.style.getPropertyValue('--d')).join(''),
      storyCount: document.getElementById('storyCount')?.textContent,
      ariaSelected: document.querySelector('.chrono__pill[data-era="2"]')?.getAttribute('aria-selected')
    }))()`);
    assert(clock2024.digits === '2024' && clock2024.storyCount === '03' && clock2024.ariaSelected === 'true', 'Clock did not wind cleanly to 2024 LPU chapter');
    await cdp.captureScreenshot('polished-04b-clock-2024.png');

    // 3. Credentials: Skill filter + active context note + filter resets hidden active chip + Cert copy
    await cdp.eval('document.getElementById("credentials").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 650));

    await cdp.eval('document.querySelector(".skill-chip").click()');
    await new Promise(r => setTimeout(r, 250));
    assert(await cdp.eval('document.getElementById("skillContext").classList.contains("is-active-note")'), 'Skill context active highlight missing');
    await cdp.captureScreenshot('polished-05-credentials.png');

    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 350));
    await cdp.captureScreenshot('polished-05b-dark-credentials.png');
    await cdp.eval('document.getElementById("themeToggleBtn").click()');
    await new Promise(r => setTimeout(r, 300));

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
    assert(await cdp.eval('!document.getElementById("printBtn") && /Download Resume/i.test(document.getElementById("downloadResumeBtn")?.innerText || "")'), 'Download Resume button did not replace Print button');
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

    // 5. Compact Desktop (960px & 1024px) + Tablet Viewport Check (768x1024)
    for (const width of [960, 1024]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width,
        height: 900,
        deviceScaleFactor: 2,
        mobile: false
      });
      await cdp.eval('window.scrollTo(0, 0)');
      await new Promise(r => setTimeout(r, 250));
      const compactHdr = await cdp.eval(`(() => {
        const bar = document.querySelector('.hdr__bar').getBoundingClientRect();
        const brand = document.querySelector('.brand').getBoundingClientRect();
        const nav = document.querySelector('.nav').getBoundingClientRect();
        const tools = document.querySelector('.hdr__tools').getBoundingClientRect();
        return {
          width: window.innerWidth,
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          fitsBar: brand.right < nav.left && nav.right < tools.left && tools.right <= bar.right + 1
        };
      })()`);
      assert(!compactHdr.overflowX && compactHdr.fitsBar, `Header layout collision or overflow at ${width}px: ${JSON.stringify(compactHdr)}`);
    }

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

    await cdp.eval('window.scrollTo({ top: 520, behavior: "instant" })');
    await new Promise(r => setTimeout(r, 300));
    await cdp.captureScreenshot('polished-08b-mobile-proof.png');

    await cdp.eval('document.getElementById("experience").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 450));
    const mobileChBoundsOk = await cdp.eval(`(() => {
      const cards = Array.from(document.querySelectorAll('.ch'));
      return cards.every(c => c.getBoundingClientRect().right <= window.innerWidth - 10);
    })()`);
    assert(mobileChBoundsOk, 'Mobile experience chapter card clips past viewport width');
    await cdp.captureScreenshot('polished-11-mobile-clock.png');

    await cdp.eval('document.getElementById("credentials").scrollIntoView({ behavior: "instant" })');
    await new Promise(r => setTimeout(r, 450));
    const mobileFilterSingleRow = await cdp.eval(`(() => {
      const tops = Array.from(document.querySelectorAll('.filter-btn')).map(b => Math.round(b.getBoundingClientRect().top));
      return Math.max(...tops) - Math.min(...tops) < 4;
    })()`);
    assert(mobileFilterSingleRow, 'Mobile skill filter buttons wrapped onto multiple lines');
    await cdp.captureScreenshot('polished-09-mobile-credentials.png');

    await cdp.eval('document.getElementById("menuBtn").click()');
    await new Promise(r => setTimeout(r, 300));
    assert(await cdp.eval('!document.getElementById("mobileNav").hidden'), 'Mobile drawer failed to open');
    await cdp.captureScreenshot('polished-10-mobile-drawer.png');
    await cdp.eval('document.getElementById("mobileNavClose").click()');

    assert(cdp.errors.length === 0, `Runtime errors captured: ${cdp.errors.join('; ')}`);

    // 7. Dynamic Resume Folder Download Verification (Serverless handler + HTTP directory listing in Chrome)
    const resumeApiHandler = require('./api/resume.js');
    const mockRes = () => {
      const state = { statusCode: 200, headers: {}, body: null };
      const res = {
        setHeader(k, v) { state.headers[k.toLowerCase()] = v; },
        status(code) { state.statusCode = code; return res; },
        json(obj) { state.body = JSON.stringify(obj); return res; },
        send(buf) { state.body = buf; return res; },
        end() { return res; }
      };
      return { state, res };
    };

    const actualResumeFiles = fs.readdirSync(path.join(projectDir, 'resume')).filter(f => !f.startsWith('.'));
    assert(actualResumeFiles.length > 0, 'No resume file found in resume/ folder');
    const expectedResumeName = actualResumeFiles[0];

    const metaCall = mockRes();
    resumeApiHandler({ method: 'GET', query: { meta: '1' } }, metaCall.res);
    const metaJson = JSON.parse(metaCall.state.body);
    assert(metaJson.found === true && metaJson.file === expectedResumeName, `api/resume meta failed: ${metaCall.state.body}`);

    const dlCall = mockRes();
    resumeApiHandler({ method: 'GET', query: {} }, dlCall.res);
    assert(dlCall.state.statusCode === 200 && /attachment;/.test(dlCall.state.headers['content-disposition']) && Buffer.isBuffer(dlCall.state.body) && dlCall.state.body.slice(0, 5).toString() === '%PDF-', 'api/resume file response invalid');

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
        return res.end('<ul><li><a href="../">Parent Directory</a></li><li><a href=".DS_Store">.DS_Store</a></li><li><a href="Arbitrary-Candidate-CV.pdf">Arbitrary-Candidate-CV.pdf</a></li></ul>');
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
      const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
      res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
      return res.end(fs.readFileSync(fullPath));
    });

    try {
      await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
      const port = server.address().port;
      await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: tmpDownloadDir });
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html#contact` });
      await cdp.eval(`new Promise((resolve) => {
        const deadline = Date.now() + 5000;
        const waitReady = () => {
          const ok = window.location.protocol === 'http:' && document.body?.classList?.contains('is-loaded') && !!document.getElementById('downloadResumeBtn');
          if (ok || Date.now() > deadline) setTimeout(resolve, 150);
          else setTimeout(waitReady, 80);
        };
        waitReady();
      })`);
      await cdp.eval('document.getElementById("downloadResumeBtn").click()');

      const expectedDownload = path.join(tmpDownloadDir, 'Arbitrary-Candidate-CV.pdf');
      for (let i = 0; i < 30; i++) {
        if (fs.existsSync(expectedDownload) && fs.statSync(expectedDownload).size === samplePdfBytes.length) break;
        await new Promise(r => setTimeout(r, 100));
      }
      assert(fs.existsSync(expectedDownload) && fs.statSync(expectedDownload).size === samplePdfBytes.length, 'Dynamic resume download from resume/ folder failed');
      console.log('Dynamic resume download verified: Arbitrary-Candidate-CV.pdf');
    } finally {
      server.close();
      try { fs.rmSync(tmpDownloadDir, { recursive: true, force: true }); } catch {}
    }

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
