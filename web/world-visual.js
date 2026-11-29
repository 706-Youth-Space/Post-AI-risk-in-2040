// Conceptual topology only: no geographic or orbital simulation.
export function mountWorldVisual(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setMode() {}, destroy() {} };

  const mint = '#75e8c3', blue = '#82baff', warm = '#eea56c';
  const tau = Math.PI * 2;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let mode = 'orbit', width = 1, height = 1, radius = 1;
  let phase = 0, last = 0, raf = 0, visible = true, destroyed = false;
  let cosY = 1, sinY = 0;
  const cosX = Math.cos(-0.2), sinX = Math.sin(-0.2);
  const surface = (lat, lon) => [
    Math.cos(lat) * Math.sin(lon), -Math.sin(lat), Math.cos(lat) * Math.cos(lon)
  ];
  const sample = (fn, count = 80) => Array.from({ length: count + 1 }, (_, i) => fn(i / count));
  const grids = [];
  for (let i = -2; i <= 2; i++) grids.push(sample(t => surface(i * Math.PI / 6, t * tau)));
  for (let i = 0; i < 6; i++) grids.push(sample(t => [
    Math.sin(i * Math.PI / 6) * Math.cos(t * tau),
    Math.sin(t * tau), Math.cos(i * Math.PI / 6) * Math.cos(t * tau)
  ]));

  function orbitPoint(i, angle) {
    const inclination = [0.38, 0.94, 1.36][i], twist = [-0.55, 0.75, -0.95][i];
    const r = 1.29 + i * 0.09, x = Math.cos(angle) * r;
    const y = Math.sin(angle) * Math.cos(inclination) * r;
    return [x * Math.cos(twist) - y * Math.sin(twist),
      x * Math.sin(twist) + y * Math.cos(twist), Math.sin(angle) * Math.sin(inclination) * r];
  }
  const rings = [0, 1, 2].map(i => sample(t => orbitPoint(i, t * tau), 112));
  const ground = [[-0.27, -0.85], [0.36, -0.55], [-0.45, 0.3],
    [0.5, 0.55], [0.05, 0], [-0.05, 0.82]].map(([lat, lon]) => surface(lat, lon));
  const links = [[4, 0, mint], [4, 1, mint], [4, 2, mint],
    [1, 3, blue], [3, 5, blue], [5, 2, blue]].map(([a, b, color]) => ({
      color, points: sample(t => {
        const p = ground[a].map((v, j) => v * (1 - t) + ground[b][j] * t);
        const scale = (1.015 + 0.09 * Math.sin(t * Math.PI)) / Math.hypot(...p);
        return p.map(v => v * scale);
      }, 28)
    }));

  function project(p) {
    const x = p[0] * cosY + p[2] * sinY, z = -p[0] * sinY + p[2] * cosY;
    return { x: width / 2 + x * radius,
      y: height / 2 + (p[1] * cosX - z * sinX) * radius,
      z: p[1] * sinX + z * cosX };
  }

  function line(points, color, alpha = 1, weight = 0.8) {
    const path = points.map(project);
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    for (const front of [false, true]) {
      ctx.globalAlpha = alpha * (front ? 1 : 0.24);
      ctx.beginPath();
      let connected = false;
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1], b = path[i];
        if (((a.z + b.z) >= 0) !== front) { connected = false; continue; }
        if (!connected) ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        connected = true;
      }
      ctx.stroke();
    }
  }

  function node(point, color, size, alpha = 1, square = false) {
    const p = project(point);
    ctx.globalAlpha = alpha * (p.z >= 0 ? 1 : 0.28);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = p.z >= 0 ? 9 : 0;
    ctx.beginPath();
    if (square) ctx.rect(p.x - size, p.y - size, size * 2, size * 2);
    else ctx.arc(p.x, p.y, size, 0, tau);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  function draw() {
    if (destroyed) return;
    ctx.clearRect(0, 0, width, height);
    cosY = Math.cos(0.3 + Math.sin(phase * 0.05) * 0.12);
    sinY = Math.sin(0.3 + Math.sin(phase * 0.05) * 0.12);
    const industry = mode === 'industry';
    const glow = ctx.createRadialGradient(width / 2, height / 2, radius * 0.12,
      width / 2, height / 2, radius * 1.03);
    glow.addColorStop(0, 'rgba(117,232,195,0.015)');
    glow.addColorStop(0.8, 'rgba(130,186,255,0.035)');
    glow.addColorStop(1, 'rgba(130,186,255,0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
    grids.forEach(points => line(points, blue, 0.23, 0.65));
    ctx.globalAlpha = 0.36;
    ctx.strokeStyle = blue;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, radius, 0, tau);
    ctx.stroke();
    rings.forEach((points, i) => line(points, i === 1 ? mint : blue, industry ? 0.16 : 0.5));

    const satellites = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      satellites.push(orbitPoint(i, phase * (0.065 + i * 0.012) + j * tau / 3 + i * 0.8));
    if (!industry) {
      [[0, 4], [4, 8], [2, 6]].forEach(([a, b]) =>
        line([satellites[a], satellites[b]], mint, 0.38, 0.9));
    }
    satellites.forEach((p, i) => node(p, i === 4 ? warm : mint, i === 4 ? 2.8 : 2,
      industry ? 0.28 : 0.95));
    links.forEach(link => line(link.points, link.color, industry ? 0.68 : 0.12, 1));
    ground.forEach((p, i) => node(p, i === 4 ? warm : (i < 3 ? mint : blue),
      industry ? (i === 4 ? 3.5 : 2.4) : 1.3, industry ? 1 : 0.35, industry));
    if (industry) [0, 4].forEach((index, i) => {
      const link = links[index], position = ((phase * 0.11 + i * 0.43) % 1) * 28;
      const step = Math.floor(position), fraction = position - step;
      const point = link.points[step].map((v, j) => v + (link.points[step + 1][j] - v) * fraction);
      node(point, link.color, 1.8, 0.95);
    });
    ctx.globalAlpha = 1;
  }

  const canAnimate = () => !destroyed && visible && !document.hidden && !motion.matches;
  function frame(now) {
    raf = 0;
    if (!canAnimate()) return;
    if (last) phase += Math.min(now - last, 48) / 1000;
    last = now;
    draw();
    raf = window.requestAnimationFrame(frame);
  }
  function sync() {
    window.cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    if (destroyed) return;
    draw();
    if (canAnimate()) raf = window.requestAnimationFrame(frame);
  }
  function resize() {
    if (destroyed) return;
    const rect = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    radius = Math.min(width, height) * 0.33;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sync();
  }

  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting; sync();
  }, { rootMargin: '40px' }) : null;
  ro?.observe(canvas); io?.observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', sync);
  if (motion.addEventListener) motion.addEventListener('change', sync);
  else motion.addListener(sync);
  resize();

  return {
    setMode(next) {
      if (destroyed || !['orbit', 'industry'].includes(next)) return;
      mode = next; sync();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      window.cancelAnimationFrame(raf);
      ro?.disconnect(); io?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
      if (motion.removeEventListener) motion.removeEventListener('change', sync);
      else motion.removeListener(sync);
      ctx.clearRect(0, 0, width, height);
    }
  };
}
