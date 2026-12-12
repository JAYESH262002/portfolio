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
      mode: 'nodes'
    },
    {
      word: 'PM.',
      counter: '002 / 004',
      caption: 'BLOOM VENTURE · VISION NXT · ~₹60,000 KIT',
      accent: '#ff6b57',
      mode: 'bars'
    },
    {
      word: 'DATA.',
      counter: '003 / 004',
      caption: 'SAP BUSINESS ONE · SQL · PYTHON PANDAS · EY AI',
      accent: '#60a5fa',
      mode: 'grid'
    },
    {
      word: 'LPU.',
      counter: '004 / 004',
      caption: 'LOVELY PROFESSIONAL UNIV. · CSE \'24 → MBA OPS \'28',
      accent: '#fbbf24',
      mode: 'waves'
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

  function pixarSquash(el, peakPx = 15, delay = 0, duration = 960) {
    if (prefersReduced || !el || typeof el.animate !== 'function') return;
    el.animate(
      [
        { transform: 'translateY(0) scaleX(1) scaleY(1)' },
        { offset: 0.16, transform: 'translateY(2px) scaleX(1.24) scaleY(0.68)' },
        { offset: 0.40, transform: `translateY(${-peakPx}px) scaleX(0.88) scaleY(1.18)` },
        { offset: 0.64, transform: 'translateY(2px) scaleX(1.18) scaleY(0.76)' },
        { offset: 0.80, transform: `translateY(${-Math.round(peakPx * 0.34)}px) scaleX(0.96) scaleY(1.07)` },
        { offset: 0.92, transform: 'translateY(1px) scaleX(1.04) scaleY(0.96)' },
        { offset: 1, transform: 'translateY(0) scaleX(1) scaleY(1)' }
      ],
      {
        duration,
        delay,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    );
  }

  function initWordmarkBounce() {
    const wm = document.getElementById('wordmarkAnim');
    if (!wm) return;
    const dot = wm.querySelector('.wm-dot');
    const chars = Array.from(wm.querySelectorAll('.wm-ch'));
    if (!dot || !chars.length) return;

    let playing = false;

    const triggerPixarNameBounce = () => {
      if (prefersReduced || playing || typeof dot.animate !== 'function') return;
      playing = true;

      // Gentle unhurried squash-and-bounce wave across Jayesh Singh
      chars.forEach((ch, idx) => {
        pixarSquash(ch, idx === 6 || idx === chars.length - 1 ? 11 : 8, idx * 72, 920);
      });

      // Weighty Pixar-style Luxo red dot: slow high arcs onto 'h' & 'S', then settles home
      const dotRect = dot.getBoundingClientRect();
      const sChar = chars[6]; // 'S' in Singh
      const lastChar = chars[chars.length - 1]; // 'h' in Singh
      const dxH = lastChar ? Math.round(lastChar.getBoundingClientRect().left + lastChar.offsetWidth * 0.5 - dotRect.left) : -14;
      const dxS = sChar ? Math.round(sChar.getBoundingClientRect().left + sChar.offsetWidth * 0.4 - dotRect.left) : -46;

      if (Math.abs(dxS) > 10 && Math.abs(dxS) < 180) {
        const totalDur = 2100;
        const anim = dot.animate(
          [
            { transform: 'translate(0, 0) scale(1, 1)' },
            { offset: 0.10, transform: 'translate(0, 2px) scale(1.30, 0.66)' },
            { offset: 0.22, transform: `translate(${Math.round(dxH * 0.5)}px, -21px) scale(0.89, 1.18)` },
            { offset: 0.33, transform: `translate(${dxH}px, -11px) scale(1.24, 0.70)` },
            { offset: 0.39, transform: `translate(${dxH}px, -11px) scale(1.16, 0.78)` },
            { offset: 0.52, transform: `translate(${Math.round((dxH + dxS) * 0.5)}px, -25px) scale(0.88, 1.20)` },
            { offset: 0.64, transform: `translate(${dxS}px, -11px) scale(1.26, 0.68)` },
            { offset: 0.70, transform: `translate(${dxS}px, -11px) scale(1.16, 0.78)` },
            { offset: 0.83, transform: `translate(${Math.round(dxS * 0.45)}px, -20px) scale(0.92, 1.14)` },
            { offset: 0.93, transform: 'translate(0, 2px) scale(1.18, 0.78)' },
            { offset: 1, transform: 'translate(0, 0) scale(1, 1)' }
          ],
          { duration: totalDur, easing: 'ease-in-out' }
        );
        if (lastChar) pixarSquash(lastChar, 10, Math.round(totalDur * 0.32), 860);
        if (sChar) pixarSquash(sChar, 11, Math.round(totalDur * 0.63), 860);
        anim.onfinish = () => { playing = false; };
      } else {
        pixarSquash(dot, 13, 120, 1050);
        window.setTimeout(() => { playing = false; }, 1200);
      }
    };

    const link = wm.closest('.wordmark') || wm;
    link.addEventListener('mouseenter', triggerPixarNameBounce);
    link.addEventListener('click', triggerPixarNameBounce);

    if (!prefersReduced) {
      window.setTimeout(triggerPixarNameBounce, 550);
      window.setInterval(() => {
        if (!document.hidden && window.scrollY < 160) {
          triggerPixarNameBounce();
        }
      }, 7600);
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

      ctx.fillStyle = '#0c0e14';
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
        ctx.beginPath();
        for (let x = cw * 0.12; x <= cw * 0.88; x += 6) {
          const norm = (x - cw * 0.12) / (cw * 0.76);
          const y = ch * 0.74 - Math.pow(norm, 1.55) * (ch * 0.44) + Math.sin(norm * 6 + t * 2) * 5;
          if (x === cw * 0.12) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = '#ff6b57';
        ctx.lineWidth = 3;
        ctx.stroke();

        const cometNorm = (t * 0.35) % 1;
        const cx = cw * 0.12 + cometNorm * (cw * 0.76);
        const cy = ch * 0.74 - Math.pow(cometNorm, 1.55) * (ch * 0.44) + Math.sin(cometNorm * 6 + t * 2) * 5;
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 107, 87, 0.28)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      ctx.restore();
    };

    function setMode(nextMode) {
      mode = STAGE_LABELS[nextMode] ? nextMode : 'market';
      if (stageCode) stageCode.textContent = STAGE_LABELS[mode];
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

      const grad = ctx.createLinearGradient(0, 0, cw, ch);
      grad.addColorStop(0, '#111218');
      grad.addColorStop(0.5, slide.accent);
      grad.addColorStop(1, '#18181f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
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

  let drawWorkCanvases = () => {};

  function initWorkGrid(openCaseFn) {
    const tablist = document.querySelector('#work .filter-chips[role="tablist"]');
    const tabs = tablist ? Array.from(tablist.querySelectorAll('[role="tab"]')) : [];
    const cards = Array.from(document.querySelectorAll('#workGrid .case-card'));
    const cavinCanvas = document.getElementById('workCanvasCavin');
    const dataCanvas = document.getElementById('workCanvasData');
    let phase = 0;
    let workVisible = true;

    drawWorkCanvases = () => {
      if (cavinCanvas) {
        const ctx = cavinCanvas.getContext('2d');
        const rect = cavinCanvas.getBoundingClientRect();
        if (ctx && rect.width && rect.height) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.round(rect.width * dpr);
          const h = Math.round(rect.height * dpr);
          if (cavinCanvas.width !== w || cavinCanvas.height !== h) {
            cavinCanvas.width = w;
            cavinCanvas.height = h;
          }
          const cw = rect.width;
          const ch = rect.height;
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, cw, ch);

          // Concentric radar rings over dark emerald field
          const hx = cw * 0.72;
          const hy = ch * 0.42;
          for (let r = 28; r <= 120; r += 30) {
            ctx.beginPath();
            ctx.arc(hx, hy, r, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          const beatPts = [
            { x: cw * 0.46, y: ch * 0.24 },
            { x: cw * 0.60, y: ch * 0.18 },
            { x: cw * 0.84, y: ch * 0.26 },
            { x: cw * 0.88, y: ch * 0.54 },
            { x: cw * 0.62, y: ch * 0.58 },
            { x: cw * 0.48, y: ch * 0.48 }
          ];
          beatPts.forEach((pt, i) => {
            ctx.beginPath();
            ctx.moveTo(hx, hy);
            ctx.lineTo(pt.x, pt.y);
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
            ctx.lineWidth = 1.4;
            ctx.stroke();

            const t = (phase * 0.5 + i * 0.17) % 1;
            ctx.beginPath();
            ctx.arc(hx + (pt.x - hx) * t, hy + (pt.y - hy) * t, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = i % 2 === 0 ? '#10b981' : '#ff6b57';
            ctx.fill();
          });

          ctx.beginPath();
          ctx.arc(hx, hy, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.restore();
        }
      }

      if (dataCanvas) {
        const ctx = dataCanvas.getContext('2d');
        const rect = dataCanvas.getBoundingClientRect();
        if (ctx && rect.width && rect.height) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.round(rect.width * dpr);
          const h = Math.round(rect.height * dpr);
          if (dataCanvas.width !== w || dataCanvas.height !== h) {
            dataCanvas.width = w;
            dataCanvas.height = h;
          }
          const cw = rect.width;
          const ch = rect.height;
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, cw, ch);

          // Live animated telemetry bars + rising spline
          const cols = 10;
          const bw = cw / (cols * 1.9);
          for (let i = 0; i < cols; i++) {
            const x = cw * 0.08 + i * ((cw * 0.84) / cols);
            const barH = 26 + Math.abs(Math.sin(phase * 1.4 + i * 0.55)) * (ch * 0.42);
            ctx.fillStyle = i >= 7 ? 'rgba(255, 107, 87, 0.5)' : 'rgba(96, 165, 250, 0.32)';
            ctx.fillRect(x, ch * 0.58 - barH, bw, barH);
          }

          ctx.beginPath();
          for (let x = cw * 0.08; x <= cw * 0.92; x += 8) {
            const norm = (x - cw * 0.08) / (cw * 0.84);
            const y = ch * 0.46 - norm * (ch * 0.25) + Math.sin(norm * 8 + phase * 1.6) * 8;
            if (x === cw * 0.08) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    if ('IntersectionObserver' in window && cavinCanvas) {
      const obs = new IntersectionObserver((entries) => {
        workVisible = entries.some((e) => e.isIntersecting);
      }, { threshold: 0.05 });
      obs.observe(document.getElementById('work') || cavinCanvas);
    }

    window.addEventListener('resize', drawWorkCanvases);
    drawWorkCanvases();
    if (!prefersReduced) {
      const tickWork = () => {
        if (workVisible && !document.hidden) {
          phase += 0.025;
          drawWorkCanvases();
        }
        window.requestAnimationFrame(tickWork);
      };
      window.requestAnimationFrame(tickWork);
    }

    function applyFilter(filterKey, activeTab) {
      tabs.forEach((t) => {
        const selected = t === activeTab || t.dataset.workFilter === filterKey;
        t.classList.toggle('active', selected);
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.tabIndex = selected ? 0 : -1;
        if (selected) {
          document.getElementById('workGrid')?.setAttribute('aria-labelledby', t.id);
        }
      });

      cards.forEach((card) => {
        const domains = (card.dataset.domain || '').split(/\s+/);
        card.hidden = !(filterKey === 'all' || domains.includes(filterKey));
      });
      window.requestAnimationFrame(drawWorkCanvases);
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

      ctx.fillStyle = '#131722';
      ctx.fillRect(0, 0, cw, ch);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 24; x < cw; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
        ctx.stroke();
      }
      for (let y = 24; y < ch; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
        ctx.stroke();
      }

      ctx.beginPath();
      LAB_BEATS.forEach((b, i) => {
        const px = b.x * cw;
        const py = b.y * ch;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      LAB_BEATS.forEach((b, i) => {
        const px = b.x * cw;
        const py = b.y * ch;
        const isCurrent = i === activeBeat;

        if (isCurrent) {
          ctx.beginPath();
          ctx.arc(px, py, 20, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 107, 87, 0.24)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, isCurrent ? 10 : 7, 0, Math.PI * 2);
        ctx.fillStyle = isCurrent ? '#ff6b57' : '#10b981';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = isCurrent ? '#ffffff' : '#cbd5e1';
        ctx.fillText(b.code, px, py - 15);
      });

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
      drawWorkCanvases();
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

      const closeDrawer = () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      };

      drawerClose?.addEventListener('click', closeDrawer);
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', closeDrawer);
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
      let fkInView = false;
      let fkBallAnim = null;

      window.addEventListener('resize', () => {
        if (fkBallAnim) {
          fkBallAnim.cancel();
          fkBallAnim = null;
          fkBusy = false;
        }
      });

      // Individual letter hover squash-bounce (Pixar style under pointer)
      fkChars.forEach((ch) => {
        ch.addEventListener('mouseenter', () => pixarSquash(ch, 24, 0, 960));
      });

      const playFooterPixarWave = () => {
        if (prefersReduced || fkBusy || !fkChars.length) return;
        fkBusy = true;

        const totalBallDur = 2600;
        const hopIndices = [0, 3, 6, 8, 11]; // P -> D -> T -> O -> . (weighty unhurried arcs)

        if (fkBall && typeof fkBall.animate === 'function') {
          const hostRect = footerKinetic.getBoundingClientRect();
          const targets = hopIndices.map((idx) => {
            const el = fkChars[idx];
            if (!el) return { x: 0, el };
            const r = el.getBoundingClientRect();
            return { x: Math.round(r.left - hostRect.left + r.width * 0.35), el };
          });

          const frames = [];
          targets.forEach((item, idx) => {
            const stepFrac = (idx / (targets.length - 1 || 1)) * 0.92;
            if (idx > 0) {
              const prevX = targets[idx - 1].x;
              const prevFrac = ((idx - 1) / (targets.length - 1 || 1)) * 0.92;
              frames.push({
                offset: prevFrac + (stepFrac - prevFrac) * 0.48,
                opacity: 1,
                transform: `translate(${Math.round((prevX + item.x) * 0.5)}px, -44px) scale(0.86, 1.22)`
              });
            }
            frames.push({
              offset: stepFrac,
              opacity: 1,
              transform: `translate(${item.x}px, 10px) scale(1.30, 0.64)`
            });
            // Brief weighty squash hold before launching next arc
            if (idx < targets.length - 1) {
              frames.push({
                offset: Math.min(0.95, stepFrac + 0.04),
                opacity: 1,
                transform: `translate(${item.x}px, 10px) scale(1.18, 0.76)`
              });
            }
            pixarSquash(item.el, item.el.classList.contains('fk-dot') ? 28 : 22, Math.round(stepFrac * totalBallDur), 980);
          });
          const endX = targets[targets.length - 1].x;
          frames.push({ offset: 1, opacity: 0, transform: `translate(${endX}px, -28px) scale(1, 1)` });

          fkBallAnim = fkBall.animate(frames, { duration: totalBallDur, easing: 'ease-in-out' });
          fkBallAnim.onfinish = () => {
            fkBallAnim = null;
            fkBusy = false;
          };
        } else {
          fkChars.forEach((ch, idx) => {
            pixarSquash(ch, ch.classList.contains('fk-dot') ? 26 : 18, idx * 110, 960);
          });
          window.setTimeout(() => { fkBusy = false; }, 2200);
        }
      };

      footerKinetic.addEventListener('click', playFooterPixarWave);

      if ('IntersectionObserver' in window) {
        const fkObs = new IntersectionObserver((entries) => {
          const hit = Boolean(entries[0]?.isIntersecting);
          fkInView = hit;
          footerKinetic.classList.toggle('is-lit', hit);
          if (hit) playFooterPixarWave();
        }, { threshold: 0.35 });
        fkObs.observe(footerKinetic);
      }

      if (!prefersReduced) {
        window.setInterval(() => {
          if (fkInView && !document.hidden) {
            playFooterPixarWave();
          }
        }, 7200);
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
