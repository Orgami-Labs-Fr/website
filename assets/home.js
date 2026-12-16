// Origami Labs home: a paper crane that folds itself together from scattered facets,
// unfolds as you scroll away, and leans toward the pointer. Plus scroll reveals and
// the scroll-driven video frame. Everything is skipped under prefers-reduced-motion.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Crane ---------- */
  // Facets in a 400 x 300 box. Shade: 0 = paper white ... 1 = deep shadow; "seal" = vermilion.
  const FACETS = [
    // left wing (raised)
    { p: [[200, 160], [150, 196], [128, 40]], s: 0.05 },
    { p: [[200, 160], [128, 40], [176, 70]], s: 0.32 },
    // right wing (raised, behind)
    { p: [[200, 160], [252, 196], [318, 22]], s: 0.18 },
    { p: [[200, 160], [318, 22], [262, 78]], s: 0.5 },
    // body
    { p: [[150, 196], [200, 160], [200, 236]], s: 0.12 },
    { p: [[252, 196], [200, 160], [200, 236]], s: 0.4 },
    // neck and head
    { p: [[144, 192], [178, 214], [84, 104]], s: 0.22 },
    { p: [[84, 104], [96, 112], [56, 122]], s: "seal" },
    // tail
    { p: [[258, 192], [224, 216], [344, 96]], s: 0.28 },
    { p: [[232, 214], [344, 96], [330, 110]], s: 0.6 },
  ];

  const canvas = document.getElementById("crane");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const rand = (a, b) => a + Math.random() * (b - a);
    const facets = FACETS.map((f, i) => {
      const cx = (f.p[0][0] + f.p[1][0] + f.p[2][0]) / 3;
      const cy = (f.p[0][1] + f.p[1][1] + f.p[2][1]) / 3;
      return {
        ...f, cx, cy,
        local: f.p.map(([x, y]) => [x - cx, y - cy]),
        dx: rand(-520, 520), dy: rand(-360, 360), rot: rand(-3, 3), flip: rand(-1, 1),
        delay: i * 0.07,
      };
    });
    const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);
    const start = performance.now();
    let w = 0, h = 0, dpr = 1, px = 0, py = 0, tx = 0, ty = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    const styles = getComputedStyle(document.documentElement);
    const seal = styles.getPropertyValue("--seal").trim() || "#e0563b";

    function frame(now) {
      const t = (now - start) / 1000;
      const scroll = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const wide = w > 900;
      const scale = wide ? Math.min((w * 0.5) / 430, (h * 0.8) / 330) : Math.min((w * 0.8) / 430, (h * 0.3) / 330);
      const ox = (wide ? w * 0.7 : w / 2) - 200 * scale + px * 14;
      const oy = (wide ? h / 2 : h * 0.24) - 140 * scale + py * 10 + Math.sin(t * 0.9) * 6 - scroll * 60;

      for (const f of facets) {
        const assemble = reduce ? 1 : ease((t - 0.25 - f.delay) / 1.6);
        const k = (1 - assemble) + scroll * 0.85; // 0 = folded crane, 1 = scattered
        const kk = Math.min(k, 1.2);
        const ang = f.rot * kk + px * 0.04 * (f.cx - 200) / 200;
        const sx = 1 - Math.abs(f.flip) * kk * 0.8; // facet turning over, like paper
        const cx = ox + (f.cx + f.dx * kk) * scale;
        const cy = oy + (f.cy + f.dy * kk) * scale;
        const cos = Math.cos(ang), sin = Math.sin(ang);

        ctx.beginPath();
        f.local.forEach(([x, y], i) => {
          const lx = x * sx * scale, ly = y * scale;
          const X = cx + lx * cos - ly * sin, Y = cy + lx * sin + ly * cos;
          i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
        });
        ctx.closePath();
        if (f.s === "seal") {
          ctx.fillStyle = seal;
        } else {
          const shade = Math.min(f.s + Math.abs(f.flip) * kk * 0.3 + (px * (f.cx < 200 ? -1 : 1)) * 0.06, 0.85);
          const l = Math.round(244 - shade * 150);
          ctx.fillStyle = `rgb(${l}, ${l - 4}, ${l - 12})`;
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, assemble * 1.6)) * (1 - Math.max(0, scroll - 0.7) * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (!reduce || scroll < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    if (reduce) window.addEventListener("scroll", () => requestAnimationFrame(frame), { passive: true });
  }

  /* ---------- Reveals ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Video frame grows as it scrolls in ---------- */
  const stage = document.querySelector(".showcase");
  if (stage && !reduce) {
    const onScroll = () => {
      const r = stage.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight - r.top) / (window.innerHeight * 0.9), 0), 1);
      stage.style.setProperty("--p", p.toFixed(3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  } else if (stage) stage.style.setProperty("--p", 1);

  /* ---------- Play the video only while visible ---------- */
  document.querySelectorAll("video[data-autoplay]").forEach((v) => {
    if (reduce) { v.removeAttribute("autoplay"); v.controls = true; return; }
    new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 }).observe(v);
  });
})();
