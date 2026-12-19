"use client";
import React, { useEffect, useRef } from "react";

// A line of the resume running through a recognizer: to the right of the
// reading line it is written in Nepal Script, to the left it has been read into English.
const PHRASES = [
  "Software Engineer at MLExperts.ai",
  "AI Tutor grades handwritten homework",
  "Orchire scores candidates with agents",
  "LLM evals and fine-tuning datasets",
  "Amortec serverless data pipeline",
  "LREC 2026 Nepal Script on stone",
  "SIGUL 2024 Nepal Script OCR",
  "B.E. Computer Engineering, Kathmandu University",
];
// The same lines written in Nepal Script, spelled from a Devanagari transcription of the English
const PHRASES_NEWA = [
  "𑐳𑐦𑑂𑐚𑐰𑐾𑐫𑐬 𑐂𑐣𑑂𑐖𑐶𑐣𑐶𑐫𑐬 𑐊𑐚 𑐊𑐩𑐊𑐮𑐊𑐎𑑂𑐳𑐥𑐬𑑂𑐚𑑂𑐳 𑐜𑐚 𑐊𑐁𑐃",
  "𑐊𑐁𑐃 𑐚𑑂𑐫𑐸𑐚𑐬 𑐐𑑂𑐬𑐾𑐜𑑂𑐳 𑐴𑑂𑐫𑐵𑐣𑑂𑐜𑐬𑐶𑐚𑐣 𑐴𑑀𑐩𑐰𑐬𑑂𑐎",
  "𑐀𑐬𑑂𑐎𑐴𑐵𑐫𑐬 𑐳𑑂𑐎𑑀𑐬𑑂𑐳 𑐎𑑂𑐫𑐵𑐣𑑂𑐜𑐶𑐜𑐾𑐚𑑂𑐳 𑐰𑐶𑐠 𑐊𑐖𑐾𑐣𑑂𑐚𑑂𑐳",
  "𑐊𑐮𑐊𑐮𑐊𑐩 𑐂𑐨𑑂𑐫𑐵𑐮𑑂𑐳 𑐊𑐣𑑂𑐜 𑐦𑐵𑐂𑐣-𑐚𑑂𑐫𑐸𑐣𑐶𑐒 𑐜𑐾𑐚𑐵𑐳𑐾𑐚𑑂𑐳",
  "𑐊𑐩𑑀𑐬𑑂𑐚𑐾𑐎 𑐳𑐬𑑂𑐨𑐬𑐮𑐾𑐳 𑐜𑐾𑐚𑐵 𑐥𑐵𑐂𑐥𑐮𑐵𑐂𑐣",
  "𑐊𑐮𑐁𑐬𑐃𑐳𑐷 𑑒𑑐𑑒𑑖 𑐣𑐾𑐥𑐵𑐮 𑐳𑑂𑐎𑑂𑐬𑐶𑐥𑑂𑐚 𑐀𑐣 𑐳𑑂𑐚𑑀𑐣",
  "𑐳𑐶𑐐𑐸𑐮 𑑒𑑐𑑒𑑔 𑐣𑐾𑐥𑐵𑐮 𑐳𑑂𑐎𑑂𑐬𑐶𑐥𑑂𑐚 𑐌𑐳𑐷𑐁𑐬",
  "𑐧𑐷.𑐃. 𑐎𑐩𑑂𑐥𑑂𑐫𑐸𑐚𑐬 𑐂𑐣𑑂𑐖𑐶𑐣𑐶𑐫𑐬𑐶𑐒, 𑐎𑐵𑐛𑐩𑐵𑐜𑑁𑑄 𑐫𑐸𑐣𑐶𑐨𑐬𑑂𑐳𑐶𑐚𑐷",
];
const SEP = "   ·   ";
const H = 44; // CSS px of the band's type line
const SCALE = 2;

// Word by word, each word gets one slot as wide as its longer form, so the Nepal Script
// turns into the same English word as it crosses the reading line.
function pairs() {
  const out = [];
  PHRASES.forEach((latin, i) => {
    const la = latin.split(" ");
    const nb = PHRASES_NEWA[i].split(" ");
    // "MLExperts.ai" is three words in the transcription, so the extra words join the last slot
    while (nb.length > la.length) nb.splice(nb.length - 2, 2, nb[nb.length - 2] + " " + nb[nb.length - 1]);
    la.forEach((w, j) => out.push([w, nb[j] ?? ""]));
    out.push([SEP.trim(), SEP.trim()]);
  });
  return out;
}

function slots(tokens, fontA, fontB) {
  const m = document.createElement("canvas").getContext("2d");
  m.font = fontA; const gap = m.measureText("   ").width;
  const list = [];
  let x = 0;
  tokens.forEach(([ta, tb]) => {
    m.font = fontA; const wa = m.measureText(ta).width;
    m.font = fontB; const wb = m.measureText(tb).width;
    const w = Math.ceil(Math.max(wa, wb) + gap);
    list.push({ x, w });
    x += w;
  });
  return { list, total: x };
}

function strip(texts, layout, font, color) {
  const w = layout.total;
  const c = document.createElement("canvas");
  c.width = Math.min(16384, w * SCALE); c.height = H * SCALE;
  const g = c.getContext("2d");
  g.scale(c.width / w, SCALE);
  g.font = font;
  g.fillStyle = color;
  g.textBaseline = "middle";
  texts.forEach((t, i) => g.fillText(t, layout.list[i].x, H / 2 + 1));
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

      const fontA = '400 20px "IBM Plex Sans"';
      const fontB = '400 18px "Noto Sans Newa"';
      const tokens = pairs();
      const layout = slots(tokens, fontA, fontB);
      const a = strip(tokens.map((t) => t[0]), layout, fontA, "#11161c");
      const b = strip(tokens.map((t) => t[1]), layout, fontB, "#7a6a4f");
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
