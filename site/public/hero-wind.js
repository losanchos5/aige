/* hero-wind.js: a breeze through the home hero's Monet, "The Seine at Giverny".

   The painting itself is redrawn on a WebGL2 canvas laid over the <img>, and
   every pixel is looked up a little to one side. A small mask
   (/hero/hero-wind-mask.webp, made once from the painting; no build step
   touches it) says which pixels are foliage (red), open water (green) and the
   painted reflection (blue). The trees sway from the waterline up, in gusts
   that cross left to right; the reflection repeats the same sway mirrored at
   the waterline, under flat ripples. The sky and Monet's signature stay still.
   With the wind at 0 the canvas equals the image, so the breeze rises out of
   the still painting with no jump.

   Motion rules (WCAG 2.2.2): it moves only under prefers-reduced-motion:
   no-preference, and the strip's "Pause motion" control (hero-strip.js, which
   sets data-paused on the strip) freezes it too. The loop rests off screen and
   in a hidden tab. It starts once the page has loaded and is idle. Without
   WebGL2, under forced colours, or on a device too slow to keep it smooth, the
   plain image stays. State is mirrored on the canvas as data-state (running |
   paused | static) for the CSS and the tests. */
(function () {
  'use strict';

  var art = document.querySelector('.hero-art');
  var img = art && art.querySelector('.hero-art-img');
  var canvas = art && art.querySelector('.hero-wind');
  if (!img || !canvas || !window.matchMedia) return;
  if (window.matchMedia('(forced-colors: active)').matches) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var strip = document.querySelector('[data-hero-strip]');

  var FRAME = 1000 / 30; // painted wind needs no more than 30 frames a second.
  var MAX_SIDE = 1700; // longest canvas side, px: the image has no more detail.
  var SLOW_MS = 110; // a mean frame gap above this, over SLOW_N frames, gives up.
  var SLOW_N = 40;
  var gl = null;

  var VERT = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_img, u_mask;
uniform vec2 u_res, u_scale, u_off; // canvas px; the object-fit: cover crop
uniform float u_t, u_wind;
out vec4 o;

float hash(ivec2 i) {
  uint n = uint(i.x) * 374761393u + uint(i.y) * 668265263u;
  n = (n ^ (n >> 13)) * 1274126177u;
  return float((n ^ (n >> 16)) & 65535u) / 65535.0;
}
float noise(vec2 v) { // -1..1
  vec2 f = fract(v); ivec2 i = ivec2(floor(v));
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return 2.0 * mix(mix(hash(i), hash(i + ivec2(1, 0)), f.x),
                   mix(hash(i + ivec2(0, 1)), hash(i + ivec2(1, 1)), f.x), f.y) - 1.0;
}

const float LINE = 0.572;   // the waterline, in image heights
const float ASPECT = 1.239; // image width / height

// How hard it blows at x (image heights), at time t, 0..1: gusts cross left to
// right, with lulls between them.
float gust(float x, float t) {
  float n = noise(vec2(x * 1.3 - t * 0.30, 3.7)) + 0.45 * noise(vec2(x * 3.0 - t * 0.62, 9.2));
  return smoothstep(-0.85, 1.05, n);
}

// Where the wind has pushed the foliage at q (above the waterline), and in z
// how much its leaves have turned to the light. Three scales, as in a real
// tree: the crown leans and springs back, the boughs follow a little later,
// the leaves flutter only while the gust is on them.
vec3 tree(vec2 q, float t) {
  float h = clamp((LINE - q.y) / 0.40, 0.0, 1.0);
  float root = smoothstep(0.0, 0.16, h);
  float g = gust(q.x, t);
  float crown = 0.9 * noise(vec2(q.x * 2.2, 21.0)); // each crown keeps its own time
  float lean = pow(h, 1.25) * (0.0135 * (g - 0.35)
             + 0.0062 * (0.45 + g) * sin(t * 1.35 - q.x * 2.4 + crown * 3.0));
  float late = gust(q.x - 0.06 - 0.10 * (1.0 - h), t);
  vec2 b = q * vec2(7.5, 8.5);
  float ph = 6.283 * noise(b * 0.55 + 31.0);
  vec2 bough = (0.3 + late) * vec2(0.0042 * sin(t * 2.1 + ph), 0.0026 * sin(t * 1.7 + ph * 1.3 + 1.0));
  float f1 = noise(q * 30.0 + vec2(-t * 2.3, t * 0.5));
  float f2 = noise(q * 30.0 + vec2(71.0 - t * 2.1, 13.0 - t * 0.6));
  vec2 leaf = g * g * vec2(f1, f2) * vec2(0.0026, 0.0020);
  float glint = (g - 0.4) * 0.11 * noise(q * vec2(9.0, 12.0) + vec2(-t * 1.1, 2.0)) + g * g * 0.05 * f1;
  return vec3(vec2(lean, 0.0) + root * (bough + leaf), root * glint);
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_res * u_scale + u_off;
  vec2 q = vec2(uv.x * ASPECT, uv.y);
  vec3 m = texture(u_mask, uv).rgb;
  float t = u_t;

  // Water: flat ripples bend the line of sight, finer near the far bank. They
  // stay smaller than the sway, so the reflection still reads as the tree.
  float n = clamp((q.y - LINE) / (1.0 - LINE), 0.0, 1.0);
  float far = log(0.10 + n);              // rows crowd together towards the bank
  float rip = 0.6 * sin(far * 34.0 - t * 1.5 + 2.4 * noise(vec2(q.x * 2.6 - t * 0.15, far * 5.0)))
            + 0.9 * noise(vec2(q.x * 4.0 - t * 0.30, far * 26.0 - t * 0.8));
  vec2 ripple = m.g * (0.35 + 0.65 * gust(q.x, t)) * rip * vec2(mix(0.0010, 0.0044, n), mix(0.0002, 0.0011, n));
  vec2 s = q - ripple * u_wind;

  // The tree, and the same tree folded over the waterline: Monet painted the
  // reflection at the same size, so the mirrored point moves with the real
  // one, at the same instant, upside down.
  bool water = s.y > LINE;
  vec3 d = tree(water ? vec2(s.x, 2.0 * LINE - s.y) : s, t);
  if (water) d.y = -d.y;
  d *= water ? m.b : m.r;

  vec3 c = texture(u_img, (s - d.xy * u_wind) / vec2(ASPECT, 1.0)).rgb;
  float light = d.z * (water ? 0.75 : 1.0) + m.g * 0.016 * rip * n;
  o = vec4(c * (1.0 + light * u_wind), 1.0);
}`;

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }
  var U = {};
  function build() {
    var pr = gl.createProgram();
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var p = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    ['img', 'mask', 'res', 'scale', 'off', 't', 'wind'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, 'u_' + n); });
    gl.uniform1i(U.img, 0);
    gl.uniform1i(U.mask, 1);
    return true;
  }
  function upload(unit, source) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  // The same crop as the image's object-fit: cover and object-position.
  function fit() {
    var w = art.clientWidth, h = art.clientHeight;
    if (!w || !h) return;
    var s = Math.min(window.devicePixelRatio || 1, MAX_SIDE / Math.max(w, h));
    canvas.width = Math.round(w * s);
    canvas.height = Math.round(h * s);
    gl.viewport(0, 0, canvas.width, canvas.height);
    var ia = img.naturalWidth / img.naturalHeight, ca = w / h;
    var sx = Math.min(1, ca / ia), sy = Math.min(1, ia / ca);
    var pos = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform2f(U.scale, sx, sy);
    gl.uniform2f(U.off, (1 - sx) * pos[0] / 100, (1 - sy) * pos[1] / 100);
    draw();
  }

  var t = 0; // seconds of wind
  var wind = 0; // 0 still .. 1 breeze; rises once, never snaps
  var last = 0;
  var raf = 0;
  var gaps = 0;
  var gapN = 0;
  var seen = true;
  var ready = false; // textures and program are in place
  var loading = false;
  var dropped = false; // too slow here: the image stays

  function draw() {
    gl.uniform1f(U.t, t);
    gl.uniform1f(U.wind, wind);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function paused() {
    return !!strip && strip.hasAttribute('data-paused');
  }

  function moving() {
    return ready && seen && !document.hidden && !reduce.matches && !paused();
  }

  function tick(now) {
    raf = 0;
    if (!moving()) return;
    var gap = last ? now - last : 0;
    if (!last || gap >= FRAME - 4) {
      last = now;
      if (gap) {
        gaps += gap;
        gapN++;
        if (gapN === SLOW_N) {
          if (gaps / gapN > SLOW_MS) return drop();
          gaps = gapN = 0;
        }
      }
      var dt = Math.min(gap, 100) / 1000;
      t += dt;
      wind += (1 - wind) * Math.min(1, dt * 1.6);
      draw();
    }
    raf = requestAnimationFrame(tick);
  }

  function drop() {
    dropped = true;
    ready = false;
    reconcile();
    var lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
  }

  // Bring the loop and data-state in line with the preference, the pause
  // control and what is on screen.
  function reconcile() {
    if (!reduce.matches && !ready && !loading && !dropped) return load();
    canvas.setAttribute('data-state', !ready || reduce.matches ? 'static' : paused() ? 'paused' : 'running');
    if (moving() && !raf) {
      last = 0; // time spent at rest is not a slow frame
      raf = requestAnimationFrame(tick);
    }
  }

  function start() {
    if (!build()) return false;
    upload(0, img);
    upload(1, mask);
    ready = true;
    fit();
    return true;
  }

  // Nothing is fetched or compiled until motion is allowed.
  var mask = new Image();
  function load() {
    loading = true;
    gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) {
      dropped = true;
      return reconcile();
    }
    mask.src = '/hero/hero-wind-mask.webp';
    Promise.all([img.decode(), mask.decode()])
      .then(function () {
        loading = false;
        if (!start()) dropped = true;
        reconcile();
      })
      .catch(function () {
        loading = false;
        dropped = true; // no mask or no image: the still painting stays.
        reconcile();
      });
  }

  function init() {
    reconcile();
    new ResizeObserver(function () {
      if (ready) fit();
    }).observe(art);
    new IntersectionObserver(function (entries) {
      seen = entries[entries.length - 1].isIntersecting;
      reconcile();
    }).observe(art);
    if (strip) new MutationObserver(reconcile).observe(strip, { attributes: true, attributeFilter: ['data-paused'] });
    document.addEventListener('visibilitychange', reconcile);
    reduce.addEventListener('change', reconcile);
    canvas.addEventListener('webglcontextlost', function (e) {
      if (dropped) return;
      e.preventDefault();
      ready = false;
      loading = true; // until the context is back
      reconcile();
    });
    canvas.addEventListener('webglcontextrestored', function () {
      loading = false;
      if (!start()) dropped = true;
      reconcile();
    });
  }

  function whenIdle() {
    if (window.requestIdleCallback) window.requestIdleCallback(init, { timeout: 2000 });
    else setTimeout(init, 200);
  }
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle);
})();
