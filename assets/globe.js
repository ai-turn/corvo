const globe = document.querySelector(".globe");
const canvas = globe.querySelector("canvas");
const context = canvas.getContext("2d");
const texture = new Image();
texture.src = globe.dataset.texture;

// A failed image or unavailable canvas leaves the horizon drawn by CSS.
if (context) texture.decode().then(start, () => {});

function start() {
  const map = document.createElement("canvas");
  const tw = map.width = texture.naturalWidth;
  const th = map.height = texture.naturalHeight;
  const mapContext = map.getContext("2d");
  mapContext.drawImage(texture, 0, 0);
  const pixels = mapContext.getImageData(0, 0, tw, th).data;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = matchMedia("(any-hover: hover)");
  const turn = 90000;
  const ease = 350;
  const tilt = 50 * Math.PI / 180;
  const sin = Math.sin(tilt), cos = Math.cos(tilt);
  let frame, longitude, latitude, row, surface, ambient, radius, centerY;
  let started = false, visible = false, hover = false, held = false;
  let elapsed = 0, last = 0, raf = 0, speed = 1;
  let pointer = null;
  let touch = null;

  function fit() {
    const bounds = globe.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio, 1200 / bounds.width, 1.5);
    radius = Math.max(bounds.width, 740);
    centerY = radius + 50;
    const width = canvas.width = Math.max(1, Math.round(bounds.width * scale));
    const height = canvas.height = Math.max(1, Math.round(bounds.height * scale));
    frame = context.createImageData(width, height);
    longitude = new Float32Array(width * height);
    latitude = new Float32Array(width * height);
    row = new Int32Array(width * height);
    surface = new Float32Array(width * height);
    ambient = new Float32Array(width * height);
    row.fill(-1);

    // Trace the orthographic sphere once per size. Rotation then shifts the texture longitude, not the silhouette.
    for (let x = 0; x < width; x++) {
      const nx = ((x + 0.5) / scale - bounds.width / 2) / radius;
      const rim = centerY - radius * Math.sqrt(1 - nx * nx);
      for (let y = 0; y < height; y++) {
        const i = y * width + x;
        const py = (y + 0.5) / scale;
        const d = py - rim;
        const ny = (centerY - py) / radius;
        const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const edgeLight = Math.max(0.37, 1 - Math.abs(x / width - 0.5) * 1.13);
        const rimLight = 220 * Math.exp(-Math.pow(d / 1.35, 2));
        const glow = 23 * Math.exp(-Math.abs(d) / 15) + 11 * Math.exp(-Math.abs(d) / 32);
        ambient[i] = 8 + edgeLight * (rimLight + glow);
        if (d < 0) continue;

        const lat = Math.asin(Math.min(1, Math.max(-1, ny * cos - nz * sin)));
        const lon = Math.atan2(nx, ny * sin + nz * cos);
        const v = Math.min(th - 1, th * (0.5 - lat / Math.PI));
        longitude[i] = tw * (1.13 + lon / (2 * Math.PI));
        latitude[i] = v % 1;
        row[i] = Math.floor(v) * tw;
        surface[i] = edgeLight * 0.67 * Math.exp(-d / 88);
      }
    }
    draw();
    globe.classList.add("ready");
  }

  function draw() {
    const shift = (reduced.matches ? 0 : elapsed / turn) * tw;
    const data = frame.data;
    for (let i = 0; i < row.length; i++) {
      let shade = ambient[i];
      if (row[i] >= 0) {
        const u = longitude[i] + shift;
        const col = Math.floor(u);
        const left = col % tw, right = (col + 1) % tw;
        const top = row[i], bottom = Math.min(top + tw, (th - 1) * tw);
        const a = pixels[(top + left) * 4], b = pixels[(top + right) * 4];
        const c = pixels[(bottom + left) * 4], d = pixels[(bottom + right) * 4];
        const upper = a + (b - a) * (u - col), lower = c + (d - c) * (u - col);
        shade += (upper + (lower - upper) * latitude[i]) * surface[i];
      }
      const offset = i * 4;
      data[offset] = data[offset + 1] = data[offset + 2] = shade;
      data[offset + 3] = 255;
    }
    context.putImageData(frame, 0, 0);
  }

  const moving = () => visible && !document.hidden && !reduced.matches && (!(held || hover) || speed > 0);
  function tick(now) {
    raf = 0;
    if (!moving()) {
      last = 0;
      return;
    }
    if (!last || now - last >= 30) {
      const dt = Math.min(now - (last || now), 100);
      last = now;
      speed = Math.min(1, Math.max(0, speed + (hover || held ? -dt : dt) / ease));
      elapsed = (elapsed + dt * speed * speed * (3 - 2 * speed)) % turn;
      draw();
    }
    run();
  }

  function run() {
    if (moving()) {
      if (!raf) raf = requestAnimationFrame(tick);
    } else {
      last = 0;
    }
  }

  function onSphere(x, y) {
    const rect = globe.getBoundingClientRect();
    return y >= rect.top && y < rect.bottom && x >= rect.left && x < rect.right
      && Math.hypot(x - rect.left - rect.width / 2, y - rect.top - centerY) <= radius;
  }

  function updateHover() {
    hover = !!pointer && mouse.matches && onSphere(...pointer);
    run();
  }

  globe.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && e.isPrimary && onSphere(e.clientX, e.clientY)) {
      touch = { id: e.pointerId, x: e.clientX, y: e.clientY };
    }
  });
  window.addEventListener("pointercancel", e => {
    if (touch?.id === e.pointerId) touch = null;
  });
  window.addEventListener("pointerup", e => {
    if (touch?.id !== e.pointerId) return;
    const { x, y } = touch;
    touch = null;
    if (onSphere(e.clientX, e.clientY) && Math.hypot(e.clientX - x, e.clientY - y) < 12) {
      held = !held;
      run();
    }
  });
  window.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    pointer = [e.clientX, e.clientY];
    updateHover();
  }, { passive: true });
  window.addEventListener("scroll", updateHover, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    pointer = null;
    updateHover();
  });
  mouse.addEventListener("change", updateHover);
  document.addEventListener("visibilitychange", run);
  reduced.addEventListener("change", () => { if (started) draw(); run(); });
  new ResizeObserver(() => {
    if (started) fit();
  }).observe(globe);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !started) {
      started = true;
      fit();
    }
    run();
  }).observe(globe);
}
