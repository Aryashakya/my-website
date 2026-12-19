"use client";
import React, { useEffect, useRef } from "react";

// A line of the resume running through a recognizer: to the right of the
// reading line it is Nepal Script, to the left it has been read into English.
const PHRASES = [
  "Software Engineer at MLExperts.ai",
  "AI Tutor grades handwritten homework",
  "Orchire scores candidates with agents",
  "ConsoliDocs LLM evals and datasets",
  "Amortec serverless data pipeline",
  "LREC 2026 Nepal Script on stone",
  "SIGUL 2024 Nepal Script OCR",
  "B.E. Computer Engineering, Kathmandu University",
];
const SEP = "   ·   ";
const H = 44; // CSS px of the band's type line
const SCALE = 2;

function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// Newa letters, U+11400 to U+11434, one per Latin letter so the words keep their length
function toNewa(text, rand) {
  return [...text].map((ch) => (/[A-Za-z0-9]/.test(ch) ? String.fromCodePoint(0x11400 + Math.floor(rand() * 0x35)) : ch)).join("");
}

function strip(text, font, color) {
  const m = document.createElement("canvas").getContext("2d");
  m.font = font;
  const w = Math.ceil(m.measureText(text).width);
  const c = document.createElement("canvas");
  c.width = Math.min(16384, w * SCALE); c.height = H * SCALE;
  const g = c.getContext("2d");
  g.scale(c.width / w, SCALE);
  g.font = font;
  g.fillStyle = color;
  g.textBaseline = "middle";
  g.fillText(text, 0, H / 2 + 1);
  return { canvas: c, w };
}

const HeroStream = () => {
  const mount = useRef(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const el = mount.current;

    (async () => {
      const [THREE, { gsap }] = await Promise.all([import("three"), import("gsap")]);
      await Promise.all([document.fonts.load('400 20px "IBM Plex Sans"'), document.fonts.load('400 22px "Noto Sans Newa"', "\u{11400}")]).catch(() => {});
      if (disposed || !el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      el.dataset.live = "true";

      const latin = PHRASES.join(SEP) + SEP;
      const newa = toNewa(latin, seeded(7));
      const a = strip(latin, '400 20px "IBM Plex Sans"', "#11161c");
      const b = strip(newa, '400 22px "Noto Sans Newa"', "#7a6a4f");
      const tA = new THREE.CanvasTexture(a.canvas);
      const tB = new THREE.CanvasTexture(b.canvas);
      [tA, tB].forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; });

      const u = {
        uRead: { value: tA },
        uRaw: { value: tB },
        uPos: { value: 0 },
        uLine: { value: 0.4 },
        uWidth: { value: 1 },
        uWA: { value: a.w },
        uWB: { value: b.w },
        uOn: { value: reduce ? 1 : 0 },
      };
      const mat = new THREE.ShaderMaterial({
        uniforms: u,
        transparent: true,
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D uRead; uniform sampler2D uRaw;
          uniform float uPos; uniform float uLine; uniform float uWidth;
          uniform float uWA; uniform float uWB; uniform float uOn;
          varying vec2 vUv;
          void main() {
            float px = vUv.x * uWidth + uPos;           // CSS px along the stream
            vec4 read = texture2D(uRead, vec2(px / uWA, vUv.y));
            vec4 raw = texture2D(uRaw, vec2(px / uWB, vUv.y));
            float left = step(vUv.x, uLine);
            vec4 c = mix(raw, read, left);
            // the reading line, and a short warm wake where text has just been read
            float d = (uLine - vUv.x) * uWidth;
            float line = 1.0 - smoothstep(0.0, 1.5, abs(d));
            float wake = smoothstep(0.0, 2.0, d) * (1.0 - smoothstep(2.0, 70.0, d));
            vec3 accent = vec3(0.01, 0.44, 0.31);
            c.rgb = mix(c.rgb, accent, wake * c.a * 0.85);
            c = mix(c, vec4(accent, 1.0), line * uOn);
            c.a *= uOn;
            gl_FragColor = c;
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      });
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
      const scene = new THREE.Scene();
      scene.add(quad);
      const camera = new THREE.Camera();

      const place = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        u.uWidth.value = w;
        u.uLine.value = w < 700 ? 0.5 : 0.4;
      };
      place();
      const ro = new ResizeObserver(() => { place(); if (reduce) renderer.render(scene, camera); });
      ro.observe(el);

      const ctx = gsap.context(() => {});
      const speed = { v: reduce ? 0 : 46 }; // CSS px a second
      const onEnter = () => ctx.add(() => gsap.to(speed, { v: 14, duration: 0.6, ease: "power2.out" }));
      const onLeave = () => ctx.add(() => gsap.to(speed, { v: 46, duration: 0.8, ease: "power2.inOut" }));
      if (!reduce) {
        ctx.add(() => {
          gsap.to(u.uOn, { value: 1, duration: 1.2, ease: "power2.out", delay: 0.4 });
          gsap.from(u.uLine, { value: 0, duration: 1.6, ease: "expo.out", delay: 0.4 });
        });
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);
      }

      const timer = new THREE.Timer();
      timer.connect(document);
      const frame = () => {
        timer.update();
        u.uPos.value += Math.min(timer.getDelta(), 0.05) * speed.v;
        renderer.render(scene, camera);
      };
      let running = false;
      const start = () => { if (!running) { running = true; renderer.setAnimationLoop(frame); } };
      const stop = () => { if (running) { running = false; renderer.setAnimationLoop(null); } };
      let io = null;
      if (reduce) renderer.render(scene, camera);
      else { io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())); io.observe(el); }
      el.dataset.ready = "true";

      cleanup = () => {
        stop();
        io?.disconnect();
        ro.disconnect();
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
        ctx.kill();
        timer.dispose();
        quad.geometry.dispose();
        mat.dispose(); tA.dispose(); tB.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
        delete el.dataset.live;
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div ref={mount} className="stream" aria-hidden="true">
      <p className="stream__still">{PHRASES.join(SEP)}</p>
    </div>
  );
};

export default HeroStream;
