(() => {
  'use strict';

  const root = document.documentElement;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  /* ---------------- Toast ---------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    const text = $('#toastText');
    if (!toast || !text) return;
    text.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  /* ---------------- Clipboard Helper ---------------- */
  function fallbackCopy(value) {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  async function copyText(value, label) {
    if (navigator.clipboard && window.isSecureContext && window.location.protocol !== 'file:') {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label || 'Value'} copied`);
        return true;
      } catch {
        /* fallback below */
      }
    }

    try {
      if (fallbackCopy(value)) {
        showToast(`${label || 'Value'} copied`);
        return true;
      }
    } catch {
      /* ignore */
    }
    showToast(`Copy: ${value}`);
    return false;
  }

  /* ---------------- FLIP Layout Helper ---------------- */
  function animateFlip(elements, mutateDom) {
    if (reducedMotion || typeof elements[0]?.getBoundingClientRect !== 'function') {
      mutateDom();
      return;
    }

    const first = new Map();
    elements.forEach((el) => {
      if (!el.hidden) first.set(el, el.getBoundingClientRect());
    });

    mutateDom();

    elements.forEach((el) => {
      if (el.hidden) return;
      const last = el.getBoundingClientRect();
      const prev = first.get(el);

      if (!prev) {
        el.animate(
          [
            { opacity: 0, transform: 'translateY(12px) scale(0.98)' },
            { opacity: 1, transform: 'none' }
          ],
          { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        return;
      }

      const dx = prev.left - last.left;
      const dy = prev.top - last.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: 'none' }
          ],
          { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    });
  }

  /* ---------------- Minimal Kinetic Dot-Field Canvas ---------------- */
  function initBackgroundField() {
    const canvas = $('#bgField');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    const ripples = [];
    const pointer = { x: -9999, y: -9999, active: false };
    const spacing = 42;

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;
      for (let x = offsetX; x <= width; x += spacing) {
        for (let y = offsetY; y <= height; y += spacing) {
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea, dialog, .portrait-stage, .perspective-canvas-wrap')) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 0, alpha: 0.45 });
    });

    window.addEventListener('resize', buildGrid);
    buildGrid();

    const tick = () => {
      const isDark = root.dataset.mode === 'dark';
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 7.5;
        rp.alpha *= 0.955;
        if (rp.alpha < 0.02 || rp.r > 420) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(255, 120, 73, ${rp.alpha * 0.42})`
          : `rgba(240, 78, 35, ${rp.alpha * 0.3})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      const radius = 135;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let fx = 0;
        let fy = 0;
        let proximity = 0;

        if (pointer.active) {
          const dx = d.bx - pointer.x;
          const dy = d.by - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * 10;
            proximity = 1 - dist / radius;
            fx += (dx / dist) * force;
            fy += (dy / dist) * force;
          }
        }

        for (let j = 0; j < ripples.length; j++) {
          const rp = ripples[j];
          const dx = d.bx - rp.x;
          const dy = d.by - rp.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.abs(dist - rp.r);
          if (band < 36 && dist > 0.1) {
            const push = (1 - band / 36) * 9 * rp.alpha;
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
            proximity = Math.max(proximity, (1 - band / 36) * rp.alpha);
          }
        }

        d.vx = (d.vx + (d.bx + fx - d.x) * 0.14) * 0.78;
        d.vy = (d.vy + (d.by + fy - d.y) * 0.14) * 0.78;
        d.x += d.vx;
        d.y += d.vy;

        const baseAlpha = isDark ? 0.12 : 0.14;
        const alpha = baseAlpha + proximity * 0.42;
        const size = 1.15 + proximity * 1.4;

        ctx.fillStyle = proximity > 0.15
          ? (isDark ? `rgba(255, 120, 73, ${alpha})` : `rgba(240, 78, 35, ${alpha})`)
          : (isDark ? `rgba(185, 178, 209, ${baseAlpha})` : `rgba(234, 88, 12, ${baseAlpha})`);

        ctx.beginPath();
        ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = document.hidden ? 0 : requestAnimationFrame(tick);
    };

    let rafId = 0;
    const startLoop = () => {
      if (!rafId && !document.hidden) rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    });

    startLoop();
  }

  /* ---------------- Reveal & Count-Up Choreography ---------------- */
  function initRevealAndCounters() {
    requestAnimationFrame(() => {
      document.body.classList.add('is-loaded');
      $$('.hero .rv').forEach((el) => el.classList.add('is-visible'));
    });

    const targets = $$('.rv');
    if (!reducedMotion && typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );

      targets.forEach((el) => {
        if (!el.closest('.hero')) io.observe(el);
      });
    } else {
      targets.forEach((el) => el.classList.add('is-visible'));
    }

    if (reducedMotion) return;

    $$('[data-count-to]').forEach((el) => {
      const target = Number(el.dataset.countTo || 0);
      const prefix = el.dataset.countPrefix || '';
      const suffix = el.dataset.countSuffix || '';
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(target * eased);
        el.textContent = `${prefix}${current.toLocaleString('en-IN')}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    });
  }

  /* ---------------- Hero Role Ticker ---------------- */
  function initRoleTicker() {
    const btn = $('#roleTicker');
    const wordEl = $('#roleTickerWord');
    if (!btn || !wordEl) return;

    const roles = ['Operations', 'Business Ops', 'Supply Chain', 'Product'];
    let idx = 0;

    const advance = () => {
      idx = (idx + 1) % roles.length;
      if (reducedMotion) {
        wordEl.textContent = roles[idx];
        return;
      }
      wordEl.classList.add('is-swapping');
      setTimeout(() => {
        wordEl.textContent = roles[idx];
        wordEl.classList.remove('is-swapping');
      }, 210);
    };

    let timer = null;
    const restart = () => {
      if (timer) clearInterval(timer);
      timer = !reducedMotion && !document.hidden ? setInterval(advance, 3200) : null;
    };

    document.addEventListener('visibilitychange', restart);
    restart();

    btn.addEventListener('click', () => {
      advance();
      restart();
    });
  }

  /* ---------------- Pointer Spotlight & Magnetic Controls ---------------- */
  function initPointerMicroFX() {
    if (reducedMotion) return;

    $$('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width * 0.5) * 0.16;
        const y = (e.clientY - rect.top - rect.height * 0.5) * 0.18;
        el.style.setProperty('--mag-x', `${x.toFixed(1)}px`);
        el.style.setProperty('--mag-y', `${y.toFixed(1)}px`);
      });

      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    });
  }

  /* ---------------- Top Scroll Progress Hairline & Header Elevation ---------------- */
  function initScrollMotion() {
    const header = $('#siteHeader');
    const update = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      root.style.setProperty('--scroll-p', p.toFixed(4));
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }, { passive: true });

    window.addEventListener('resize', update);
    update();
  }

  /* ---------------- Theme Toggle ---------------- */
  function syncThemeUI() {
    const isDark = root.dataset.mode === 'dark';
    const btn = $('#themeToggleBtn');
    const moon = $('.theme-moon');
    const sun = $('.theme-sun');
    const meta = $('meta[name="theme-color"]');

    if (moon) moon.toggleAttribute('hidden', isDark);
    if (sun) sun.toggleAttribute('hidden', !isDark);
    if (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (meta) {
      meta.setAttribute('content', isDark ? '#141026' : '#FFFBF5');
    }
  }

  const THEME_SESSION_KEY = 'jayesh-theme-session';

  function applyTheme(nextMode) {
    const commit = () => {
      root.dataset.mode = nextMode;
      try {
        sessionStorage.setItem(THEME_SESSION_KEY, nextMode);
      } catch {
        /* ignore storage errors */
      }
      syncThemeUI();
      document.dispatchEvent(new CustomEvent('portfolio:themechange'));
    };

    if (!reducedMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  function initTheme() {
    syncThemeUI();
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) syncThemeUI();
    });
    $('#themeToggleBtn')?.addEventListener('click', () => {
      applyTheme(root.dataset.mode === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------------- Live IST Time-Zone Clock ---------------- */
  function initClock() {
    const timeEl = $('#istTime');
    const mobileEl = $('#mobileIstClock');
    const btn = $('#istClockBtn');

    let use24Hour = false;

    const render = () => {
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: !use24Hour
        }).format(now).replace(/\s?(am|pm)/i, (m) => m.trim().toLowerCase());

        if (timeEl) timeEl.textContent = formatted;
        if (mobileEl) mobileEl.textContent = `${formatted} IST (UTC+5:30)`;
      } catch {
        if (timeEl) timeEl.textContent = 'IST';
      }
    };

    btn?.addEventListener('click', () => {
      use24Hour = !use24Hour;
      render();
      showToast(use24Hour ? 'IST 24-hour format' : 'IST 12-hour format');
    });

    render();
    let clockTimer = document.hidden ? null : setInterval(render, 15000);
    document.addEventListener('visibilitychange', () => {
      if (clockTimer) clearInterval(clockTimer);
      if (document.hidden) {
        clockTimer = null;
      } else {
        render();
        clockTimer = setInterval(render, 15000);
      }
    });
  }

  /* ---------------- Sliding Pill Nav & Sliding Filter Bars ---------------- */
  function moveSlidingPill(track, pill, activeEl) {
    if (!track || !pill || !activeEl || track.offsetParent === null) return;
    const trackRect = track.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    const x = itemRect.left - trackRect.left - track.clientLeft;
    const y = itemRect.top - trackRect.top - track.clientTop;
    pill.style.width = `${itemRect.width}px`;
    pill.style.height = `${itemRect.height}px`;
    pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    pill.style.opacity = '1';
  }

  function bindTablistKeys(tabs) {
    if (!tabs.length) return;
    tabs.forEach((tab, idx) => {
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        next?.focus();
        next?.click();
      });
    });
  }

  function initSlidingBars() {
    const syncAll = () => {
      $$('[data-sliding-bar]').forEach((bar) => {
        const pill = $('.filter-bar__pill', bar);
        const active = $('.filter-btn.active', bar);
        moveSlidingPill(bar, pill, active);
      });
    };

    window.addEventListener('resize', syncAll);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAll);
    }
    requestAnimationFrame(syncAll);
    return syncAll;
  }

  function initNavigation() {
    const track = $('.nav__track');
    const pill = $('#navPill');
    const links = $$('.nav__link');
    const sections = ['overview', 'approach', 'experience', 'credentials', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!links.length || !sections.length) return;

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      let activeId = sections[0].id;

      if (scrollBottom >= docHeight - 24) {
        activeId = sections[sections.length - 1].id;
      } else {
        const probe = window.scrollY + 150;
        for (const sec of sections) {
          if (sec.offsetTop <= probe) {
            activeId = sec.id;
          }
        }
      }

      let activeLink = links[0];
      links.forEach((link) => {
        const isActive = link.dataset.section === activeId;
        link.classList.toggle('active', isActive);
        if (isActive) activeLink = link;
      });
      moveSlidingPill(track, pill, activeLink);
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    }, { passive: true });

    window.addEventListener('resize', () => {
      const active = $('.nav__link.active');
      if (active) moveSlidingPill(track, pill, active);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateActive);
    }
    updateActive();
  }

  /* ---------------- Kinetic Portrait Matrix, Parallax & Scroll Dispersion ---------------- */
  const PORTRAIT_GRID = '................................................................|................................................................|................................................................|................................................................|................................................................|................................................................|................................................................|................................................................|.........................h......................................|........................85766a89................................|.....................5656456655458..............................|....................76566545473324a.............................|...................76424545211122445............................|..................b862111BBABBBBBCF6............................|.................844341BBBAABBBABABCa...........................|.................332BBCBBBCDDGGFDABD4...........................|.................432CDCBBFJJKLLLJGACEh..........................|.................aCCDCCBCGKLLLLLLICC3...........................|.................1EDCDCBCFIKKLMMLKIB6...........................|.................1CCBBBBBEJJKMMLLMM9............................|.................3ACBBBBCJKLIFCDGIC3............................|.................2CCBBBDHLLIIGEDIHF6............................|..................2BBBCDKLJGDIEHJNJ8............................|..................3BBBDDLMMMLJKLLMPd............................|..................4DKIFBLLMNNNNMKNMNd...........................|...................5GFHHJLLLMNMLKAFFc...........................|...................3IGFLGJKKKLMMJKKLb...........................|....................8IGHFGJJJJKKEIEI6...........................|....................3HLJFGHIIIKEBILL2...........................|.....................2KEFFEGGGIEKGCE7...........................|.....................2HHFFEDGFHHKLHH8...........................|......................7JEDCEEFIIGFFG4...........................|.......................9HCBCCCCCDCCB2...........................|.......................8IHCBBBBAAAB1............................|.......................9IHFECBBBBAHA3...........................|......................gKHHHFGEDCEGIKB6d.........................|......................1KIIIHGFEEFHJIBEE53.......................|.....................4BKHIIIHGFGHHJHBCEEF23a....................|....................5ECJIIIIHHGGIHIHBDFEECDF565i................|...................33ECGJIHIIGGHIIIHBD054625343445..............|.................4333DCHKKIIIIIJJKJCCC0001244332446j............|...............532344DCBNMLKKKLLLLJCBB11213232233344............|..............5442433ADDCMNMMMMMMMCCC1112332323233355...........|............a543235000ABBDNNMMMMLLDBB22123222232223433..........|...........444333311211BDDCNNNMMMDAB222233322322223322j.........|..........44333322123311BADCNMMMLCAB1222333332222233234.........|.........j314223223232212CAAGMMMFBB11323223332222222324.........|.........44212332322222221CBALMLCCB223233232323222222246........|........553323223222222222BBBBLJBCB233232222232221221434........|........4333222222222222232BBBCDBC2233233222222211112145........|........32422122122222222322DCBBCC12233232232322201112347.......|.......i332311222122223222232CBCCC22232323222212201122353.......|.......42212212221222223322232221122232222222221201112222.......|.......23222121111221222222221112122223222222212101122123h......|.......233221201111222232222210521222321221111122010112244......|.......321243111211222222322221221222322232221211000112234......|.......221122111211122223222211222121222222212211001112224......|.......3322212111111222222121012232222222113321210011212233.....|.......2221111101111222222111112222112111121222210011222433.....|.......3223332200111222111111112211122211221111210012122222.....|.......3322221100111212111101111121122222211111110110001223e....|.......32122211101112111111112111122222221113222100111212233....';

  function buildPortraitPoints() {
    const rows = PORTRAIT_GRID.split('|');
    const rowCount = rows.length;
    const colCount = rows[0].length;
    const pts = [];

    for (let r = 0; r < rowCount; r++) {
      const row = rows[r];
      for (let c = 0; c < colCount; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        const code = ch.charCodeAt(0);
        const isSkin = code >= 65 && code <= 90;
        const val = isSkin ? code - 65 : parseInt(ch, 36);
        const lum = isNaN(val) ? 0.35 : val / 19;
        const isEdge =
          c === 0 || c === colCount - 1 || r === 0 || r === rowCount - 1 ||
          row[c - 1] === '.' || row[c + 1] === '.' ||
          rows[r - 1][c] === '.' || rows[r + 1][c] === '.';
        const nx = (c + (r % 2) * 0.44) / colCount;
        const ny = (r + 0.5) / rowCount;
        const seed = ((r * 73 + c * 151) % 97) / 97;
        const strata = Math.sin(ny * 24 + seed * 2) * 0.62 + (seed - 0.5) * 0.85;
        const fadeBottom = ny > 0.84 ? Math.max(0.18, 1 - (ny - 0.84) / 0.16) : 1;
        const tailWeight = ny > 0.64 ? Math.min(1, (ny - 0.64) / 0.32) : 0;
        const radDx = nx - 0.5;
        const radDy = ny - 0.44;
        const radLen = Math.hypot(radDx, radDy) || 1;

        pts.push({
          nx,
          ny,
          lum,
          isSkin,
          isEdge,
          seed,
          strata,
          fadeBottom,
          tailWeight,
          rx: radDx / radLen,
          ry: radDy / radLen,
          phase: seed * Math.PI * 2,
          sx: 0,
          sy: 0
        });
      }
    }
    return pts;
  }

  function initPortrait() {
    const hero = $('#overview');
    const stage = $('#portraitCard');
    const img = $('#portraitImg');
    const canvas = $('#portraitCanvas');
    if (!stage) return;

    const particles = buildPortraitPoints();
    const ctx = canvas && !reducedMotion ? canvas.getContext('2d') : null;
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let targetDisp = 0;
    let currentDisp = 0;
    let inView = true;
    let rafId = 0;
    const ptr = { x: -9999, y: -9999, active: false, strength: 0 };
    const sonars = [];

    const layoutPoints = () => {
      if (!canvas || !ctx || !img) return;
      cw = canvas.clientWidth;
      ch = canvas.clientHeight;
      if (!cw || !ch) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const stageW = stage.clientWidth || cw / 1.24;
      const stageH = stage.clientHeight || ch / 1.16;
      const iW = img.clientWidth || stageW * 0.96;
      const iH = img.clientHeight || stageH * 0.96;
      const scale = Math.min(iW / 580, iH / 558);
      const drawW = 580 * scale;
      const drawH = 558 * scale;
      const canvasOriginX = -stageW * 0.12;
      const canvasOriginY = -stageH * 0.06;
      const drawLeft = (stageW - drawW) * 0.5 - canvasOriginX;
      const drawTop = (stageH - drawH) - canvasOriginY;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.sx = drawLeft + p.nx * drawW;
        p.sy = drawTop + p.ny * drawH;
      }
    };

    const syncScrollDispersion = () => {
      if (!hero) return;
      const hHeight = Math.max(320, hero.offsetHeight || 680);
      targetDisp = Math.min(1, Math.max(0, (window.scrollY - 24) / (hHeight * 0.56)));
      stage.style.setProperty('--hero-disp', targetDisp.toFixed(4));
    };

    if (!reducedMotion) {
      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = stage.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;

        stage.style.setProperty('--rx', `${(-dy * 5.2).toFixed(2)}deg`);
        stage.style.setProperty('--ry', `${(dx * 6.2).toFixed(2)}deg`);
        stage.style.setProperty('--px-shift', `${(dx * 7).toFixed(1)}px`);
        stage.style.setProperty('--py-shift', `${(dy * 5).toFixed(1)}px`);
        stage.style.setProperty('--gx', `${(-dx * 14).toFixed(1)}px`);
        stage.style.setProperty('--gy', `${(-dy * 14).toFixed(1)}px`);

        if (canvas) {
          const cRect = canvas.getBoundingClientRect();
          ptr.x = e.clientX - cRect.left;
          ptr.y = e.clientY - cRect.top;
          ptr.active = true;
        }
      });

      stage.addEventListener('pointerleave', () => {
        stage.style.setProperty('--rx', '0deg');
        stage.style.setProperty('--ry', '0deg');
        stage.style.setProperty('--px-shift', '0px');
        stage.style.setProperty('--py-shift', '0px');
        stage.style.setProperty('--gx', '0px');
        stage.style.setProperty('--gy', '0px');
        ptr.active = false;
      });

      stage.addEventListener('click', (e) => {
        if (!canvas) return;
        const cRect = canvas.getBoundingClientRect();
        sonars.push({
          x: e.clientX - cRect.left || cw * 0.5,
          y: e.clientY - cRect.top || ch * 0.45,
          r: 8,
          alpha: 1
        });
      });
    }

    const renderFrame = (now) => {
      rafId = 0;
      if (!ctx || !cw || !inView || document.hidden) return;

      const t = now * 0.001;
      currentDisp += (targetDisp - currentDisp) * 0.14;
      if (Math.abs(targetDisp - currentDisp) < 0.001) currentDisp = targetDisp;
      ptr.strength += ((ptr.active ? 1 : 0) - ptr.strength) * 0.14;

      for (let i = sonars.length - 1; i >= 0; i--) {
        sonars[i].r += 6.2;
        sonars[i].alpha *= 0.945;
        if (sonars[i].alpha < 0.03 || sonars[i].r > cw * 0.95) sonars.splice(i, 1);
      }

      const isDark = root.dataset.mode === 'dark';
      ctx.clearRect(0, 0, cw, ch);

      const dispPow = currentDisp < 0.02 ? 0 : Math.pow(currentDisp, 1.08);
      const dispAlpha = Math.max(0, 1 - Math.max(0, currentDisp - 0.55) / 0.45);
      const buckets = [
        { fill: `rgba(255, 255, 255, ${(0.52 * dispAlpha).toFixed(3)})`, pts: [] },
        { fill: `rgba(255, 255, 255, ${(0.88 * dispAlpha).toFixed(3)})`, pts: [] },
        { fill: isDark ? `rgba(255, 120, 73, ${(0.84 * dispAlpha).toFixed(3)})` : `rgba(232, 70, 27, ${(0.68 * dispAlpha).toFixed(3)})`, pts: [] },
        { fill: isDark ? `rgba(52, 211, 153, ${(0.78 * dispAlpha).toFixed(3)})` : `rgba(4, 120, 87, ${(0.60 * dispAlpha).toFixed(3)})`, pts: [] }
      ];

      const swayScale = 1.0 + dispPow * 8;
      const swayYScale = 0.65 + dispPow * 4;
      const spreadScale = dispPow * cw * 0.34;
      const liftY = dispPow * 34;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const shimmer = Math.sin(t * 1.15 + p.phase);
        let dx = shimmer * swayScale + p.strata * spreadScale;
        let dy = Math.cos(t * 0.95 + p.phase) * swayYScale - liftY;
        let interactEnergy = 0;

        if (ptr.strength > 0.02) {
          const dpx = p.sx - ptr.x;
          const dpy = p.sy - ptr.y;
          const dist = Math.hypot(dpx, dpy);
          if (dist < 108 && dist > 0.5) {
            const k = (1 - dist / 108) * ptr.strength;
            dx += (dpx / dist) * k * 15;
            dy += (dpy / dist) * k * 15;
            interactEnergy = Math.max(interactEnergy, k);
          }
        }

        for (let s = 0; s < sonars.length; s++) {
          const sn = sonars[s];
          const dpx = p.sx - sn.x;
          const dpy = p.sy - sn.y;
          const dist = Math.hypot(dpx, dpy);
          const band = Math.abs(dist - sn.r);
          if (band < 26 && dist > 0.5) {
            const k = (1 - band / 26) * sn.alpha;
            dx += (dpx / dist) * k * 14;
            dy += (dpy / dist) * k * 14;
            interactEnergy = Math.max(interactEnergy, k);
          }
        }

        // At rest: protect face/jaw/V-neck skin (p.isSkin), emit soft white dots
        // around the outer contour of head/face/shoulders AND along lower shirt fade!
        if (dispPow < 0.05) {
          if (p.isSkin) continue;
          const onLowerShirt = p.ny > 0.64;
          const onOuterContour = p.isEdge;
          if (!onLowerShirt && !onOuterContour && interactEnergy < 0.28) continue;
        }

        if (!p.isSkin && p.isEdge && dispPow < 0.25) {
          const baseEmit = p.ny <= 0.56 ? (6 + p.seed * 8) : (2 + p.seed * 4);
          const emit = (baseEmit + 3 * (0.5 + 0.5 * shimmer) + interactEnergy * 14) * (1 - dispPow * 3);
          dx += p.rx * Math.max(0, emit);
          dy += p.ry * Math.max(0, emit);
        }

        const x = p.sx + dx;
        const y = p.sy + dy;
        const energy = Math.max(dispPow * 0.98, interactEnergy * 0.95);
        const endBoost = p.tailWeight * 0.55;
        const baseRadius = 0.78 + p.lum * 0.62 + endBoost + (p.isEdge && p.ny <= 0.56 ? 0.35 : 0);
        const rad = Math.max(0.5, (baseRadius + energy * 0.85) * p.fadeBottom);
        if (rad < 0.35) continue;

        let bIdx = 0;
        if (dispPow > 0.08 && energy > 0.3) {
          bIdx = p.seed > 0.7 ? 3 : 2;
        } else if (interactEnergy > 0.45 && p.tailWeight > 0.2) {
          bIdx = p.seed > 0.7 ? 3 : 2;
        } else if (p.tailWeight > 0.35 || p.isEdge) {
          bIdx = 1;
        }

        buckets[bIdx].pts.push(x, y, rad);

        // Second subtle outer frosted halo dot around head & shoulders at rest
        if (dispPow < 0.05 && p.isEdge && p.ny < 0.75 && p.seed > 0.38) {
          const outerX = x + p.rx * (6 + p.seed * 9);
          const outerY = y + p.ry * (6 + p.seed * 9);
          buckets[0].pts.push(outerX, outerY, 0.95 + p.seed * 0.65);
        }
      }

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b].pts;
        if (!list.length) continue;
        ctx.fillStyle = buckets[b].fill;
        ctx.beginPath();
        for (let k = 0; k < list.length; k += 3) {
          const px = list[k];
          const py = list[k + 1];
          const pr = list[k + 2];
          ctx.moveTo(px + pr, py);
          ctx.arc(px, py, pr, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (ctx && inView && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('scroll', () => {
      syncScrollDispersion();
      startLoop();
    }, { passive: true });
    window.addEventListener('resize', () => {
      layoutPoints();
      syncScrollDispersion();
    });

    if (typeof IntersectionObserver === 'function' && hero) {
      const io = new IntersectionObserver((entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) startLoop();
        else stopLoop();
      }, { threshold: 0.01 });
      io.observe(hero);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    if (img && img.complete) layoutPoints();
    else img?.addEventListener('load', layoutPoints, { once: true });
    layoutPoints();
    syncScrollDispersion();
    startLoop();
  }

  /* ---------------- Three-Lens Morphing Particle Canvas & Accordion (#approach) ---------------- */
  function initPerspectiveShowcase() {
    const section = $('#approach');
    const canvas = $('#perspectiveCanvas');
    const wrap = $('#perspectiveWrap');
    const card = $('#perspectiveCard');
    const tabs = $$('[data-perspective]');
    const titleEl = $('#perspectiveTitle');
    const textEl = $('#perspectiveText');
    const idxEl = $('#perspectiveIndex');
    const shapeEl = $('#perspectiveShapeLabel');
    const copyBox = $('#perspectiveCopy');
    const accItems = $$('.acc-item');

    // Interactive How-I-Work Accordion
    accItems.forEach((item) => {
      const trigger = $('.acc-trigger', item);
      const panel = $('.acc-panel', item);
      if (!trigger || !panel) return;
      trigger.addEventListener('click', () => {
        const opening = !item.classList.contains('is-open');
        accItems.forEach((other) => {
          const otherTrig = $('.acc-trigger', other);
          const otherPanel = $('.acc-panel', other);
          other.classList.remove('is-open');
          if (otherTrig) otherTrig.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        });
        if (opening) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });

    const modes = [
      {
        tone: 'coral',
        shape: 'Route Wave',
        title: 'Disciplined territory execution.',
        text: 'Structured route planning across six beats and ~300 outlets—keeping replenishment timely, shelf visibility high, and sales targets tracked daily.'
      },
      {
        tone: 'mint',
        shape: 'Outreach Ripples',
        title: 'Hands-on commercial launch.',
        text: 'Built Only Solar pricing and go-to-market plans for direct and shop sales, and generated ~₹60,000 through Bloom including custom notebooks and seed pens for Vision NXT 2026.'
      },
      {
        tone: 'indigo',
        shape: 'Connected Systems',
        title: 'Engineering meets operations.',
        text: 'Combining BTech Computer Science foundations and MBA Operations study at LPU with SQL, Microsoft Excel, and Power BI workflows.'
      }
    ];

    let activeMode = 0;
    const sw = { x: 1, y: 0, z: 0 };

    const setMode = (idx) => {
      activeMode = idx;
      const m = modes[idx] || modes[0];
      if (card) card.dataset.perspectiveTone = m.tone;
      tabs.forEach((t, i) => {
        const on = i === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      if (idxEl) idxEl.textContent = String(idx + 1).padStart(2, '0');
      if (shapeEl) shapeEl.textContent = m.shape;
      if (copyBox && titleEl && textEl) {
        if (reducedMotion) {
          titleEl.textContent = m.title;
          textEl.textContent = m.text;
        } else {
          copyBox.classList.add('is-swapping');
          setTimeout(() => {
            titleEl.textContent = m.title;
            textEl.textContent = m.text;
            copyBox.classList.remove('is-swapping');
          }, 140);
        }
      }
      startLoop();
    };

    tabs.forEach((tab, idx) => tab.addEventListener('click', () => setMode(idx)));
    bindTablistKeys(tabs);

    const ctx = canvas ? canvas.getContext('2d') : null;
    if (!canvas || !ctx) return;

    const cols = 26;
    const rows = 14;
    const total = cols * rows;
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const gx = (i % cols) / (cols - 1) - 0.5;
      const gy = Math.floor(i / cols) / (rows - 1) - 0.5;
      const t = i / total;
      const ringIdx = i % 7;
      const ringA = (Math.floor(i / 7) / (total / 7)) * Math.PI * 2;
      const ringR = 0.14 + (ringIdx / 6) * 0.78;
      const fy = 1 - 2 * t;
      const fr = Math.sqrt(Math.max(0, 1 - fy * fy));
      const fTheta = goldenAngle * i;

      pts.push({
        wx: gx * 1.72,
        wy: gy * 1.15,
        rx: Math.cos(ringA) * ringR * 0.85,
        ry: Math.sin(ringA) * ringR * 0.85,
        rPhase: ringIdx * 0.65,
        sx: Math.cos(fTheta) * fr * 0.72,
        sy: fy * 0.72,
        sz: Math.sin(fTheta) * fr * 0.72,
        cx: 0,
        cy: 0
      });
    }

    let w = 0;
    let h = 0;
    let inView = true;
    let rafId = 0;
    const ptr = { nx: 0, ny: 0, active: false };
    let pulse = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    wrap?.addEventListener('pointermove', (e) => {
      const rect = wrap.getBoundingClientRect();
      ptr.nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      ptr.ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      ptr.active = true;
    });
    wrap?.addEventListener('pointerleave', () => { ptr.active = false; });
    wrap?.addEventListener('click', () => {
      pulse = 1;
      startLoop();
    });

    const draw = (now) => {
      rafId = 0;
      if (!w || !h || (!inView && !reducedMotion) || document.hidden) return;
      const t = now * 0.001;

      sw.x += ((activeMode === 0 ? 1 : 0) - sw.x) * 0.08;
      sw.y += ((activeMode === 1 ? 1 : 0) - sw.y) * 0.08;
      sw.z += ((activeMode === 2 ? 1 : 0) - sw.z) * 0.08;
      pulse *= 0.93;

      const isDark = root.dataset.mode === 'dark';
      ctx.clearRect(0, 0, w, h);

      const scaleX = w * 0.44;
      const scaleY = h * 0.44;
      const cx0 = w * 0.5;
      const cy0 = h * 0.5;
      const rot = t * 0.45;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      const dimDots = [];
      const litDots = [];

      for (let i = 0; i < total; i++) {
        const p = pts[i];
        const waveY = Math.sin(p.wx * 3.1 + t * 1.4) * 0.14 + Math.cos(p.wy * 4 - t) * 0.06;
        const rippleScale = 1 + Math.sin(t * 2.2 - p.rPhase) * 0.08 + pulse * 0.12;
        const rotX = p.sx * cosR - p.sz * sinR;
        const rotZ = p.sx * sinR + p.sz * cosR;
        const depth = 1 + rotZ * 0.25;

        let nx = p.wx * sw.x + p.rx * rippleScale * sw.y + rotX * sw.z;
        let ny = (p.wy + waveY) * sw.x + p.ry * rippleScale * sw.y + p.sy * sw.z;
        let highlight = Math.max(0, rotZ * 0.8 * sw.z) + pulse * 0.7;

        if (ptr.active) {
          const dx = nx - ptr.nx * 0.9;
          const dy = ny - ptr.ny * 0.75;
          const d = Math.hypot(dx, dy);
          if (d < 0.45 && d > 0.01) {
            const push = (1 - d / 0.45) * 0.16;
            nx += (dx / d) * push;
            ny += (dy / d) * push;
            highlight = Math.max(highlight, 1 - d / 0.45);
          }
        }

        const x = cx0 + nx * scaleX * depth;
        const y = cy0 + ny * scaleY * depth;
        const r = Math.max(1.4, 1.7 + (depth - 1) * 1.0 + highlight * 0.9);
        if (highlight > 0.32 || i % 9 === 0) litDots.push(x, y, r);
        else dimDots.push(x, y, r);
      }

      const accentFill = activeMode === 0
        ? (isDark ? 'rgba(255, 120, 73, 0.92)' : 'rgba(207, 55, 12, 0.88)')
        : activeMode === 1
          ? (isDark ? 'rgba(52, 211, 153, 0.92)' : 'rgba(4, 120, 87, 0.88)')
          : (isDark ? 'rgba(129, 140, 248, 0.92)' : 'rgba(67, 56, 202, 0.88)');

      ctx.fillStyle = isDark ? 'rgba(185, 178, 209, 0.44)' : 'rgba(86, 78, 104, 0.38)';
      ctx.beginPath();
      for (let i = 0; i < dimDots.length; i += 3) {
        const px = dimDots[i], py = dimDots[i + 1], pr = dimDots[i + 2];
        ctx.moveTo(px + pr, py);
        ctx.arc(px, py, pr, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.fillStyle = accentFill;
      ctx.beginPath();
      for (let i = 0; i < litDots.length; i += 3) {
        const px = litDots[i], py = litDots[i + 1], pr = litDots[i + 2];
        ctx.moveTo(px + pr, py);
        ctx.arc(px, py, pr, 0, Math.PI * 2);
      }
      ctx.fill();

      if (!reducedMotion) rafId = requestAnimationFrame(draw);
    };

    function startLoop() {
      if (reducedMotion) {
        draw(0);
        return;
      }
      if (!rafId && inView && !document.hidden) rafId = requestAnimationFrame(draw);
    }

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('resize', () => {
      resize();
      if (reducedMotion) draw(0);
    });

    if (typeof IntersectionObserver === 'function' && section) {
      const io = new IntersectionObserver((entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) startLoop();
        else stopLoop();
      }, { threshold: 0.01 });
      io.observe(section);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    document.addEventListener('portfolio:themechange', () => {
      if (reducedMotion) draw(0);
    });

    resize();
    startLoop();
  }

  /* ---------------- Original Chronometer Clock Animation & Timeline ---------------- */
  function setYearDigits(yearStr) {
    const digits = String(yearStr).padStart(4, '0').split('');
    $$('.story__yr .dg__c').forEach((col, idx) => {
      col.style.setProperty('--d', digits[idx] || '0');
    });
  }

  function initChronometerStory() {
    const story = $('#experience');
    const dial = $('#chronoDial');
    const canvas = $('#chronoCanvas');
    const chapters = $$('.ch', story);
    const pills = $$('.chrono__pill', story);
    const whenEl = $('#storyWhen');
    const eraTitleEl = $('#chronoEraTitle');
    const eraIdxEl = $('#chronoEraIdx');
    const countEl = $('#storyCount');

    if (!story || !chapters.length) return;

    let currentIdx = 0;
    let clockProgress = 0;
    let targetProgress = 0;
    let isDragging = false;
    let needsRedraw = true;
    let rafId = 0;
    let lockSyncUntil = 0;
    let ctx = null;
    let dialSize = 280;
    const monoFont = getComputedStyle(document.body).getPropertyValue('--mono').trim() || 'monospace';

    const getToneColors = (idx, isDark) => {
      const tones = [
        { main: isDark ? '#34D399' : '#047857', soft: isDark ? 'rgba(52, 211, 153, 0.24)' : 'rgba(5, 150, 105, 0.18)' },
        { main: isDark ? '#FF7849' : '#CF370C', soft: isDark ? 'rgba(255, 120, 73, 0.24)' : 'rgba(232, 70, 27, 0.18)' },
        { main: isDark ? '#FBBF24' : '#A65205', soft: isDark ? 'rgba(251, 191, 36, 0.24)' : 'rgba(217, 119, 6, 0.18)' },
        { main: isDark ? '#818CF8' : '#4338CA', soft: isDark ? 'rgba(129, 140, 248, 0.24)' : 'rgba(79, 70, 229, 0.18)' }
      ];
      return tones[idx] || tones[1];
    };

    const resizeCanvas = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dialSize = rect.width || 280;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(dialSize * dpr);
      canvas.height = Math.round(dialSize * dpr);
      ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      needsRedraw = true;
    };

    const drawClockCanvas = (progress) => {
      if (!ctx) return;
      const isDark = root.dataset.mode === 'dark';
      const w = dialSize;
      const cx = w / 2;
      const cy = w / 2;
      const outerR = w * 0.395;
      const innerR = w * 0.30;
      const tone = getToneColors(currentIdx, isDark);
      const accent = tone.main;
      const accentSoft = tone.soft;
      const tickCol = isDark ? 'rgba(185, 178, 209, 0.3)' : 'rgba(234, 88, 12, 0.24)';
      const ringCol = isDark ? 'rgba(255, 120, 73, 0.18)' : 'rgba(249, 115, 22, 0.18)';
      const labelCol = isDark ? 'rgba(248, 246, 255, 0.72)' : 'rgba(86, 78, 104, 0.75)';

      ctx.clearRect(0, 0, w, w);

      // Outer & inner concentric rings
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Rotating counter-clockwise tick ring (going back in time)
      const spinAngle = -progress * Math.PI * 1.5;
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2 - Math.PI / 2 + spinAngle * 0.25;
        const isMajor = i % 5 === 0;
        const r1 = outerR - (isMajor ? 9 : 4.5);
        const r2 = outerR;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.strokeStyle = isMajor ? labelCol : tickCol;
        ctx.lineWidth = isMajor ? 1.5 : 1;
        ctx.stroke();
      }

      // Inner gear ticks rotating opposite direction
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 - spinAngle * 0.4;
        const r1 = innerR - 4;
        const r2 = innerR;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.strokeStyle = tickCol;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Active time sweep arc (sweeping backwards from 12 o'clock)
      const startAngle = -Math.PI / 2;
      const handAngle = startAngle - progress * Math.PI * 1.5;

      if (progress > 0.005) {
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, startAngle, handAngle, true);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.8;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Rotating clock hand line from inner ring to outer node
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(handAngle) * (innerR * 0.85), cy + Math.sin(handAngle) * (innerR * 0.85));
      ctx.lineTo(cx + Math.cos(handAngle) * outerR, cy + Math.sin(handAngle) * outerR);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Glowing orbital tip node
      const hx = cx + Math.cos(handAngle) * outerR;
      const hy = cy + Math.sin(handAngle) * outerR;
      ctx.beginPath();
      ctx.arc(hx, hy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = accentSoft;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();

      // Cardinal milestone markers ('26, '25, '24, LPU)
      const markers = [
        { a: -Math.PI / 2, label: "'26" },
        { a: -Math.PI, label: "'25" },
        { a: -Math.PI * 1.5, label: "'24" },
        { a: 0, label: 'LPU' }
      ];
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      markers.forEach((m, idx) => {
        const mr = outerR + 15;
        const isCurrent = idx === currentIdx;
        ctx.font = `${isCurrent ? '700' : '600'} 10px ${monoFont}`;
        ctx.fillStyle = isCurrent ? accent : labelCol;
        ctx.fillText(m.label, cx + Math.cos(m.a) * mr, cy + Math.sin(m.a) * mr);
      });
    };

    const startClockLoop = () => {
      if (!rafId && !document.hidden) rafId = requestAnimationFrame(animateClock);
    };

    const animateClock = () => {
      rafId = 0;
      const diff = Math.abs(targetProgress - clockProgress);
      if (!reducedMotion && diff > 0.0002) {
        clockProgress += (targetProgress - clockProgress) * 0.14;
        drawClockCanvas(clockProgress);
        startClockLoop();
      } else {
        clockProgress = targetProgress;
        if (needsRedraw || diff > 0) {
          drawClockCanvas(clockProgress);
          needsRedraw = false;
        }
      }
    };

    const setActiveChapter = (idx, syncTarget = true) => {
      const clamped = Math.max(0, Math.min(chapters.length - 1, idx));
      currentIdx = clamped;
      const ch = chapters[clamped];

      story.dataset.activeTone = ch.dataset.tone || 'coral';
      chapters.forEach((el, i) => el.classList.toggle('on', i === clamped));
      pills.forEach((p, i) => {
        const isOn = i === clamped;
        p.classList.toggle('on', isOn);
        p.setAttribute('aria-selected', String(isOn));
      });

      const year = ch.dataset.y || '2026';
      const when = ch.dataset.when || '';
      const title = ch.dataset.title || '';
      const numStr = String(clamped + 1).padStart(2, '0');

      setYearDigits(year);
      if (whenEl) whenEl.textContent = when;
      if (eraTitleEl) eraTitleEl.textContent = title;
      if (eraIdxEl) eraIdxEl.textContent = `${numStr} / 0${chapters.length}`;
      if (countEl) countEl.textContent = numStr;
      if (dial) {
        dial.setAttribute('aria-valuenow', String(clamped + 1));
        dial.setAttribute('aria-valuetext', `${year} — ${title}`);
      }

      if (syncTarget) {
        const p = clamped / Math.max(1, chapters.length - 1);
        targetProgress = p;
        story.style.setProperty('--story-p', Math.max(0.06, p).toFixed(4));
      }
      needsRedraw = true;
      startClockLoop();
    };

    const updateFromScroll = () => {
      if (isDragging || performance.now() < lockSyncUntil) return;

      const firstRect = chapters[0].getBoundingClientRect();
      const lastRect = chapters[chapters.length - 1].getBoundingClientRect();
      const probeY = window.innerHeight * 0.45;

      const startCenter = firstRect.top + firstRect.height * 0.45;
      const endCenter = lastRect.top + lastRect.height * 0.45;
      const span = Math.max(1, endCenter - startCenter);
      const rawP = Math.min(1, Math.max(0, (probeY - startCenter) / span));

      targetProgress = rawP;
      story.style.setProperty('--story-p', Math.max(0.04, rawP).toFixed(4));
      needsRedraw = true;
      startClockLoop();

      let bestIdx = 0;
      let bestDist = Infinity;
      chapters.forEach((ch, idx) => {
        const r = ch.getBoundingClientRect();
        const center = r.top + r.height * 0.45;
        const dist = Math.abs(center - probeY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== currentIdx) {
        setActiveChapter(bestIdx, false);
      }
    };

    const jumpToChapter = (idx) => {
      const target = chapters[idx];
      if (!target) return;
      lockSyncUntil = performance.now() + 750;
      setActiveChapter(idx, true);
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    };

    pills.forEach((pill, idx) => {
      pill.addEventListener('click', () => jumpToChapter(idx));
    });
    bindTablistKeys(pills);

    chapters.forEach((ch, idx) => {
      ch.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        setActiveChapter(idx, true);
      });
    });

    $$('[data-jump-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToChapter(Number(btn.dataset.jumpChapter || 0));
      });
    });

    // Interactive Drag-to-Wind & Click on the Chronometer Dial
    if (dial) {
      let dragged = false;
      let suppressClick = false;
      let startX = 0;
      let startY = 0;

      const scrubByPointer = (e) => {
        const rect = dial.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const cw = (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180 / Math.PI + 360) % 360;
        const ccw = (360 - cw) % 360;
        const p = Math.min(1, ccw / 270);
        targetProgress = p;
        story.style.setProperty('--story-p', Math.max(0.06, p).toFixed(4));
        const idx = Math.min(chapters.length - 1, Math.round(p * (chapters.length - 1)));
        setActiveChapter(idx, false);
        return idx;
      };

      dial.addEventListener('pointerdown', (e) => {
        isDragging = true;
        dragged = false;
        startX = e.clientX;
        startY = e.clientY;
        dial.classList.add('is-dragging');
        dial.setPointerCapture?.(e.pointerId);
      });

      dial.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        if (!dragged && Math.hypot(e.clientX - startX, e.clientY - startY) < 4) return;
        dragged = true;
        scrubByPointer(e);
      });

      const stopDrag = (e) => {
        if (!isDragging) return;
        isDragging = false;
        dial.classList.remove('is-dragging');
        if (dragged) {
          suppressClick = true;
          const idx = scrubByPointer(e);
          lockSyncUntil = performance.now() + 750;
          chapters[idx]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
          setTimeout(() => { suppressClick = false; }, 50);
        }
      };

      dial.addEventListener('pointerup', stopDrag);
      dial.addEventListener('pointercancel', stopDrag);

      dial.addEventListener('click', () => {
        if (suppressClick) return;
        jumpToChapter((currentIdx + 1) % chapters.length);
      });

      dial.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          jumpToChapter((currentIdx + 1) % chapters.length);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          jumpToChapter((currentIdx - 1 + chapters.length) % chapters.length);
        }
      });
    }

    document.addEventListener('portfolio:themechange', () => {
      needsRedraw = true;
      startClockLoop();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden) {
        needsRedraw = true;
        startClockLoop();
      }
    });

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', () => {
      resizeCanvas();
      drawClockCanvas(clockProgress);
      needsRedraw = false;
    });

    resizeCanvas();
    setActiveChapter(0, true);
    startClockLoop();
  }

  /* ---------------- Interactive Skills Filter & Context ---------------- */
  function initSkills(syncSlidingBars) {
    const filterBar = $('[data-skill-filter]')?.closest('[data-sliding-bar]');
    const filterButtons = $$('[data-skill-filter]');
    const groups = $$('[data-skill-group]');
    const chips = $$('.skill-chip');
    const context = $('#skillContext');
    const defaultContext = 'Select a category or click any skill to inspect its context.';

    const setContextText = (text, isNote = false) => {
      if (!context) return;
      context.classList.toggle('is-active-note', isNote);
      if (reducedMotion) {
        context.textContent = text;
        return;
      }
      context.classList.add('is-swapping');
      setTimeout(() => {
        context.textContent = text;
        context.classList.remove('is-swapping');
      }, 140);
    };

    bindTablistKeys(filterButtons);

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.skillFilter;
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (filterBar) moveSlidingPill(filterBar, $('.filter-bar__pill', filterBar), btn);

        const activeChip = $('.skill-chip.active');
        if (activeChip && group !== 'all' && activeChip.closest('[data-skill-group]')?.dataset.skillGroup !== group) {
          activeChip.classList.remove('active');
          setContextText(defaultContext, false);
        }

        animateFlip(groups, () => {
          groups.forEach((el) => {
            el.hidden = group !== 'all' && el.dataset.skillGroup !== group;
          });
        });
      });
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const alreadyActive = chip.classList.contains('active');
        chips.forEach((c) => c.classList.remove('active'));

        if (alreadyActive) {
          setContextText(defaultContext, false);
          return;
        }

        chip.classList.add('active');
        setContextText(`${chip.textContent.trim()}: ${chip.dataset.note || ''}`, true);
      });
    });

    syncSlidingBars();
  }

  /* ---------------- Copy Actions & Print ---------------- */
  function initCopyAndPrint() {
    $$('[data-copy]').forEach((el) => {
      let timer = null;
      el.addEventListener('click', async () => {
        const ok = await copyText(el.dataset.copy, el.dataset.copyLabel);
        if (ok) {
          el.classList.add('is-copied');
          clearTimeout(timer);
          timer = setTimeout(() => {
            el.classList.remove('is-copied');
          }, 1500);
        }
      });
    });

    $('#printBtn')?.addEventListener('click', () => {
      $$('.rv').forEach((el) => el.classList.add('is-visible'));
      window.print();
    });

    window.addEventListener('beforeprint', () => {
      $$('.rv').forEach((el) => el.classList.add('is-visible'));
    });
  }

  /* ---------------- Mobile Navigation Drawer ---------------- */
  function initMobileNav() {
    const menuBtn = $('#menuBtn');
    const mobileNav = $('#mobileNav');
    const closeBtn = $('#mobileNavClose');
    if (!menuBtn || !mobileNav) return;

    const close = (restoreFocus = false) => {
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) menuBtn.focus();
    };

    const open = () => {
      mobileNav.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      closeBtn?.focus();
    };

    menuBtn.addEventListener('click', open);
    closeBtn?.addEventListener('click', () => close(true));

    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) close(true);
    });

    $$('[data-mobile-link]', mobileNav).forEach((link) => {
      link.addEventListener('click', () => close(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) close(true);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && !mobileNav.hidden) close(false);
    });
  }

  /* ---------------- Contact Modal ---------------- */
  function initContactModal() {
    const modal = $('#contactModal');
    const closeBtn = $('#contactModalClose');
    const form = $('#contactForm');
    if (!modal) return;
    let lastFocused = null;

    const openModal = () => {
      lastFocused = document.activeElement;
      const mobileNav = $('#mobileNav');
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        $('#menuBtn')?.setAttribute('aria-expanded', 'false');
      }
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', '');
      $('#formName')?.focus();
    };

    const closeModal = () => {
      if (typeof modal.close === 'function' && modal.open) modal.close();
      else {
        modal.removeAttribute('open');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
      }
    };

    modal.addEventListener('close', () => {
      if (lastFocused && typeof lastFocused.focus === 'function' && lastFocused.isConnected) {
        lastFocused.focus();
      }
      lastFocused = null;
    });

    $$('[data-open-contact]').forEach((btn) => btn.addEventListener('click', openModal));
    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#formName')?.value.trim() || '';
      const email = $('#formEmail')?.value.trim() || '';
      const role = $('#formRole')?.value.trim() || '';
      const message = $('#formMsg')?.value.trim() || '';

      const subject = encodeURIComponent(`[Portfolio] ${role} — ${name}`);
      const body = encodeURIComponent(`Hi Jayesh,\n\n${message}\n\nBest,\n${name}\n${email}`);
      window.location.href = `mailto:jayeshsingh9b@gmail.com?subject=${subject}&body=${body}`;
      closeModal();
      showToast('Email draft opened');
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    const yearEl = $('#footerYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initTheme();
    initBackgroundField();
    initRevealAndCounters();
    initRoleTicker();
    initPointerMicroFX();
    initScrollMotion();
    initClock();
    initNavigation();
    const syncSlidingBars = initSlidingBars();
    initPortrait();
    initPerspectiveShowcase();
    initChronometerStory();
    initSkills(syncSlidingBars);
    initCopyAndPrint();
    initMobileNav();
    initContactModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
