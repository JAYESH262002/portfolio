(() => {
  'use strict';

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-ready');
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  const CASES = {
    cavinkare: {
      kicker: 'FMCG Field Sales & Route Operations · Oct 2025 – Feb 2026',
      title: 'CavinKare — Mumbai 6-Beat Territory',
      url: 'CASE 01 // CAVINKARE',
      theme: 'emerald',
      photo: 'assets/photos/cavinkare.jpg',
      photoAlt: 'Bandra-Worli Sea Link Mumbai night traffic corridor',
      photoCredit: 'Photo: Sean Pinto · Wikimedia Commons (CC BY-SA 2.0)',
      metrics: [
        { val: '~300', label: 'Outlets Managed' },
        { val: '~50 / day', label: 'Daily Coverage' },
        { val: '6 Beats', label: 'Monday – Saturday' }
      ],
      challenge:
        'Manage daily secondary order booking, on-shelf availability, and retail expansion across General Trade stores and Supermarkets along the Western Mumbai corridor.',
      tradeoff:
        'Chose strict 6-beat corridor batching (~50 stores per beat day) over ad-hoc high-value chasing so every distributor dispatch stayed predictable and repeat shelves never stocked out.',
      process: [
        'Divided the ~300-store retail universe across six fixed Monday–Saturday beat clusters (Andheri West, Bandra, Juhu, Versova, Santacruz, Khar).',
        'Executed ~50 outlet calls daily covering primary/secondary order capture, shelf visibility checks, and replenishment follow-ups.',
        'Onboarded new general trade stores and tracked local competitor promotions along the corridor.'
      ],
      impact:
        'Sustained consistent daily outlet coverage (~50 calls/day), strengthened supermarket shelf replenishment, and expanded active retail accounts across the Western Mumbai territory.',
      tags: ['Route Discipline', 'Primary & Secondary Sales', 'General Trade', 'Modern Trade'],
      deckLabel: 'CORRIDOR COVERAGE MODEL',
      deckSpark: 'Beat Utilization Index · B01–B06',
      deckTiles: [
        { val: '6 Beats', label: 'Weekly Cycle' },
        { val: '~50 / day', label: 'Daily Store Calls' },
        { val: '~300', label: 'Active Retail Universe' },
        { val: 'GT + MT', label: 'Channel Mix' }
      ]
    },
    bloom: {
      kicker: 'Product & Supply Chain Venture · BrandSell 2026',
      title: 'Bloom — Vision NXT Institutional Lot',
      url: 'CASE 02 // BLOOM BRANDSELL',
      theme: 'sage',
      photo: 'assets/photos/bloom.jpg',
      photoAlt: 'Black pocket notebook, fountain pen and workspace desk flatlay',
      photoCredit: 'Photo: Alejandro Escamilla · Openverse (CC0)',
      metrics: [
        { val: '~₹60,000', label: 'Fulfilled Order Value' },
        { val: '4 Members', label: 'Operations Team' },
        { val: 'Zero Delay', label: 'Event Handoff' }
      ],
      challenge:
        'Concept, price, source, and deliver customized conference merchandise kits (branded notebooks & plantable seed pens) for the LPU Vision NXT 2026 event under tight academic timelines.',
      tradeoff:
        'Pre-committed bulk supplier MOQ tiers instead of fragmented split orders — trading higher upfront coordination effort for stronger margin protection and guaranteed event-day stock.',
      process: [
        'Served as Lead Negotiator across vendor quoting, printing specification checks, and MOQ pricing tiers.',
        'Structured kit unit economics across customised diaries/notebooks and plantable seed pens with a 4-member student operations team.',
        'Coordinated quality inspection and final institutional handoff before LPU Vision NXT 2026.'
      ],
      impact:
        'Closed and delivered an ~₹60,000 institutional lot on schedule for LPU Vision NXT 2026, validating real-world B2B merchandising execution from 0 to 1.',
      tags: ['0→1 Execution', 'Lead Negotiator', 'Vendor Sourcing', 'Unit Economics'],
      deckLabel: 'VISION NXT KIT ECONOMICS',
      deckSpark: 'Margin & Supply Readiness',
      deckTiles: [
        { val: '~₹60,000', label: 'Institutional Sale' },
        { val: 'Diaries + Pens', label: 'Custom Merch Lot' },
        { val: 'Lead Negotiator', label: 'Pricing Role' },
        { val: '4-Person Ops', label: 'Cross-Functional Unit' }
      ]
    },
    analytics: {
      kicker: 'ERP, Data & Workflow Systems',
      title: 'Product & Ops Analytics Stack',
      url: 'CASE 03 // SAP · SQL · PANDAS',
      theme: 'steel',
      photo: 'assets/photos/analytics.jpg',
      photoAlt: 'Minimalist Apple MacBook Pro studio hardware silhouette on wooden desk',
      photoCredit: 'Photo: Mark Solarski · Wikimedia Commons (CC0)',
      metrics: [
        { val: 'SAP B1', label: 'Production & Logistics' },
        { val: '13h 32m', label: 'Pandas Mastery Track' },
        { val: 'EY AI', label: 'Data & BI Certified' }
      ],
      challenge:
        'Bridge on-ground operational decisions with clean ERP records, structured SQL schemas, Python tabular pipelines, and executive dashboards.',
      tradeoff:
        'Standardized clean SQL + Python DataFrame staging ahead of BI reporting instead of manual spreadsheet copy-paste, reducing reconciliation friction across stock and sales cuts.',
      process: [
        'Completed SAP Business One Production & Logistics workflow certification alongside core SQL & database design.',
        'Completed the 13h 32m Python & Pandas data manipulation track plus EY AI Data/Spreadsheets credentials (LE5RK2AIQXFP6, YKV48CR8ISLV3).',
        'Connected ERP extract structures to repeatable Excel & Power BI visibility boards.'
      ],
      impact:
        'Built an operator toolkit capable of translating raw order, stock, and sales rows directly into clear management KPIs and bottleneck diagnostics.',
      tags: ['SAP Business One', 'SQL Queries', 'Python Pandas', 'Excel · Power BI'],
      deckLabel: 'OPERATOR ANALYTICS PIPELINE',
      deckSpark: 'Data Flow: ERP -> SQL -> Decision BI',
      deckTiles: [
        { val: 'SAP B1', label: 'ERP Core' },
        { val: 'SQL', label: 'Relational Integrity' },
        { val: 'Pandas', label: '13h 32m Track' },
        { val: 'Power BI', label: 'KPI Visualization' }
      ]
    },
    lpu: {
      kicker: 'Academic Foundation & Growth Trajectory · 2024 – 2028',
      title: 'BTech CSE (\'24) → MBA Operations (\'28)',
      url: 'CASE 04 // LPU TRAJECTORY',
      theme: 'dark',
      photo: 'assets/photos/lpu.jpg',
      photoAlt: 'Concrete and glass architecture building at blue hour',
      photoCredit: 'Photo: Anil Öztas · Wikimedia Commons (CC BY-SA 4.0)',
      metrics: [
        { val: '2024', label: 'BTech CSE · LPU' },
        { val: '2025–26', label: 'CavinKare & Bloom' },
        { val: '2026–28', label: 'MBA Operations · LPU' }
      ],
      challenge:
        'Connect software engineering logic directly to commercial supply chain, FMCG territory management, and product operations decision-making.',
      tradeoff:
        'Entered field territory distribution and student enterprise operations before specializing in MBA Operations so every analytical framework stays grounded in ground-level execution.',
      process: [
        'Completed BTech Computer Science & Engineering (\'24) at Lovely Professional University, Punjab.',
        'Applied structured problem-solving in field sales (CavinKare Mumbai) and institutional merchandising (Bloom BrandSell).',
        'Pursuing MBA Operations (\'26–\'28 expected) to deepen supply chain, inventory policy, and product operations skills.'
      ],
      impact:
        'Distinctive techno-operational profile fluent in both codebase logic (SQL/Python) and last-mile retail realities (~300 outlets & ~₹60,000 institutional sales).',
      tags: ['Lovely Professional University', 'Techno-Commercial', 'Operations Strategy', 'Product Management'],
      deckLabel: 'OPERATOR TIMELINE (2024–2028)',
      deckSpark: 'Systems Thinking -> Field Execution',
      deckTiles: [
        { val: 'CSE \'24', label: 'Systems & Code' },
        { val: 'LE5RK2AIQXFP6', label: 'EY AI Cert ID' },
        { val: 'YKV48CR8ISLV3', label: 'Python Pandas ID' },
        { val: 'MBA \'28', label: 'Operations Focus' }
      ]
    }
  };

  const CASE_ORDER = ['cavinkare', 'bloom', 'analytics', 'lpu'];

  const SLIDES = [
    {
      word: 'OPS.',
      counter: '001 / 004',
      caption: 'CAVINKARE · ANDHERI–BANDRA · ~300 OUTLETS',
      accent: '#10b981',
      mode: 'nodes',
      photo: 'assets/photos/cavinkare.jpg'
    },
    {
      word: 'PM.',
      counter: '002 / 004',
      caption: 'BLOOM VENTURE · VISION NXT · ~₹60,000 KIT',
      accent: '#ff6b57',
      mode: 'bars',
      photo: 'assets/photos/bloom.jpg'
    },
    {
      word: 'DATA.',
      counter: '003 / 004',
      caption: 'SAP BUSINESS ONE · SQL · PYTHON PANDAS · EY AI',
      accent: '#60a5fa',
      mode: 'grid',
      photo: 'assets/photos/analytics.jpg'
    },
    {
      word: 'LPU.',
      counter: '004 / 004',
      caption: 'LOVELY PROFESSIONAL UNIV. · CSE \'24 → MBA OPS \'28',
      accent: '#fbbf24',
      mode: 'waves',
      photo: 'assets/photos/lpu.jpg'
    }
  ];

  const LAB_BEATS = [
    { code: 'B01', name: 'ANDHERI WEST GT', metric: '~50 / Day', role: 'OPS × GTM', focus: 'General Trade Orders', x: 0.16, y: 0.34 },
    { code: 'B02', name: 'BANDRA RETAIL MIX', metric: '~48 Outlets', role: 'DISPLAY CHECK', focus: 'GT + Supermarket Shelf', x: 0.36, y: 0.64 },
    { code: 'B03', name: 'JUHU SUPERMARKETS', metric: '~46 Stores', role: 'MODERN TRADE', focus: 'Shelf Share & Restock', x: 0.52, y: 0.28 },
    { code: 'B04', name: 'VERSOVA EXPANSION', metric: '~50 Outlets', role: 'NEW ACCOUNTS', focus: 'Store Onboarding & Credit', x: 0.68, y: 0.66 },
    { code: 'B05', name: 'SANTACRUZ HUB', metric: '~54 Stores', role: 'REPLENISH', focus: 'Secondary Sales Coverage', x: 0.80, y: 0.36 },
    { code: 'B06', name: 'KHAR CORRIDOR', metric: '~50 Outlets', role: 'RECONCILE', focus: 'Weekly Dispatch Audit', x: 0.88, y: 0.72 }
  ];

  const BLOOM_LEVERS = {
    1: {
      label: 'INITIAL VENDOR QUOTE',
      badge: 'Tier 1 · Unit Flexibility · Higher Print Rate',
      status: 'High Unit Quote',
      cost: 76,
      supply: 62,
      ready: 58
    },
    2: {
      label: 'BALANCED SPLIT ORDER',
      badge: 'Tier 2 · Dual Drop · Moderate Cushion',
      status: 'Moderate Split Terms',
      cost: 54,
      supply: 78,
      ready: 76
    },
    3: {
      label: 'LEAD NEGOTIATOR MODE',
      badge: 'Supply Terms Locked · On-Time Event Drop',
      status: 'Favorable Terms',
      cost: 32,
      supply: 96,
      ready: 95
    }
  };

  function showToast(msg) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toastText');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  async function copyText(str, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(str);
      } else {
        throw new Error('fallback');
      }
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(label ? `Copied ${label}` : `Copied: ${str}`);
  }

  function bindTablistArrows(tablist, onActivate) {
    if (!tablist) return;
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    tablist.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;

      if (next !== -1) {
        e.preventDefault();
        tabs[next].focus();
        onActivate(tabs[next], next);
      }
    });
  }

  function springCushion(el, dipPx = 5, delay = 0, duration = 640) {
    if (prefersReduced || !el || typeof el.animate !== 'function') return;
    el.animate(
      [
        { transform: 'translateY(0) scaleX(1) scaleY(1)' },
        { offset: 0.22, transform: `translateY(${dipPx}px) scaleX(1.07) scaleY(0.90)` },
        { offset: 0.56, transform: `translateY(${Math.round(-dipPx * 0.35)}px) scaleX(0.98) scaleY(1.03)` },
        { offset: 0.80, transform: 'translateY(1px) scaleX(1.01) scaleY(0.99)' },
        { offset: 1, transform: 'translateY(0) scaleX(1) scaleY(1)' }
      ],
      {
        duration,
        delay,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    );
  }

  function runParabolicHops(orbEl, hops, onLand, onDone) {
    if (prefersReduced || !orbEl || !hops.length) {
      if (onDone) onDone();
      return () => {};
    }
    let rafId = 0;
    let cancelled = false;
    const firedLandings = new Set();
    const totalMs = hops.reduce((acc, h) => acc + h.airMs + (h.pauseMs || 0), 0);
    const startTime = performance.now();

    const triggerLanding = (idx) => {
      if (firedLandings.has(idx)) return;
      firedLandings.add(idx);
      const hop = hops[idx];
      if (hop && !hop.fadeOut && onLand) onLand(idx, hop);
    };

    const step = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      if (elapsed >= totalMs) {
        for (let k = 0; k < hops.length; k++) {
          triggerLanding(k);
        }
        orbEl.style.opacity = '';
        orbEl.style.transform = '';
        if (onDone) onDone();
        return;
      }

      let cursor = elapsed;
      let hopIdx = 0;
      while (hopIdx < hops.length - 1 && cursor > hops[hopIdx].airMs + (hops[hopIdx].pauseMs || 0)) {
        cursor -= hops[hopIdx].airMs + (hops[hopIdx].pauseMs || 0);
        hopIdx++;
      }

      // Guarantee every prior hop fires its impact cushion even if a short pauseMs elapsed between frames
      for (let k = 0; k < hopIdx; k++) {
        triggerLanding(k);
      }

      const h = hops[hopIdx];
      let x = h.x1;
      let y = h.y1;
      let sx = 1;
      let sy = 1;
      let opacity = 1;

      if (cursor <= h.airMs) {
        const tNorm = Math.max(0, Math.min(1, cursor / h.airMs));
        // Gentle mid-air hang at the peak before a calm parabolic descent
        const u = Math.max(0, Math.min(1, tNorm + 0.065 * Math.sin(tNorm * Math.PI * 2)));
        x = h.x0 + (h.x1 - h.x0) * u;
        y = h.y0 + (h.y1 - h.y0) * u - 4 * h.peak * u * (1 - u);
        // Gentle vertical velocity stretch, subtle soft cushion near bottom
        const vel = Math.abs(1 - 2 * u);
        sy = 0.94 + vel * 0.16;
        sx = 1 / Math.sqrt(sy);
        if (h.fadeOut && tNorm > 0.72) {
          opacity = Math.max(0, 1 - (tNorm - 0.72) / 0.28);
        }
      } else {
        // Brief cushioned pause on impact
        triggerLanding(hopIdx);
        const p = Math.min(1, (cursor - h.airMs) / (h.pauseMs || 1));
        const squash = Math.sin(p * Math.PI);
        x = h.x1;
        y = h.y1 + squash * 2.5;
        sy = 1 - squash * 0.16;
        sx = 1 + squash * 0.14;
      }

      orbEl.style.opacity = String(opacity);
      orbEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      orbEl.style.opacity = '';
      orbEl.style.transform = '';
    };
  }

  function initWordmarkBounce() {
    const wm = document.getElementById('wordmarkAnim');
    if (!wm) return;
    const dot = wm.querySelector('.wm-dot');
    const chars = Array.from(wm.querySelectorAll('.wm-ch'));
    if (!dot || !chars.length) return;

    let playing = false;
    let cancelHop = null;

    window.addEventListener('resize', () => {
      if (cancelHop) {
        cancelHop();
        cancelHop = null;
        playing = false;
      }
    });

    const triggerWordmarkHop = () => {
      if (prefersReduced || playing) return;
      playing = true;

      const dotRect = dot.getBoundingClientRect();
      const visibleChars = chars.filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      const points = visibleChars.map((el) => {
        const r = el.getBoundingClientRect();
        const ch = (el.textContent || '').trim();
        const tall = /[A-Zbdfhiklt]/.test(ch);
        return {
          x: Math.round(r.left + r.width * 0.5 - dotRect.width * 0.5 - dotRect.left),
          y: tall ? -10 : -7,
          el
        };
      });

      if (points.length >= 2 && Math.abs(points[0].x) > 10 && Math.abs(points[0].x) < 240) {
        const hops = [];
        for (let i = 0; i < points.length; i++) {
          const prev = i === 0 ? { x: 0, y: 0 } : points[i - 1];
          const cur = points[i];
          const span = Math.abs(cur.x - prev.x);
          const isGap = span > 16;
          hops.push({
            x0: prev.x,
            y0: prev.y,
            x1: cur.x,
            y1: cur.y,
            peak: i === 0 ? 24 : isGap ? 14 : 11,
            airMs: i === 0 ? 600 : isGap ? 280 : 220,
            pauseMs: i === 0 ? 80 : 60,
            el: cur.el
          });
        }
        const tail = points[points.length - 1];
        hops.push({ x0: tail.x, y0: tail.y, x1: 0, y1: 0, peak: 12, airMs: 250, pauseMs: 80, el: dot });
        hops.push({ x0: 0, y0: 0, x1: 0, y1: 0, peak: 5, airMs: 285, pauseMs: 45 });

        cancelHop = runParabolicHops(
          dot,
          hops,
          (idx, hop) => {
            if (idx < points.length && hop.el) springCushion(hop.el, 3, 0, 600);
          },
          () => {
            cancelHop = null;
            playing = false;
          }
        );
      } else {
        cancelHop = runParabolicHops(
          dot,
          [
            { x0: 0, y0: 0, x1: 0, y1: 0, peak: 12, airMs: 740, pauseMs: 115 },
            { x0: 0, y0: 0, x1: 0, y1: 0, peak: 5, airMs: 430, pauseMs: 55 }
          ],
          null,
          () => {
            cancelHop = null;
            playing = false;
          }
        );
      }
    };

    const link = wm.closest('.wordmark') || wm;
    link.addEventListener('mouseenter', triggerWordmarkHop);
    link.addEventListener('click', triggerWordmarkHop);

    if (!prefersReduced) {
      window.setTimeout(triggerWordmarkHop, 550);
    }
  }

  let drawHeroStage = () => {};

  function initHeroStage() {
    const canvas = document.getElementById('heroStageCanvas');
    const stageCode = document.getElementById('hsStageCode');
    const nodes = Array.from(document.querySelectorAll('.hs-node[data-hs-mode]'));
    const stageCard = document.querySelector('.hero-stage');
    if (!canvas || !nodes.length) return;

    const STAGE_LABELS = {
      foundation: 'STAGE 01 // CSE + SAP B1 + PANDAS',
      market: 'STAGE 02 // MARKET IMPACT',
      ops: 'STAGE 03 // MBA OPS STRATEGY'
    };

    const order = ['foundation', 'market', 'ops'];
    let mode = 'market';
    let t = 0;
    let hovering = false;
    let visible = true;

    const ctx = canvas.getContext('2d');

    drawHeroStage = () => {
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const cw = rect.width;
      const ch = rect.height;
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = 'rgba(12, 14, 20, 0.52)';
      ctx.fillRect(0, 0, cw, ch);

      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let x = 20; x < cw; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
        ctx.stroke();
      }
      for (let y = 20; y < ch; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
        ctx.stroke();
      }

      if (mode === 'foundation') {
        const pts = [
          { x: cw * 0.2, y: ch * 0.56, lbl: 'CSE 24', c: '#60a5fa' },
          { x: cw * 0.42, y: ch * 0.34, lbl: 'SAP B1', c: '#34d399' },
          { x: cw * 0.62, y: ch * 0.62, lbl: 'SQL', c: '#fbbf24' },
          { x: cw * 0.82, y: ch * 0.38, lbl: 'PANDAS', c: '#ff6b57' }
        ];
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        pts.forEach((p, i) => {
          const pulse = 1 + 0.18 * Math.sin(t * 2 + i);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 13 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = p.c;
          ctx.fill();
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(p.lbl, p.x, p.y + 22);
        });
      } else if (mode === 'market') {
        const hub = { x: cw * 0.22, y: ch * 0.52 };
        const beats = [
          { x: cw * 0.52, y: ch * 0.28 },
          { x: cw * 0.72, y: ch * 0.22 },
          { x: cw * 0.60, y: ch * 0.50 },
          { x: cw * 0.82, y: ch * 0.44 },
          { x: cw * 0.54, y: ch * 0.72 },
          { x: cw * 0.78, y: ch * 0.68 }
        ];

        const rad = 26 + ((t * 18) % 44);
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(16, 185, 129, ${Math.max(0, 0.5 - rad / 140)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        beats.forEach((b, i) => {
          ctx.beginPath();
          ctx.moveTo(hub.x, hub.y);
          ctx.quadraticCurveTo((hub.x + b.x) * 0.5, (hub.y + b.y) * 0.5 - 18, b.x, b.y);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255, 107, 87, 0.45)';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          const prog = (t * 0.45 + i * 0.16) % 1;
          const inv = 1 - prog;
          const qx = inv * inv * hub.x + 2 * inv * prog * ((hub.x + b.x) * 0.5) + prog * prog * b.x;
          const qy = inv * inv * hub.y + 2 * inv * prog * ((hub.y + b.y) * 0.5 - 18) + prog * prog * b.y;
          ctx.beginPath();
          ctx.arc(qx, qy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#10b981' : '#ff6b57';
          ctx.fill();
        });

        ctx.beginPath();
        ctx.arc(hub.x, hub.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#10b981';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      } else {
        const arc = [
          { x: cw * 0.18, y: ch * 0.68, lbl: '’24 CSE', c: '#60a5fa' },
          { x: cw * 0.50, y: ch * 0.46, lbl: '’25–26 OPS', c: '#34d399' },
          { x: cw * 0.82, y: ch * 0.26, lbl: '’28 MBA', c: '#ff6b57' }
        ];
        const cpX = cw * 0.48;
        const cpY = ch * 0.62;
        ctx.beginPath();
        ctx.moveTo(arc[0].x, arc[0].y);
        ctx.quadraticCurveTo(cpX, cpY, arc[2].x, arc[2].y);
        ctx.strokeStyle = 'rgba(255, 107, 87, 0.65)';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        const cometNorm = (t * 0.35) % 1;
        const inv = 1 - cometNorm;
        const cx = inv * inv * arc[0].x + 2 * inv * cometNorm * cpX + cometNorm * cometNorm * arc[2].x;
        const cy = inv * inv * arc[0].y + 2 * inv * cometNorm * cpY + cometNorm * cometNorm * arc[2].y;
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 107, 87, 0.28)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        arc.forEach((n, idx) => {
          const pulse = 1 + 0.14 * Math.sin(t * 2 + idx);
          ctx.beginPath();
          ctx.arc(n.x, n.y, 12 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = n.c;
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#f4f4f6';
          ctx.fillText(n.lbl, n.x, n.y + 22);
        });
      }

      ctx.restore();
    };

    function setMode(nextMode) {
      mode = STAGE_LABELS[nextMode] ? nextMode : 'market';
      if (stageCode) stageCode.textContent = STAGE_LABELS[mode];
      const stagePhoto = document.getElementById('hsPhoto');
      const STAGE_PHOTOS = {
        foundation: 'assets/photos/analytics.jpg',
        market: 'assets/photos/cavinkare.jpg',
        ops: 'assets/photos/lpu.jpg'
      };
      if (stagePhoto && STAGE_PHOTOS[mode] && stagePhoto.getAttribute('src') !== STAGE_PHOTOS[mode]) {
        stagePhoto.setAttribute('src', STAGE_PHOTOS[mode]);
      }
      nodes.forEach((btn) => {
        const on = btn.dataset.hsMode === mode;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
      drawHeroStage();
    }

    nodes.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.dataset.hsMode || 'market');
      });
    });

    if (stageCard) {
      stageCard.addEventListener('mouseenter', () => { hovering = true; });
      stageCard.addEventListener('mouseleave', () => { hovering = false; });
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      obs.observe(canvas);
    }

    window.addEventListener('resize', drawHeroStage);
    setMode('market');

    if (!prefersReduced) {
      const tick = () => {
        if (visible && !document.hidden) {
          t += 0.024;
          drawHeroStage();
        }
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);

      window.setInterval(() => {
        if (!hovering && visible && !document.hidden) {
          const next = order[(order.indexOf(mode) + 1) % order.length];
          setMode(next);
        }
      }, 3600);
    }
  }

  let drawReelFrame = () => {};

  function initReelBand() {
    const stage = document.getElementById('cutoutStage');
    const reelPhoto = document.getElementById('reelPhoto');
    const canvas = document.getElementById('reelCanvas');
    const counter = document.getElementById('reelCounter');
    const caption = document.getElementById('reelCaption');
    const maskText = document.getElementById('cutoutMaskText');
    const strokeText = document.getElementById('cutoutStrokeText');
    const cycleBtn = document.getElementById('reelCycleBtn');
    const tablist = document.querySelector('.reel-tabs');
    const tabs = tablist ? Array.from(tablist.querySelectorAll('.reel-tab')) : [];
    if (!stage || !canvas || !tabs.length) return;

    let currentIdx = 0;
    let isPaused = false;
    let isHovering = false;
    let isVisible = true;
    let phase = 0;
    let intervalId = 0;

    const ctx = canvas.getContext('2d');

    drawReelFrame = () => {
      if (!ctx) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const slide = SLIDES[currentIdx];
      ctx.save();
      ctx.scale(dpr, dpr);
      const cw = rect.width;
      const ch = rect.height;

      ctx.clearRect(0, 0, cw, ch);
      const grad = ctx.createLinearGradient(0, 0, cw, ch);
      grad.addColorStop(0, 'rgba(17, 18, 24, 0.36)');
      grad.addColorStop(0.5, slide.accent);
      grad.addColorStop(1, 'rgba(24, 24, 31, 0.42)');
      ctx.save();
      ctx.globalAlpha = 0.46;
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);
      ctx.restore();

      ctx.strokeStyle = 'rgba(255,255,255,0.42)';
      ctx.fillStyle = 'rgba(255,255,255,0.48)';
      ctx.lineWidth = 1.5;

      if (slide.mode === 'nodes') {
        for (let i = 0; i < 6; i++) {
          const x = (cw / 7) * (i + 1);
          const y = ch * 0.5 + Math.sin(phase * 1.6 + i * 0.9) * (ch * 0.18);
          if (i > 0) {
            const px = (cw / 7) * i;
            const py = ch * 0.5 + Math.sin(phase * 1.6 + (i - 1) * 0.9) * (ch * 0.18);
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (slide.mode === 'bars') {
        const count = 12;
        const barW = cw / (count * 1.7);
        for (let i = 0; i < count; i++) {
          const bh = (0.35 + 0.45 * Math.abs(Math.sin(phase + i * 0.45))) * ch;
          const x = ((i + 0.5) / count) * cw - barW / 2;
          ctx.fillRect(x, ch - bh, barW, bh);
        }
      } else if (slide.mode === 'grid') {
        const step = 36;
        for (let x = 0; x < cw; x += step) {
          ctx.beginPath();
          ctx.moveTo(x + (phase * 16) % step, 0);
          ctx.lineTo(x + (phase * 16) % step, ch);
          ctx.stroke();
        }
        for (let y = 0; y < ch; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(cw, y);
          ctx.stroke();
        }
      } else {
        for (let j = 0; j < 3; j++) {
          ctx.beginPath();
          for (let x = 0; x <= cw; x += 14) {
            const y = ch * 0.5 + Math.sin(x * 0.015 + phase * (1.2 + j * 0.35) + j) * (ch * 0.22);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    function applySlide(idx, popWord = true) {
      currentIdx = ((idx % SLIDES.length) + SLIDES.length) % SLIDES.length;
      const slide = SLIDES[currentIdx];

      if (reelPhoto && slide.photo && reelPhoto.getAttribute('src') !== slide.photo) {
        reelPhoto.setAttribute('src', slide.photo);
      }
      if (counter) counter.textContent = slide.counter;
      if (caption) caption.textContent = slide.caption;
      if (maskText) maskText.textContent = slide.word;
      if (strokeText) strokeText.textContent = slide.word;

      tabs.forEach((tab, i) => {
        const selected = i === currentIdx;
        tab.classList.toggle('active', selected);
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.tabIndex = selected ? 0 : -1;
        if (selected) stage.setAttribute('aria-labelledby', tab.id);
      });

      if (popWord && !prefersReduced) {
        stage.classList.remove('cutout-word-pop');
        void stage.offsetWidth;
        stage.classList.add('cutout-word-pop');
      }

      drawReelFrame();
    }

    const tick = () => {
      if (!prefersReduced && isVisible && !document.hidden) {
        phase += 0.025;
        drawReelFrame();
      }
      window.requestAnimationFrame(tick);
    };

    const startTimer = () => {
      window.clearInterval(intervalId);
      if (prefersReduced) return;
      intervalId = window.setInterval(() => {
        if (!isPaused && !isHovering && isVisible && !document.hidden) {
          applySlide(currentIdx + 1, true);
        }
      }, 1100);
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        applySlide(idx, true);
        startTimer();
      });
    });

    bindTablistArrows(tablist, (tab, idx) => {
      applySlide(idx, true);
      startTimer();
    });

    if (tablist) {
      tablist.addEventListener('mouseenter', () => { isHovering = true; });
      tablist.addEventListener('mouseleave', () => { isHovering = false; });
      tablist.addEventListener('focusin', () => { isHovering = true; });
      tablist.addEventListener('focusout', () => { isHovering = false; });
    }

    if (cycleBtn) {
      cycleBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        cycleBtn.setAttribute('aria-pressed', String(!isPaused));
        cycleBtn.textContent = isPaused ? 'Play reel ▶' : 'Pause reel ⏸';
      });
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      obs.observe(stage);
    }

    window.addEventListener('resize', drawReelFrame);
    applySlide(0, false);
    if (!prefersReduced) {
      window.requestAnimationFrame(tick);
      startTimer();
    }
  }

  function initWorkGrid(openCaseFn) {
    const tablist = document.querySelector('#work .filter-chips[role="tablist"]');
    const tabs = tablist ? Array.from(tablist.querySelectorAll('[role="tab"]')) : [];
    const cards = Array.from(document.querySelectorAll('#workGrid .case-card'));
    const workGrid = document.getElementById('workGrid');
    const workLedger = document.getElementById('workLedger');
    const ledgerRows = Array.from(document.querySelectorAll('#workLedger .ledger-row'));
    const viewGalleryBtn = document.getElementById('workViewGallery');
    const viewLedgerBtn = document.getElementById('workViewLedger');

    function setWorkView(mode) {
      const isLedger = mode === 'ledger';
      if (workGrid) workGrid.hidden = isLedger;
      if (workLedger) workLedger.hidden = !isLedger;
      if (viewGalleryBtn) {
        viewGalleryBtn.classList.toggle('active', !isLedger);
        viewGalleryBtn.setAttribute('aria-pressed', String(!isLedger));
      }
      if (viewLedgerBtn) {
        viewLedgerBtn.classList.toggle('active', isLedger);
        viewLedgerBtn.setAttribute('aria-pressed', String(isLedger));
      }
    }

    viewGalleryBtn?.addEventListener('click', () => setWorkView('gallery'));
    viewLedgerBtn?.addEventListener('click', () => setWorkView('ledger'));

    function applyFilter(filterKey, activeTab) {
      tabs.forEach((t) => {
        const selected = t === activeTab || t.dataset.workFilter === filterKey;
        t.classList.toggle('active', selected);
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.tabIndex = selected ? 0 : -1;
        if (selected) {
          workGrid?.setAttribute('aria-labelledby', t.id);
        }
      });

      cards.forEach((card) => {
        const domains = (card.dataset.domain || '').split(/\s+/);
        card.hidden = !(filterKey === 'all' || domains.includes(filterKey));
      });

      let visibleNum = 0;
      ledgerRows.forEach((row) => {
        const domains = (row.dataset.domain || '').split(/\s+/);
        const show = filterKey === 'all' || domains.includes(filterKey);
        row.hidden = !show;
        if (show) {
          visibleNum += 1;
          const idxEl = row.querySelector('.ledger-idx');
          if (idxEl) idxEl.textContent = visibleNum < 10 ? `0${visibleNum}` : String(visibleNum);
        }
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyFilter(tab.dataset.workFilter || 'all', tab);
      });
    });

    bindTablistArrows(tablist, (tab) => {
      applyFilter(tab.dataset.workFilter || 'all', tab);
    });

    cards.forEach((card) => {
      card.addEventListener('click', (e) => {
        const key = card.dataset.case;
        if (!key) return;
        const trigger = e.target.closest('[data-open-case]') || card;
        openCaseFn(key, trigger);
      });
    });

    ledgerRows.forEach((row) => {
      row.addEventListener('click', () => {
        const key = row.dataset.case;
        if (key) openCaseFn(key, row);
      });
    });
  }

  let drawOpsLab = () => {};

  function initOpsLab() {
    const tablist = document.querySelector('#lab [role="tablist"]');
    const tab0 = document.getElementById('labTab0');
    const tab1 = document.getElementById('labTab1');
    const panelDispatch = document.getElementById('labDispatch');
    const panelNegotiation = document.getElementById('labNegotiation');

    const beatBtns = Array.from(document.querySelectorAll('.lab-beat[data-lab-beat]'));
    const beatMetric = document.getElementById('labBeatMetric');
    const roleLens = document.getElementById('labRoleLens');
    const beatFocus = document.getElementById('labBeatFocus');
    const stageStatus = document.getElementById('labStageStatus');
    const canvas = document.getElementById('opsLabCanvas');

    const slider = document.getElementById('negotiationSlider');
    const leverValLabel = document.getElementById('leverValLabel');
    const bloomStatus = document.getElementById('bloomTermStatus');
    const bloomBadge = document.getElementById('bloomLeverBadge');
    const barCost = document.getElementById('bloomBarCost');
    const barSupply = document.getElementById('bloomBarSupply');
    const barReady = document.getElementById('bloomBarReady');

    let activeBeat = 0;

    function switchLabMode(mode, activeTab) {
      const isDispatch = mode === 'dispatch';
      if (tab0) {
        tab0.classList.toggle('active', isDispatch);
        tab0.setAttribute('aria-selected', String(isDispatch));
        tab0.tabIndex = isDispatch ? 0 : -1;
      }
      if (tab1) {
        tab1.classList.toggle('active', !isDispatch);
        tab1.setAttribute('aria-selected', String(!isDispatch));
        tab1.tabIndex = !isDispatch ? 0 : -1;
      }
      if (panelDispatch) panelDispatch.hidden = !isDispatch;
      if (panelNegotiation) panelNegotiation.hidden = isDispatch;
      if (isDispatch) window.requestAnimationFrame(drawOpsLab);
      if (activeTab) activeTab.focus();
    }

    if (tab0 && tab1) {
      tab0.addEventListener('click', () => switchLabMode('dispatch'));
      tab1.addEventListener('click', () => switchLabMode('negotiation'));
      bindTablistArrows(tablist, (tab) => {
        switchLabMode(tab.dataset.labMode || 'dispatch', tab);
      });
    }

    let labPhase = 0;
    let labVisible = true;

    drawOpsLab = () => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const cw = rect.width;
      const ch = rect.height;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cw, ch);

      // Subtle atmospheric backdrop veil preserving 2K Mumbai corridor below
      const veil = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 24, cw * 0.5, ch * 0.5, cw * 0.72);
      veil.addColorStop(0, 'rgba(13, 18, 30, 0.52)');
      veil.addColorStop(1, 'rgba(9, 12, 20, 0.84)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, cw, ch);

      // Concentric radar distance rings around active beat
      const curBeat = LAB_BEATS[activeBeat];
      const curX = curBeat.x * cw;
      const curY = curBeat.y * ch;
      [44, 88, 138].forEach((rad, ri) => {
        ctx.beginPath();
        ctx.arc(curX, curY, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(110, 231, 183, ${0.14 - ri * 0.035})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Soft warm glow spotlight on selected territory beat
      const spot = ctx.createRadialGradient(curX, curY, 4, curX, curY, 76);
      spot.addColorStop(0, 'rgba(255, 107, 87, 0.28)');
      spot.addColorStop(1, 'rgba(255, 107, 87, 0)');
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.arc(curX, curY, 76, 0, Math.PI * 2);
      ctx.fill();

      // Smooth curved quadratic supply corridor between consecutive beats
      const segs = [];
      for (let i = 0; i < LAB_BEATS.length - 1; i++) {
        const a = LAB_BEATS[i];
        const b = LAB_BEATS[i + 1];
        const ax = a.x * cw;
        const ay = a.y * ch;
        const bx = b.x * cw;
        const by = b.y * ch;
        const cx = (ax + bx) * 0.5;
        const cy = (ay + by) * 0.5 + (i % 2 === 0 ? -24 : 24);
        segs.push({ ax, ay, cx, cy, bx, by });

        const pathGrad = ctx.createLinearGradient(ax, ay, bx, by);
        pathGrad.addColorStop(0, 'rgba(16, 185, 129, 0.72)');
        pathGrad.addColorStop(1, 'rgba(96, 165, 250, 0.72)');
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(cx, cy, bx, by);
        ctx.strokeStyle = pathGrad;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }

      // Continuous animated dispatch carrier pulse gliding across segments
      if (!prefersReduced && segs.length) {
        const raw = (labPhase * 0.42) % segs.length;
        const segIdx = Math.floor(raw);
        const u = raw - segIdx;
        const inv = 1 - u;
        const s = segs[segIdx];
        const px = inv * inv * s.ax + 2 * inv * u * s.cx + u * u * s.bx;
        const py = inv * inv * s.ay + 2 * inv * u * s.cy + u * u * s.by;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      LAB_BEATS.forEach((b, i) => {
        const px = b.x * cw;
        const py = b.y * ch;
        const isCurrent = i === activeBeat;

        if (isCurrent) {
          const halo = 18 + Math.sin(labPhase * 3) * 3;
          ctx.beginPath();
          ctx.arc(px, py, halo, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 107, 87, 0.24)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, isCurrent ? 9.5 : 6.5, 0, Math.PI * 2);
        ctx.fillStyle = isCurrent ? '#ff6b57' : '#10b981';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = isCurrent ? '#ffffff' : '#cbd5e1';
        ctx.fillText(b.code, px, py - 15);
      });

      // Frosted beat telemetry tag anchored cleanly near active beat
      const tagText = `${curBeat.code} · ${curBeat.metric}`;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      const padX = 10;
      const boxW = Math.ceil(ctx.measureText(tagText).width) + padX * 2;
      const boxH = 22;
      const boxX = Math.max(10, Math.min(cw - boxW - 10, curX - boxW * 0.5));
      const boxY = Math.min(ch - boxH - 10, Math.max(10, curY + 22));
      ctx.fillStyle = 'rgba(11, 14, 22, 0.86)';
      ctx.strokeStyle = 'rgba(255, 107, 87, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(boxX, boxY, boxW, boxH, 999);
      else ctx.rect(boxX, boxY, boxW, boxH);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(tagText, boxX + boxW * 0.5, boxY + 14.5);

      ctx.restore();
    };

    function selectBeat(idx) {
      activeBeat = Math.max(0, Math.min(LAB_BEATS.length - 1, idx));
      const beat = LAB_BEATS[activeBeat];
      beatBtns.forEach((btn, i) => {
        const on = i === activeBeat;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
      if (beatMetric) beatMetric.textContent = beat.metric;
      if (roleLens) roleLens.textContent = beat.role;
      if (beatFocus) beatFocus.textContent = beat.focus;
      if (stageStatus) stageStatus.textContent = `ACTIVE ROUTE: BEAT ${beat.code.slice(1)} // ${beat.name}`;
      drawOpsLab();
    }

    beatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectBeat(Number(btn.dataset.labBeat || 0));
      });
    });

    if (canvas) {
      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        let closestIdx = activeBeat;
        let closestDist = Infinity;
        LAB_BEATS.forEach((b, i) => {
          const dist = Math.hypot(b.x * rect.width - cx, b.y * rect.height - cy);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = i;
          }
        });
        if (closestDist < 48) selectBeat(closestIdx);
      });
    }

    function updateBloomLever(val) {
      const cfg = BLOOM_LEVERS[Number(val)] || BLOOM_LEVERS[3];
      if (leverValLabel) leverValLabel.textContent = cfg.label;
      if (bloomStatus) bloomStatus.textContent = cfg.status;
      if (bloomBadge) bloomBadge.textContent = cfg.badge;
      if (barCost) barCost.style.width = `${cfg.cost}%`;
      if (barSupply) barSupply.style.width = `${cfg.supply}%`;
      if (barReady) barReady.style.width = `${cfg.ready}%`;
    }

    if (slider) {
      slider.addEventListener('input', () => updateBloomLever(slider.value));
      updateBloomLever(slider.value);
    }

    if (canvas && 'IntersectionObserver' in window) {
      const labObs = new IntersectionObserver((entries) => {
        labVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      labObs.observe(canvas);
    }

    if (!prefersReduced) {
      const labTick = () => {
        if (labVisible && !document.hidden && panelDispatch && !panelDispatch.hidden) {
          labPhase += 0.025;
          drawOpsLab();
        }
        window.requestAnimationFrame(labTick);
      };
      window.requestAnimationFrame(labTick);
    }

    window.addEventListener('resize', drawOpsLab);
    selectBeat(0);
  }

  function initModals() {
    const caseModal = document.getElementById('caseModal');
    const caseCloseBtn = document.getElementById('caseModalClose');
    const casePrevBtn = document.getElementById('casePrevBtn');
    const caseNextBtn = document.getElementById('caseNextBtn');
    const caseIdxEl = document.getElementById('caseModalIndex');
    const caseKicker = document.getElementById('caseModalKicker');
    const caseTitle = document.getElementById('caseModalTitle');
    const caseMetrics = document.getElementById('caseModalMetrics');
    const caseChallenge = document.getElementById('caseModalChallenge');
    const caseTradeoff = document.getElementById('caseModalTradeoff');
    const caseProcess = document.getElementById('caseModalProcess');
    const caseImpact = document.getElementById('caseModalImpact');
    const caseTags = document.getElementById('caseModalTags');
    const caseContactBtn = document.getElementById('caseModalContactBtn');
    const caseUrl = document.getElementById('caseModalUrl');
    const caseVisual = document.getElementById('caseModalVisual');

    const contactModal = document.getElementById('contactModal');
    const contactCloseBtn = document.getElementById('contactModalClose');
    const contactForm = document.getElementById('contactForm');
    const formName = document.getElementById('formName');
    const formEmail = document.getElementById('formEmail');
    const formRole = document.getElementById('formRole');
    const formMsg = document.getElementById('formMsg');
    const deliveryBar = document.getElementById('contactDeliveryBar');
    const gmailLink = document.getElementById('gmailComposeLink');
    const mailtoLink = document.getElementById('mailtoFallbackLink');
    const copyInquiryBtn = document.getElementById('copyInquiryBtn');

    let currentCaseIdx = 0;
    let lastTrigger = null;

    function renderCase(key) {
      const idx = CASE_ORDER.indexOf(key);
      currentCaseIdx = idx === -1 ? 0 : idx;
      const data = CASES[CASE_ORDER[currentCaseIdx]];
      if (!data) return;

      if (caseIdxEl) caseIdxEl.textContent = `0${currentCaseIdx + 1} / 0${CASE_ORDER.length}`;
      if (caseKicker) caseKicker.textContent = data.kicker;
      if (caseTitle) caseTitle.textContent = data.title;
      if (caseChallenge) caseChallenge.textContent = data.challenge;
      if (caseTradeoff) caseTradeoff.textContent = data.tradeoff;
      if (caseImpact) caseImpact.textContent = data.impact;
      if (caseUrl) caseUrl.textContent = data.url;

      if (caseProcess) {
        caseProcess.innerHTML = data.process.map((step) => `<li>${step}</li>`).join('');
      }

      if (caseMetrics) {
        caseMetrics.innerHTML = data.metrics
          .map((m) => `<div class="modal__metric"><strong>${m.val}</strong><span>${m.label}</span></div>`)
          .join('');
      }

      if (caseTags) {
        caseTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
      }

      if (caseVisual) {
        const deckMod = data.theme === 'emerald' || data.theme === 'sage' || data.theme === 'steel'
          ? ` modal-deck--${data.theme}`
          : '';
        const tilesHtml = data.deckTiles
          .map((t) => `<div class="modal-deck__tile"><strong>${t.val}</strong><span>${t.label}</span></div>`)
          .join('');
        caseVisual.innerHTML = `
          <figure class="modal-photo-frame">
            <img src="${data.photo}" alt="${data.photoAlt}" loading="eager" decoding="async" />
            <figcaption class="modal-photo-credit mono">${data.photoCredit}</figcaption>
          </figure>
          <div class="modal-deck${deckMod}">
            <div class="modal-deck__head">
              <span>${data.deckLabel}</span>
              <span>VERIFIED PROOF</span>
            </div>
            <div class="modal-deck__grid">${tilesHtml}</div>
            <div class="modal-deck__spark-label">${data.deckSpark}</div>
          </div>
        `;
      }
    }

    function openCase(key, triggerEl) {
      if (!caseModal) return;
      lastTrigger = triggerEl || document.activeElement;
      renderCase(key);
      if (!caseModal.open) {
        if (typeof caseModal.showModal === 'function') caseModal.showModal();
        else caseModal.setAttribute('open', '');
      }
      document.body.style.overflow = 'hidden';
      caseCloseBtn?.focus();
    }

    function closeCase() {
      if (!caseModal || !caseModal.open) return;
      if (typeof caseModal.close === 'function') caseModal.close();
      else caseModal.removeAttribute('open');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    function openContact(triggerEl, presetRole) {
      if (!contactModal) return;
      lastTrigger = triggerEl || document.activeElement;
      if (presetRole && formMsg && !formMsg.value.trim()) {
        formMsg.value = `Hi Jayesh — reaching out regarding ${presetRole}.`;
      }
      if (!contactModal.open) {
        if (typeof contactModal.showModal === 'function') contactModal.showModal();
        else contactModal.setAttribute('open', '');
      }
      document.body.style.overflow = 'hidden';
      formName?.focus();
    }

    function closeContact() {
      if (!contactModal || !contactModal.open) return;
      if (typeof contactModal.close === 'function') contactModal.close();
      else contactModal.removeAttribute('open');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    casePrevBtn?.addEventListener('click', () => {
      const prev = (currentCaseIdx - 1 + CASE_ORDER.length) % CASE_ORDER.length;
      renderCase(CASE_ORDER[prev]);
    });

    caseNextBtn?.addEventListener('click', () => {
      const next = (currentCaseIdx + 1) % CASE_ORDER.length;
      renderCase(CASE_ORDER[next]);
    });

    caseContactBtn?.addEventListener('click', () => {
      const activeCase = CASES[CASE_ORDER[currentCaseIdx]];
      closeCase();
      openContact(caseContactBtn, activeCase?.title || 'Product & Operations Roles');
    });

    caseCloseBtn?.addEventListener('click', closeCase);
    caseModal?.addEventListener('click', (e) => {
      if (e.target === caseModal) closeCase();
    });
    caseModal?.addEventListener('close', () => {
      document.body.style.overflow = '';
    });

    document.querySelectorAll('[data-open-contact]').forEach((btn) => {
      btn.addEventListener('click', () => openContact(btn));
    });

    const ctaQuickForm = document.getElementById('ctaQuickForm');
    const ctaQuickInput = document.getElementById('ctaQuickInput');
    ctaQuickForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = (ctaQuickInput?.value || '').trim();
      if (note && formMsg) {
        formMsg.value = note;
      }
      openContact(ctaQuickInput || ctaQuickForm);
    });

    contactCloseBtn?.addEventListener('click', closeContact);
    contactModal?.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContact();
    });
    contactModal?.addEventListener('close', () => {
      document.body.style.overflow = '';
    });

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (formName?.value || '').trim();
        const email = (formEmail?.value || '').trim();
        const role = (formRole?.value || 'Product & Operations').trim();
        const msg = (formMsg?.value || '').trim();

        const subject = `[Portfolio Inquiry] ${role}${name ? ` — ${name}` : ''}`;
        const body = `From: ${name || 'Hiring Team'}${email ? ` (${email})` : ''}\nRole / Topic: ${role}\n\n${msg}`;
        const encSub = encodeURIComponent(subject);
        const encBody = encodeURIComponent(body);

        if (gmailLink) {
          gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=jayeshsingh9b@gmail.com&su=${encSub}&body=${encBody}`;
        }
        if (mailtoLink) {
          mailtoLink.href = `mailto:jayeshsingh9b@gmail.com?subject=${encSub}&body=${encBody}`;
        }
        if (deliveryBar) deliveryBar.hidden = false;
        showToast('Delivery options ready — pick Gmail, Mail App, or Copy');
      });
    }

    copyInquiryBtn?.addEventListener('click', () => {
      const name = (formName?.value || 'Hiring Team').trim();
      const email = (formEmail?.value || '').trim();
      const role = (formRole?.value || 'Product & Operations').trim();
      const msg = (formMsg?.value || '').trim();
      copyText(
        `To: jayeshsingh9b@gmail.com\nFrom: ${name}${email ? ` <${email}>` : ''}\nTopic: ${role}\n\n${msg}`,
        'inquiry draft'
      );
    });

    return { openCase };
  }

  let apiResumeTargetPromise = null;
  function resolveResumeTarget(inlineMode, fallbackPath) {
    const defPath = fallbackPath || 'resume/Jayesh_Singh_Resume.pdf';
    if (!window.location.protocol.startsWith('http')) {
      return Promise.resolve({ href: defPath, filename: defPath.split('/').pop() || 'Jayesh_Singh_Resume.pdf' });
    }
    if (!apiResumeTargetPromise) {
      apiResumeTargetPromise = fetch('/api/resume?meta=1', { method: 'GET' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && (data.found || data.ok) && data.file) {
            return { type: 'api', filename: data.file };
          }
          return null;
        })
        .catch(() => null)
        .then(async (apiRes) => {
          if (apiRes) return apiRes;
          try {
            const dirRes = await fetch('/resume/', { method: 'GET' });
            if (dirRes.ok) {
              const html = await dirRes.text();
              const doc = new DOMParser().parseFromString(html, 'text/html');
              const pdfLink = Array.from(doc.querySelectorAll('a'))
                .map((a) => a.getAttribute('href') || '')
                .find((href) => /\.pdf$/i.test(href) && !href.startsWith('..'));
              if (pdfLink) {
                const cleanFile = decodeURIComponent(pdfLink.split('/').pop() || 'Jayesh_Singh_Resume.pdf');
                return { type: 'static', href: `/resume/${cleanFile}`, filename: cleanFile };
              }
            }
          } catch (_) {}
          return { type: 'static', href: defPath, filename: defPath.split('/').pop() || 'Jayesh_Singh_Resume.pdf' };
        });
    }
    return apiResumeTargetPromise.then((resolved) => {
      if (resolved.type === 'api') {
        return {
          href: inlineMode ? '/api/resume?inline=1' : '/api/resume',
          filename: resolved.filename
        };
      }
      return { href: resolved.href, filename: resolved.filename };
    });
  }

  function initNavAndActions() {
    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('hdrProgress');
    const nav = document.getElementById('primaryNav');
    const navSlider = document.getElementById('navSlider');
    const navLinks = nav ? Array.from(nav.querySelectorAll('.nav__link')) : [];
    const sections = navLinks
      .map((link) => ({ link, sec: document.getElementById(link.dataset.section || '') }))
      .filter((item) => item.sec);

    const themeBtn = document.getElementById('themeToggleBtn');
    const menuBtn = document.getElementById('menuBtn');
    const drawer = document.getElementById('mobileNav');
    const drawerClose = document.getElementById('mobileNavClose');

    function moveSlider(activeLink) {
      if (!navSlider || !activeLink || !nav || nav.offsetParent === null) return;
      navSlider.style.width = `${activeLink.offsetWidth}px`;
      navSlider.style.transform = `translateX(${activeLink.offsetLeft - 4}px)`;
      navSlider.classList.add('is-ready');
    }

    function updateScrollUI() {
      const sy = window.scrollY || window.pageYOffset || 0;
      header?.classList.toggle('is-scrolled', sy > 12);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && docH > 0) {
        const pct = Math.max(0, Math.min(1, sy / docH));
        progress.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      if (sections.length) {
        let active = sections[0];
        const marker = sy + 140;
        for (const item of sections) {
          if (item.sec.offsetTop <= marker) active = item;
        }
        navLinks.forEach((l) => l.classList.toggle('active', l === active.link));
        moveSlider(active.link);
      }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI);
    window.requestAnimationFrame(updateScrollUI);

    function applyTheme(dark) {
      if (dark) document.documentElement.setAttribute('data-theme', 'dark');
      else document.documentElement.removeAttribute('data-theme');
      const tc = document.querySelector('meta[name="theme-color"]');
      if (tc) tc.setAttribute('content', dark ? '#0B0B0F' : '#FFFFFF');
      if (themeBtn) {
        themeBtn.setAttribute('aria-pressed', String(dark));
        themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      }
      drawOpsLab();
      drawReelFrame();
      drawHeroStage();
    }

    let savedDark = false;
    try {
      savedDark = window.localStorage.getItem('jayesh_theme') === 'dark';
    } catch (_) {
      savedDark = false;
    }
    applyTheme(savedDark);

    themeBtn?.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'dark';
      applyTheme(isDark);
      try {
        window.localStorage.setItem('jayesh_theme', isDark ? 'dark' : 'light');
      } catch (_) {}
    });

    // Clean in-page anchor navigation without mutating URL hash
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href') || '';
        const targetId = href.slice(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        if (targetId === 'overview') {
          window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        } else {
          targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
        if (window.location.hash) {
          try {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          } catch (_) {}
        }
      });
    });

    // Ensure reload or clean landing always starts at Home top (#overview)
    const enforceHomeOnLoad = () => {
      const navEntries = window.performance && window.performance.getEntriesByType ? window.performance.getEntriesByType('navigation') : [];
      const isReload = (navEntries[0] && navEntries[0].type === 'reload') || (window.performance && window.performance.navigation && window.performance.navigation.type === 1);
      if (isReload && window.location.hash) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (_) {}
      }
      if (!window.location.hash || isReload) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        updateScrollUI();
      }
    };

    window.addEventListener('load', enforceHomeOnLoad);
    window.addEventListener('pageshow', (e) => {
      if (e.persisted || !window.location.hash) {
        enforceHomeOnLoad();
      }
    });
    enforceHomeOnLoad();

    document.querySelectorAll('[data-copy]').forEach((el) => {
      el.addEventListener('click', () => {
        const val = el.dataset.copy;
        if (val) copyText(val);
      });
    });

    document.querySelectorAll('[data-download-resume]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const { href, filename } = await resolveResumeTarget(false, btn.dataset.resumeFallback);
        const a = document.createElement('a');
        a.href = href;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast(`Downloading ${filename}`);
      });
    });

    document.querySelectorAll('[data-view-resume]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const { href } = await resolveResumeTarget(true, btn.dataset.resumeFallback);
        window.open(href, '_blank', 'noopener,noreferrer');
      });
    });

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        drawer.hidden = false;
        menuBtn.setAttribute('aria-expanded', 'true');
        drawerClose?.focus();
      });

      const closeDrawer = (restoreFocus = true) => {
        if (drawer.hidden) return;
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        if (restoreFocus) menuBtn.focus();
      };

      drawerClose?.addEventListener('click', () => closeDrawer(true));
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer(true);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) closeDrawer(true);
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => closeDrawer(false));
      });
      drawer.querySelectorAll('[data-open-contact], [data-download-resume]').forEach((btn) => {
        btn.addEventListener('click', () => closeDrawer(false));
      });
    }
  }

  function initCreativeMotion() {
    const countEls = Array.from(document.querySelectorAll('.count-up'));
    const footerKinetic = document.getElementById('footerKinetic');
    const footerYear = document.getElementById('footerYear');
    const istClock = document.getElementById('liveIstClock');

    if (footerYear) {
      footerYear.textContent = String(Math.max(2026, new Date().getFullYear()));
    }

    if (istClock) {
      const updateClock = () => {
        try {
          const fmt = new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          });
          istClock.textContent = `${fmt.format(new Date())} IST`;
        } catch (_) {
          istClock.textContent = 'IST';
        }
      };
      updateClock();
      window.setInterval(updateClock, 30000);
    }

    function animateCount(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = Number(el.dataset.countTo || 0);
      const prefix = el.dataset.countPrefix || '';
      const useLocale = target >= 1000;

      if (prefersReduced || !target) {
        el.textContent = `${prefix}${useLocale ? target.toLocaleString('en-IN') : target}`;
        return;
      }

      const start = performance.now();
      const dur = 700;
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);
        el.textContent = `${prefix}${useLocale ? val.toLocaleString('en-IN') : val}`;
        if (p < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${useLocale ? target.toLocaleString('en-IN') : target}`;
        }
      };
      window.requestAnimationFrame(step);
    }

    if (prefersReduced) {
      countEls.forEach(animateCount);
    } else if ('IntersectionObserver' in window) {
      const countObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      countEls.forEach(countObs.observe.bind(countObs));
    } else {
      countEls.forEach(animateCount);
    }

    if (footerKinetic) {
      const fkChars = Array.from(footerKinetic.querySelectorAll('.fk-ch'));
      const fkBall = footerKinetic.querySelector('.fk-ball');
      let fkBusy = false;
      let cancelFooterHop = null;

      window.addEventListener('resize', () => {
        if (cancelFooterHop) {
          cancelFooterHop();
          cancelFooterHop = null;
          fkBusy = false;
        }
      });

      // Gentle key-cushion response on hover
      fkChars.forEach((ch) => {
        ch.addEventListener('mouseenter', () => springCushion(ch, 6, 0, 560));
      });

      const playFooterWave = () => {
        if (prefersReduced || fkBusy || !fkChars.length || !fkBall) return;
        fkBusy = true;

        const hostRect = footerKinetic.getBoundingClientRect();
        const ballHalf = (fkBall.offsetWidth || 11) * 0.5;
        const pts = fkChars.map((el) => {
          const r = el.getBoundingClientRect();
          const ch = (el.textContent || '').trim();
          let yOffset = -Math.max(7, Math.min(10, Math.round(r.height * 0.16)));
          if (ch === '·') {
            yOffset = Math.round(r.height * 0.30) - 6;
          } else if (ch === '.') {
            yOffset = Math.round(r.height * 0.62) - 6;
          }
          return {
            x: Math.round(r.left - hostRect.left + r.width * 0.5 - ballHalf),
            y: Math.round(r.top - hostRect.top + yOffset),
            el
          };
        });

        const hops = [];
        for (let i = 0; i < pts.length; i++) {
          const prev = i === 0 ? { x: pts[0].x - 32, y: -22 } : pts[i - 1];
          const cur = pts[i];
          const isLast = i === pts.length - 1;
          hops.push({
            x0: prev.x,
            y0: prev.y,
            x1: cur.x,
            y1: cur.y,
            peak: i === 0 ? 20 : 30,
            airMs: i === 0 ? 485 : 370,
            pauseMs: isLast ? 165 : 75,
            el: cur.el
          });
        }
        // Final graceful vanish arc off the trailing dot
        const lastPt = pts[pts.length - 1];
        hops.push({
          x0: lastPt.x,
          y0: lastPt.y,
          x1: lastPt.x + 22,
          y1: lastPt.y - 12,
          peak: 18,
          airMs: 540,
          pauseMs: 0,
          fadeOut: true
        });

        cancelFooterHop = runParabolicHops(
          fkBall,
          hops,
          (idx, hop) => {
            if (hop.el) springCushion(hop.el, 7, 0, 740);
          },
          () => {
            cancelFooterHop = null;
            fkBusy = false;
          }
        );
      };

      footerKinetic.addEventListener('click', playFooterWave);

      if ('IntersectionObserver' in window) {
        const fkObs = new IntersectionObserver((entries) => {
          const hit = Boolean(entries[0]?.isIntersecting);
          footerKinetic.classList.toggle('is-lit', hit);
          if (hit) playFooterWave();
        }, { threshold: 0.35 });
        fkObs.observe(footerKinetic);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('is-loaded');
    initWordmarkBounce();
    initHeroStage();
    initReelBand();
    const { openCase } = initModals();
    initWorkGrid(openCase);
    initOpsLab();
    initNavAndActions();
    initCreativeMotion();
  });
})();
