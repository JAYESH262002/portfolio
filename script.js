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
            { opacity: 0, transform: 'translateY(10px) scale(0.985)' },
            { opacity: 1, transform: 'none' }
          ],
          { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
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
          { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    });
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
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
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
      const duration = 480;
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
      }, 190);
    };

    let timer = null;
    const restart = () => {
      if (timer) clearInterval(timer);
      timer = !reducedMotion && !document.hidden ? setInterval(advance, 3400) : null;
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
        const x = (e.clientX - rect.left - rect.width * 0.5) * 0.14;
        const y = (e.clientY - rect.top - rect.height * 0.5) * 0.16;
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
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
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
      meta.setAttribute('content', isDark ? '#0B101B' : '#F4F7FC');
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
        }).format(now).replace(/\s?(am|pm)/i, (m) => ` ${m.trim().toUpperCase()}`);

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
    const x = itemRect.left - trackRect.left - track.clientLeft + track.scrollLeft;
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

  /* ---------------- Serene Hero Fiber Backdrop ---------------- */
  function initHeroBackgroundFx() {
    const hero = $('#overview');
    const canvas = $('#heroBgFx');
    if (!hero || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let inView = true;
    let rafId = 0;

    const strands = Array.from({ length: 14 }, (_, i) => ({
      yRatio: 0.14 + (i / 13) * 0.74,
      amp: 18 + (i % 4) * 14,
      freq: 0.0022 + (i % 3) * 0.0007,
      phase: i * 0.68,
      speed: 0.24 + (i % 5) * 0.06,
      isWarm: i % 4 === 1
    }));

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      rafId = 0;
      if (!w || !h || (!inView && !reducedMotion) || document.hidden) return;
      const t = now * 0.001;
      const isDark = root.dataset.mode === 'dark';

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < strands.length; i++) {
        const s = strands[i];
        const baseY = h * s.yRatio;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 28) {
          const y = baseY + Math.sin(x * s.freq + t * s.speed + s.phase) * s.amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = s.isWarm
          ? (isDark ? 'rgba(251, 146, 60, 0.10)' : 'rgba(234, 88, 12, 0.075)')
          : (isDark ? 'rgba(96, 165, 250, 0.12)' : 'rgba(37, 99, 235, 0.085)');
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Subtle drifting energy node along every other strand
        if (i % 2 === 0) {
          const prog = ((t * 0.045 + i * 0.19) % 1);
          const nx = prog * w;
          const ny = baseY + Math.sin(nx * s.freq + t * s.speed + s.phase) * s.amp;
          ctx.beginPath();
          ctx.arc(nx, ny, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = s.isWarm
            ? (isDark ? 'rgba(251, 146, 60, 0.55)' : 'rgba(234, 88, 12, 0.45)')
            : (isDark ? 'rgba(96, 165, 250, 0.55)' : 'rgba(37, 99, 235, 0.42)');
          ctx.fill();
        }
      }

      if (!reducedMotion) rafId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (reducedMotion) {
        draw(0);
        return;
      }
      if (!rafId && inView && !document.hidden) rafId = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('resize', () => {
      resize();
      if (reducedMotion) draw(0);
    });

    if (typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver((entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      }, { threshold: 0.01 });
      io.observe(hero);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    document.addEventListener('portfolio:themechange', () => {
      if (reducedMotion) draw(0);
    });

    resize();
    start();
  }

  /* ---------------- Three-Lens Operating Blueprint & Accordion (#approach) ---------------- */
  function initPerspectiveShowcase() {
    const tabs = $$('[data-perspective]');
    const panels = $$('[data-lens-panel]');
    const titleEl = $('#perspectiveTitle');
    const textEl = $('#perspectiveText');
    const idxEl = $('#perspectiveIndex');
    const shapeEl = $('#perspectiveShapeLabel');
    const copyBox = $('#perspectiveCopy');
    const accItems = $$('.acc-item');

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
        shape: 'Territory Loop',
        title: 'Disciplined territory execution.',
        text: 'Structured route planning across six beats and ~300 outlets—keeping replenishment timely, shelf visibility consistent, and daily targets tracked.'
      },
      {
        shape: 'Campus Commerce',
        title: 'Execution from concept to delivery.',
        text: 'Built and operated Bloom under LPU’s BrandSell initiative—generating ~₹60,000 in revenue and fulfilling customised notebooks and seed pens for Vision NXT 2026.'
      },
      {
        shape: 'Data-Backed Ops',
        title: 'Engineering meets operations.',
        text: 'Combining BTech Computer Science foundations and MBA Operations study at LPU with foundational SQL, Microsoft Excel, and Power BI workflows.'
      }
    ];

    const setMode = (idx) => {
      const m = modes[idx] || modes[0];
      tabs.forEach((t, i) => {
        const on = i === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      panels.forEach((panel, i) => {
        const on = i === idx;
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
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
          }, 130);
        }
      }
    };

    tabs.forEach((tab, idx) => tab.addEventListener('click', () => setMode(idx)));
    bindTablistKeys(tabs);
  }

  /* ---------------- Chronometer Dial & Sequence Timeline ---------------- */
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
    const dialIdxEl = $('#chronoDialIdx');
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
    let dialSize = 264;
    const monoFont = getComputedStyle(document.body).getPropertyValue('--mono').trim() || 'monospace';

    const resizeCanvas = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      dialSize = rect.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(dialSize * dpr);
      canvas.height = Math.round(dialSize * dpr);
      ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      needsRedraw = true;
    };

    const drawClockCanvas = (progress) => {
      if (!ctx || !dialSize) return;
      const isDark = root.dataset.mode === 'dark';
      const w = dialSize;
      const cx = w / 2;
      const cy = w / 2;
      const outerR = w * 0.365;
      const midR = w * 0.312;
      const innerR = w * 0.258;
      const accent = isDark ? '#60A5FA' : '#2563EB';
      const accentSoft = isDark ? 'rgba(96, 165, 250, 0.22)' : 'rgba(37, 99, 235, 0.15)';
      const sectorFill = isDark ? 'rgba(96, 165, 250, 0.10)' : 'rgba(37, 99, 235, 0.07)';
      const nodeTip = isDark ? '#FB923C' : '#EA580C';
      const tickCol = isDark ? 'rgba(148, 163, 184, 0.24)' : 'rgba(15, 23, 42, 0.15)';
      const ringCol = isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(15, 23, 42, 0.10)';
      const labelCol = isDark ? 'rgba(241, 245, 249, 0.72)' : 'rgba(71, 85, 105, 0.85)';
      const pillBg = isDark ? '#1B263B' : '#FFFFFF';

      ctx.clearRect(0, 0, w, w);

      const startAngle = -Math.PI / 2;
      const handAngle = startAngle - progress * Math.PI * 1.5;

      // Subtle translucent progress sector wedge
      if (progress > 0.005) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, outerR, startAngle, handAngle, true);
        ctx.closePath();
        ctx.fillStyle = sectorFill;
        ctx.fill();
      }

      // Precision concentric rings
      [outerR, midR, innerR].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = ringCol;
        ctx.lineWidth = idx === 0 ? 1.4 : 1;
        ctx.stroke();
      });

      // Outer 72-tick graduated chronograph bezel
      const spinAngle = -progress * Math.PI * 1.5;
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2 - Math.PI / 2 + spinAngle * 0.2;
        const isMajor = i % 6 === 0;
        const r1 = outerR - (isMajor ? 9 : 4);
        const r2 = outerR;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.strokeStyle = isMajor ? labelCol : tickCol;
        ctx.lineWidth = isMajor ? 1.5 : 1;
        ctx.stroke();
      }

      // Counter-rotating inner compass gear teeth
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 - spinAngle * 0.35;
        const r1 = innerR - 4.5;
        const r2 = innerR;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.strokeStyle = i % 3 === 0 ? labelCol : tickCol;
        ctx.lineWidth = i % 3 === 0 ? 1.25 : 0.9;
        ctx.stroke();
      }

      // Active arc sweep
      if (progress > 0.005) {
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, startAngle, handAngle, true);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Tapered horological indicator hand with inner counterweight
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(handAngle) * (innerR * 0.92), cy + Math.sin(handAngle) * (innerR * 0.92));
      ctx.lineTo(cx + Math.cos(handAngle) * outerR, cy + Math.sin(handAngle) * outerR);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Illuminated dual-ring target jewel at rim
      const hx = cx + Math.cos(handAngle) * outerR;
      const hy = cy + Math.sin(handAngle) * outerR;
      ctx.beginPath();
      ctx.arc(hx, hy, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = accentSoft;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(hx, hy, 4.4, 0, Math.PI * 2);
      ctx.fillStyle = nodeTip;
      ctx.fill();

      // Milestone pill medallions around perimeter ('26, '25, LPU)
      const markers = [
        { a: -Math.PI / 2, label: "'26" },
        { a: -Math.PI * 1.25, label: "'25" },
        { a: 0, label: 'LPU' }
      ];
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      markers.forEach((m, idx) => {
        const mr = outerR + 21;
        const mx = cx + Math.cos(m.a) * mr;
        const my = cy + Math.sin(m.a) * mr;
        const isCurrent = idx === currentIdx;
        const pillW = 30;
        const pillH = 17;

        // Track anchor dot
        ctx.beginPath();
        ctx.arc(cx + Math.cos(m.a) * outerR, cy + Math.sin(m.a) * outerR, isCurrent ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = isCurrent ? accent : tickCol;
        ctx.fill();

        // Rounded badge behind milestone label
        ctx.beginPath();
        ctx.roundRect(mx - pillW / 2, my - pillH / 2, pillW, pillH, 8);
        ctx.fillStyle = isCurrent ? accent : pillBg;
        ctx.fill();
        ctx.strokeStyle = isCurrent ? accent : ringCol;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `700 9.5px ${monoFont}`;
        ctx.fillStyle = isCurrent ? (isDark ? '#0B101B' : '#FFFFFF') : labelCol;
        ctx.fillText(m.label, mx, my + 0.5);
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
      if (dialIdxEl) dialIdxEl.textContent = `${numStr}/0${chapters.length}`;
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

    const getAnchorTop = () => (window.innerWidth >= 960 ? 128 : 112);

    const updateFromScroll = () => {
      if (isDragging || performance.now() < lockSyncUntil) return;

      const anchor = getAnchorTop();
      const tops = chapters.map((ch) => ch.getBoundingClientRect().top);
      const last = chapters.length - 1;
      let rawP = 0;

      if (anchor <= tops[0]) {
        rawP = 0;
      } else if (anchor >= tops[last]) {
        rawP = 1;
      } else {
        for (let i = 0; i < last; i++) {
          if (anchor >= tops[i] && anchor <= tops[i + 1]) {
            const localP = (anchor - tops[i]) / Math.max(1, tops[i + 1] - tops[i]);
            rawP = (i + localP) / last;
            break;
          }
        }
      }

      targetProgress = rawP;
      story.style.setProperty('--story-p', Math.max(0.04, rawP).toFixed(4));
      needsRedraw = true;
      startClockLoop();

      let bestIdx = 0;
      let bestDist = Infinity;
      tops.forEach((t, idx) => {
        const dist = Math.abs(t - anchor);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== currentIdx) {
        setActiveChapter(bestIdx, false);
      }
    };

    const scrollChapterIntoAlign = (target) => {
      const r = target.getBoundingClientRect();
      const desiredY = Math.max(0, window.scrollY + r.top - getAnchorTop());
      window.scrollTo({ top: desiredY, behavior: reducedMotion ? 'auto' : 'smooth' });
    };

    const jumpToChapter = (idx) => {
      const target = chapters[idx];
      if (!target) return;
      lockSyncUntil = performance.now() + 950;
      setActiveChapter(idx, true);
      scrollChapterIntoAlign(target);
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
          lockSyncUntil = performance.now() + 950;
          if (chapters[idx]) scrollChapterIntoAlign(chapters[idx]);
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
    const defaultContext = 'Select a category or click any skill to inspect its practical context.';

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
      }, 130);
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

  /* ---------------- Copy Actions, Print & Resume Download ---------------- */
  const RESUME_EXT_PRIORITY = ['.pdf', '.docx', '.doc', '.odt', '.rtf', '.txt'];

  function rankResumeExtension(filename) {
    const lower = filename.toLowerCase();
    const dot = lower.lastIndexOf('.');
    const ext = dot === -1 ? '' : lower.slice(dot);
    const idx = RESUME_EXT_PRIORITY.indexOf(ext);
    return idx === -1 ? RESUME_EXT_PRIORITY.length : idx;
  }

  function isCandidateResumeName(name) {
    if (!name || name.endsWith('/')) return false;
    const base = name.split('/').pop();
    if (!base || base.startsWith('.')) return false;
    if (/^index\.html?$/i.test(base) || /^readme(\.|$)/i.test(base)) return false;
    return true;
  }

  function pickPreferredResume(candidates) {
    return candidates
      .slice()
      .sort((a, b) => rankResumeExtension(a.name) - rankResumeExtension(b.name) || a.name.localeCompare(b.name))[0] || null;
  }

  function extractResumeCandidatesFromHtml(htmlText, folderUrl) {
    const base = new URL(folderUrl);
    const seen = new Set();
    const candidates = [];

    const doc = new DOMParser().parseFromString(htmlText, 'text/html');
    doc.querySelectorAll('a[href]').forEach((anchor) => {
      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('?')) return;
      try {
        const resolved = new URL(rawHref, base);
        if (resolved.search || resolved.hash) return;
        if (!resolved.pathname.startsWith(base.pathname)) return;
        const rel = resolved.pathname.slice(base.pathname.length);
        if (!rel || rel.includes('/') || rel === '.' || rel === '..') return;
        const decodedName = decodeURIComponent(rel);
        if (!isCandidateResumeName(decodedName) || seen.has(decodedName)) return;
        seen.add(decodedName);
        candidates.push({ name: decodedName, url: resolved.href });
      } catch {
        /* ignore malformed links */
      }
    });

    return candidates;
  }

  function triggerDownload(url, filename) {
    const link = document.createElement('a');
    link.href = url;
    if (filename) link.download = filename;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function resolveResumeFile(fallbackPath) {
    if (window.location.protocol !== 'file:') {
      try {
        const metaUrl = new URL('api/resume?meta=1', window.location.href).href;
        const metaRes = await fetch(metaUrl, { cache: 'no-store' });
        const ct = metaRes.headers.get('content-type') || '';
        if (metaRes.ok && ct.includes('application/json')) {
          const data = await metaRes.json();
          if (data.found && data.url && data.file) {
            return { url: new URL(data.url, window.location.href).href, name: data.file };
          }
          return null;
        }
      } catch {
        /* fallback to static folder inspection */
      }

      try {
        const folderUrl = new URL('resume/', window.location.href).href;
        const dirRes = await fetch(folderUrl, { cache: 'no-store' });
        if (dirRes.ok) {
          const text = await dirRes.text();
          if (text.trim().startsWith('[')) {
            const entries = JSON.parse(text);
            const jsonCandidates = entries
              .map((item) => (typeof item === 'string' ? item : item?.name || item?.href || ''))
              .filter(isCandidateResumeName)
              .map((raw) => {
                const name = decodeURIComponent(raw.replace(/^\.?\//, ''));
                return { name, url: new URL(encodeURIComponent(name), folderUrl).href };
              });
            const pickedJson = pickPreferredResume(jsonCandidates);
            if (pickedJson) return pickedJson;
          } else if (!text.includes('id="heroHeading"')) {
            const pickedHtml = pickPreferredResume(extractResumeCandidatesFromHtml(text, folderUrl));
            if (pickedHtml) return pickedHtml;
          }
        }
      } catch {
        /* fallback below */
      }

      if (fallbackPath) {
        try {
          const fbUrl = new URL(fallbackPath, window.location.href).href;
          const headRes = await fetch(fbUrl, { method: 'HEAD', cache: 'no-store' });
          if (headRes.ok) {
            const name = decodeURIComponent(fbUrl.split('/').pop() || 'Resume.pdf');
            return { url: fbUrl, name };
          }
        } catch {
          /* ignore */
        }
      }
      return null;
    }

    if (fallbackPath) {
      const fbUrl = new URL(fallbackPath, window.location.href).href;
      const name = decodeURIComponent(fbUrl.split('/').pop() || 'Resume.pdf');
      return { url: fbUrl, name };
    }
    return null;
  }

  function initCopyAndResume() {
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

    const resumeBtn = $('#downloadResumeBtn');
    resumeBtn?.addEventListener('click', async () => {
      if (resumeBtn.dataset.busy === '1') return;
      resumeBtn.dataset.busy = '1';
      try {
        const resolved = await resolveResumeFile(resumeBtn.dataset.resumeFallback);
        if (!resolved) {
          showToast('No resume file found in resume/');
          return;
        }
        triggerDownload(resolved.url, resolved.name);
        showToast(`Downloading ${resolved.name}`);
      } finally {
        delete resumeBtn.dataset.busy;
      }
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
      document.body.style.overflow = '';
      if (restoreFocus) menuBtn.focus();
    };

    const open = () => {
      mobileNav.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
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
      document.body.style.overflow = 'hidden';
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', '');
      $('#formName')?.focus();
    };

    const closeModal = () => {
      document.body.style.overflow = '';
      if (typeof modal.close === 'function' && modal.open) modal.close();
      else {
        modal.removeAttribute('open');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
      }
    };

    modal.addEventListener('close', () => {
      document.body.style.overflow = '';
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
    initHeroBackgroundFx();
    initRevealAndCounters();
    initRoleTicker();
    initPointerMicroFX();
    initScrollMotion();
    initClock();
    initNavigation();
    const syncSlidingBars = initSlidingBars();
    initPerspectiveShowcase();
    initChronometerStory();
    initSkills(syncSlidingBars);
    initCopyAndResume();
    initMobileNav();
    initContactModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
