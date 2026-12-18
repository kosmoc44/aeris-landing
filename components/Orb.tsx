"use client";

import { useEffect, useRef, useState } from "react";

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

// A soft, breathing sphere drawn entirely in a fragment shader.
// Its edge wobbles with noise, leans toward the pointer, and the light follows the pointer too.
const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return v;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec2 m = (u_mouse - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y));
  float t = u_time * 0.32;

  float ang = atan(p.y, p.x);
  float r = length(p);
  vec2 ring = vec2(cos(ang), sin(ang));
  float R = 0.30 + 0.05 * (fbm(ring * 1.2 + t) - 0.5) + 0.012 * sin(ang * 3.0 + t * 2.0);
  vec2 md = m - p;
  float lean = exp(-dot(md, md) * 5.0) * 0.045 * max(dot(ring, normalize(md + 1e-4)), 0.0);
  R += lean;

  float d = r - R;
  float aa = 1.5 / min(u_res.x, u_res.y);
  float alpha = 1.0 - smoothstep(-aa, aa, d);

  float z = sqrt(max(R * R - r * r, 0.0)) / R;
  vec3 n = normalize(vec3(p / R, z + 0.0001));
  vec3 L = normalize(vec3(m * 1.4 + vec2(-0.25, 0.35), 0.75));
  float diff = max(dot(n, L), 0.0);

  vec2 q = p * 2.6 + n.xy * 1.4;
  float f = fbm(q + vec2(t, -t * 0.7) + 1.6 * fbm(q * 1.4 - t * 0.8));

  vec3 ember = vec3(1.0, 0.31, 0.10);
  vec3 peach = vec3(1.0, 0.72, 0.58);
  vec3 plum  = vec3(0.28, 0.08, 0.16);
  vec3 cream = vec3(0.99, 0.96, 0.91);
  vec3 ink   = vec3(0.06, 0.063, 0.05);

  vec3 col = mix(plum, ember, smoothstep(0.25, 0.65, f));
  col = mix(col, peach, smoothstep(0.58, 0.88, f) * 0.85);
  col *= 0.30 + 0.95 * diff;
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 28.0);
  col += cream * spec * 0.8;
  float rim = pow(1.0 - z, 2.4);
  col = mix(col, ink, rim * 0.5);
  col += vec3(1.0, 0.5, 0.3) * pow(1.0 - z, 7.0) * 0.7;

  float glow = exp(-max(d, 0.0) * 14.0) * 0.16 * (1.0 - alpha);
  vec3 outCol = col * alpha + ember * glow;
  gl_FragColor = vec4(outCol, alpha + glow);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function Orb({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true, alpha: true });
    if (!gl) {
      setFailed(true);
      return;
    }
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setFailed(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 4 : (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (reduce) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  if (failed) {
    return (
      <div aria-hidden className={className}>
        <div className="mx-auto aspect-square h-[60%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd2bd,#ff4f1a_45%,#47142a_100%)]" />
      </div>
    );
  }
  return <canvas ref={ref} aria-hidden className={className} />;
}
