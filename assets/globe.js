const globe = document.querySelector(".globe");
const canvas = globe.querySelector("canvas");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const mouse = matchMedia("(any-hover: hover)");
const mobile = matchMedia("(max-width: 680px)");

const turn = 90000;
const ease = 350;
const frameInterval = 1000 / 60;
const horizon = 50;
const radiusFor = width => Math.max(width, 740);

// Imagery sources and reuse terms are recorded in earth-credits.txt.
const vertex = `#version 300 es
out vec2 screen;

void main() {
  // A single triangle covers the viewport without a mesh or vertex buffer.
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  screen = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;

in vec2 screen;
out vec4 color;
uniform sampler2D maps;
uniform vec2 size;
uniform float radius;
uniform float crown;
uniform float turn;

const float PI = 3.14159265;
const float CAMERA = 4.0;
const float CLOUD_RADIUS = 1.0018; // about 11 km above the surface
const float TILT = 0.576; // north-up camera pitch, in radians
const float BACKGROUND = 8.0 / 255.0;
const vec3 SUN = normalize(vec3(-0.62, 0.67, 0.49));

vec3 hit(vec3 ray, float rayLength, float impact, float shell) {
  float distance = (CAMERA - sqrt(max(0.0, (shell * shell - impact) * rayLength))) / rayLength;
  return (vec3(0.0, 0.0, CAMERA) + ray * distance) / shell;
}

float sampleLayer(vec3 normal, float offset) {
  float meridian = cos(TILT) * normal.z + sin(TILT) * normal.y;
  float latitude = asin(clamp(cos(TILT) * normal.y - sin(TILT) * normal.z, -1.0, 1.0));
  // Both atlas halves span every longitude and the 50 degrees from 50 N to the equator.
  vec2 uv = vec2(0.790 + turn + atan(normal.x, meridian) / (2.0 * PI),
                 (0.5 - latitude * (1.8 / PI)) + offset);
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  // Remove the jump at the longitude seam from the mip level calculation.
  dx.x -= round(dx.x);
  dy.x -= round(dy.x);
  return textureGrad(maps, uv, dx, dy).r;
}

void main() {
  vec2 px = screen * size;
  vec2 p = vec2(px.x - size.x * 0.5, radius + crown - px.y) / radius;
  float limb = length(p) - 1.0;
  float aa = max(0.0001, fwidth(limb) * 0.65);
  if (limb > 0.042) {
    color = vec4(vec3(BACKGROUND), 1.0);
    return;
  }

  // Perspective rays, with the focal length chosen to keep the B silhouette.
  vec3 ray = vec3(p / sqrt(CAMERA * CAMERA - 1.0), -1.0);
  float rayLength = dot(ray, ray);
  float impact = CAMERA * CAMERA * (rayLength - 1.0) / rayLength;
  vec3 tangent = normalize(vec3(0.0, 0.0, CAMERA) + ray * (CAMERA / rayLength));
  float sunward = smoothstep(0.06, 0.99, dot(tangent, SUN));

  // The densest air is close to the limb. The longer tail fades into space.
  float thinAir = exp(-abs(limb - 0.00065) / (limb > 0.00065 ? 0.00145 : 0.0009));
  float highAir = exp(-abs(limb) / 0.0060);
  float air = (0.035 + 0.965 * sunward) * (0.75 * thinAir + 0.09 * highAir);
  if (limb > 0.004) {
    color = vec4(vec3(BACKGROUND + air), 1.0);
    return;
  }

  vec3 ground = hit(ray, rayLength, impact, 1.0);
  vec3 cloud = hit(ray, rayLength, impact, CLOUD_RADIUS);
  float day = max(0.0, dot(ground, SUN));
  float surface = sampleLayer(ground, 0.0);
  // Project cloud cover back along the light ray to put its shadow on the ground.
  vec3 shadow = normalize(ground + SUN * (CLOUD_RADIUS - 1.0) / max(0.17, day));
  float shadowDensity = smoothstep(0.12, 0.78, sampleLayer(shadow, 0.5));
  float terrain = (0.007 + surface * 0.30) * (0.14 + 0.86 * day) * (1.0 - 0.38 * shadowDensity);

  float density = smoothstep(0.060, 0.91, sampleLayer(cloud, 0.5));
  float cloudLight = (0.09 + 0.91 * max(0.0, dot(cloud, SUN))) * (0.22 + 0.29 * density);
  float disk = 1.0 - smoothstep(-aa, aa, limb);
  float cloudDisk = 1.0 - smoothstep(-aa, aa, limb - 0.00192);
  float edgeHaze = 0.037 * exp(-max(-limb, 0.0) / 0.014) * sunward;
  float shade = (terrain * (1.0 - 0.85 * density) + edgeHaze) * disk
              + cloudLight * density * cloudDisk;

  color = vec4(vec3(BACKGROUND + shade + air), 1.0);
}`;

function createRenderer(gl, image) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.generateMipmap(gl.TEXTURE_2D);
  if (gl.getError() !== gl.NO_ERROR) {
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const size = gl.getUniformLocation(program, "size");
  const radius = gl.getUniformLocation(program, "radius");
  const crown = gl.getUniformLocation(program, "crown");
  const angle = gl.getUniformLocation(program, "turn");
  gl.uniform1f(crown, horizon);

  return {
    fit(width, height) {
      const pixelBudget = mobile.matches ? 275000 : 900000;
      const scale = Math.min(devicePixelRatio, mobile.matches ? 2 : 1.5, Math.sqrt(pixelBudget / (width * height)));
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, width, height);
      gl.uniform1f(radius, radiusFor(width));
    },
    draw(elapsed) {
      gl.uniform1f(angle, elapsed / turn);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}

let renderer = null, tried = false, idle = false, visible = false, needsFit = true;
let elapsed = 0, last = 0, nextFrame = 0, raf = 0, speed = 1, load = 0;
let pointer = null, touch = null, hover = false, held = false;

const active = () => visible && !document.hidden && !reduced.matches;
const moving = () => renderer && active() && (!(held || hover) || speed > 0);

function fit() {
  const { width, height } = globe.getBoundingClientRect();
  if (width && height) {
    renderer.fit(width, height);
    renderer.draw(elapsed);
    needsFit = false;
    globe.classList.add("ready");
  }
}

async function loadRenderer() {
  idle = false;
  if (tried || !active()) return;
  tried = true;
  const attempt = ++load;
  try {
    const gl = canvas.getContext("webgl2", {
      alpha: false, depth: false, antialias: false, powerPreference: "low-power",
      failIfMajorPerformanceCaveat: true
    });
    if (!gl) return;
    const limit = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    if (limit < 3072) return;
    const image = new Image();
    image.fetchPriority = "low";
    image.src = mobile.matches || limit < 6144 ? globe.dataset.mobileMap : globe.dataset.map;
    await image.decode();
    if (attempt !== load || gl.isContextLost()) return;
    renderer = createRenderer(gl, image);
    run();
  } catch {
    // The static horizon remains visible if WebGL or the texture fails.
  }
}

function tick(now) {
  raf = 0;
  if (!moving()) {
    last = 0;
    return;
  }
  if (now >= nextFrame - 1) {
    const dt = Math.min(50, now - (last || now));
    last = now;
    // Follow vsync on 60 Hz screens and skip surplus refreshes on faster ones.
    nextFrame = Math.max(now - frameInterval, nextFrame || now) + frameInterval;
    speed = Math.min(1, Math.max(0, speed + (hover || held ? -dt : dt) / ease));
    elapsed = (elapsed + dt * speed * speed * (3 - 2 * speed)) % turn;
    renderer.draw(elapsed);
  }
  run();
}

function run() {
  if (active() && !tried && !idle && document.readyState === "complete" && !navigator.connection?.saveData) {
    idle = true;
    if ("requestIdleCallback" in window) requestIdleCallback(loadRenderer, { timeout: 1200 });
    else setTimeout(loadRenderer, 0);
  }
  if (renderer && active() && needsFit) fit();
  if (moving()) {
    if (!raf) raf = requestAnimationFrame(tick);
  } else {
    cancelAnimationFrame(raf);
    raf = 0;
    last = nextFrame = 0;
  }
}

function onSphere(x, y) {
  const rect = globe.getBoundingClientRect();
  const radius = radiusFor(rect.width);
  return y >= rect.top && y < rect.bottom && x >= rect.left && x < rect.right
    && Math.hypot(x - rect.left - rect.width / 2, y - rect.top - radius - horizon) <= radius;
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
window.addEventListener("load", run);
document.addEventListener("visibilitychange", run);
reduced.addEventListener("change", run);
canvas.addEventListener("webglcontextlost", e => {
  e.preventDefault();
  load++;
  renderer = null;
  needsFit = true;
  globe.classList.remove("ready");
  run();
});
canvas.addEventListener("webglcontextrestored", () => {
  tried = false;
  run();
});
new ResizeObserver(() => {
  needsFit = true;
  updateHover();
}).observe(globe);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  run();
}).observe(globe);
