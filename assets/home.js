// Origami Labs home: a dot grid that lights up around the pointer, a glass paper crane
// that folds itself together above the horizon and unfolds as you scroll, scroll reveals,
// tilting video frames and pointer spotlights on cards. Reduced motion gets a still page.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  let mouseX = -1e4, mouseY = -1e4, tx = 0, ty = 0;
  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    return { w, h, dpr };
  }

  /* ---------- Dot grid ---------- */
  const dots = document.getElementById("dots");
  if (dots) {
    const ctx = dots.getContext("2d");
    let size = fitCanvas(dots);
    window.addEventListener("resize", () => { size = fitCanvas(dots); draw(performance.now()); });
    const GAP = 22;
    function draw(now) {
      const { w, h, dpr } = size;
      const rect = dots.getBoundingClientRect();
      const mx = mouseX - rect.left, my = mouseY - rect.top;
      const t = now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const d = Math.hypot(x - mx, y - my);
          const near = Math.max(0, 1 - d / 180);
          const wave = reduce ? 0 : (Math.sin(x * 0.012 + y * 0.018 - t * 1.2) + 1) / 2;
          const a = 0.07 + wave * 0.08 + near * 0.55;
          ctx.fillStyle = near > 0.02 ? `rgba(150,175,255,${a})` : `rgba(160,175,255,${a})`;
          const r = 0.8 + near * 1.1;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
      }
      if (!reduce && rect.bottom > 0) requestAnimationFrame(draw);
      else if (!reduce) setTimeout(() => requestAnimationFrame(draw), 300);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- Crane ---------- */
  // Facets in a 400 x 300 box. Shade 0 = lit glass, 1 = deep indigo; "seal" = the head.
  const FACETS = [
    { p: [[200, 160], [150, 196], [128, 40]], s: 0.02 },   // left wing, lit
    { p: [[200, 160], [128, 40], [176, 70]], s: 0.3 },
    { p: [[200, 160], [252, 196], [318, 22]], s: 0.16 },   // right wing
    { p: [[200, 160], [318, 22], [262, 78]], s: 0.5 },
    { p: [[150, 196], [200, 160], [200, 236]], s: 0.12 },  // body
    { p: [[252, 196], [200, 160], [200, 236]], s: 0.42 },
    { p: [[144, 192], [178, 214], [84, 104]], s: 0.22 },   // neck
    { p: [[84, 104], [96, 112], [56, 122]], s: "seal" },   // head
    { p: [[258, 192], [224, 216], [344, 96]], s: 0.28 },   // tail
    { p: [[224, 216], [344, 96], [330, 110]], s: 0.62 },
  ];
  const canvas = document.getElementById("crane");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const rand = (a, b) => a + Math.random() * (b - a);
    const facets = FACETS.map((f, i) => {
      const cx = (f.p[0][0] + f.p[1][0] + f.p[2][0]) / 3;
      const cy = (f.p[0][1] + f.p[1][1] + f.p[2][1]) / 3;
      return { ...f, cx, cy, local: f.p.map(([x, y]) => [x - cx, y - cy]),
        dx: rand(-560, 560), dy: rand(-420, 200), rot: rand(-3, 3), flip: rand(-1, 1), delay: 0.5 + i * 0.07 };
    });
    const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
    const start = performance.now();
    let size = fitCanvas(canvas), px = 0, py = 0;
    window.addEventListener("resize", () => (size = fitCanvas(canvas)));

    function frame(now) {
      const { w, h, dpr } = size;
      const t = (now - start) / 1000;
      const scroll = Math.min(window.scrollY / (h * 0.8), 1);
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // The crane glides above the horizon, below the headline.
      const wide = w > 1000;
      const scale = wide ? Math.min(w / 1440, h / 900) * 0.8 : Math.min(w / 1400, h / 1500) * 1.5;
      const ox = (wide ? w * 0.82 : w / 2) - 200 * scale + px * 18 + Math.sin(t * 0.35) * (wide ? 14 : 30);
      const oy = h - (wide ? 230 : 250) - 230 * scale + py * 10 + Math.sin(t * 0.9) * 6 - scroll * 80;

      for (const f of facets) {
        const assemble = reduce ? 1 : ease((t - f.delay) / 1.6);
        const k = Math.min((1 - assemble) + scroll * 0.9, 1.2);
        const ang = f.rot * k + px * 0.04 * (f.cx - 200) / 200;
        const sx = 1 - Math.abs(f.flip) * k * 0.8;
        const cx = ox + (f.cx + f.dx * k) * scale;
        const cy = oy + (f.cy + f.dy * k) * scale;
        const cos = Math.cos(ang), sin = Math.sin(ang);
        ctx.beginPath();
        f.local.forEach(([x, y], i) => {
          const lx = x * sx * scale, ly = y * scale;
          const X = cx + lx * cos - ly * sin, Y = cy + lx * sin + ly * cos;
          i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
        });
        ctx.closePath();
        let fill;
        if (f.s === "seal") {
          fill = ctx.createLinearGradient(cx - 20 * scale, cy - 10 * scale, cx + 20 * scale, cy + 10 * scale);
          fill.addColorStop(0, "#9fb8ff"); fill.addColorStop(1, "#6a4dff");
        } else {
          const s = Math.min(Math.max(f.s + Math.abs(f.flip) * k * 0.3 + px * (f.cx < 200 ? -1 : 1) * 0.08, 0), 1);
          // lit glass (#eef1ff) to deep indigo (#2b2a8c)
          const r = Math.round(238 - s * 195), g = Math.round(241 - s * 199), b = Math.round(255 - s * 115);
          fill = `rgba(${r},${g},${b},0.94)`;
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, assemble * 1.6)) * (1 - Math.max(0, scroll - 0.6) * 2.5);
        ctx.fillStyle = fill;
        ctx.shadowColor = "rgba(91,140,255,0.55)"; ctx.shadowBlur = 30 * scale;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (reduce) window.addEventListener("scroll", () => requestAnimationFrame(frame), { passive: true });
  }

  /* ---------- Reveals ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Video frames straighten as they scroll in ---------- */
  const cards = [...document.querySelectorAll(".app-card")];
  if (!reduce && cards.length) {
    const onScroll = () => cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight - r.top) / (window.innerHeight * 0.75), 0), 1);
      c.style.setProperty("--p", p.toFixed(3));
    });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Spotlight on glass cards ---------- */
  if (fine) document.querySelectorAll(".glass").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Play videos only while visible ---------- */
  document.querySelectorAll("video[data-autoplay]").forEach((v) => {
    if (reduce) { v.controls = true; return; }
    new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 }).observe(v);
  });
})();
