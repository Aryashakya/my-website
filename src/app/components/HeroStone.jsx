"use client";
import React, { useEffect, useRef } from "react";

// The name cut into a stone slab and read by raking light, the way
// inscriptions are photographed for OCR. The pointer holds the lamp.
const FONT = '400 100px "Hedvig Letters Serif"';

function hash(x, y) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function valueNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// Height field: stone grain everywhere, the letters cut in with sloped walls.
function carve(w, h, layout) {
  const cut = document.createElement("canvas");
  cut.width = w; cut.height = h;
  const g = cut.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff";
  g.font = FONT.replace("100px", `${layout.size}px`);
  g.textBaseline = "alphabetic";
  if ("letterSpacing" in g) g.letterSpacing = `${layout.tracking}px`;
  // a cut is wider at the surface than at its floor: stack blurred passes
  const passes = [
    { blur: layout.size * 0.028, alpha: 0.55 },
    { blur: layout.size * 0.012, alpha: 0.7 },
    { blur: 0, alpha: 1 },
  ];
  const acc = new Float32Array(w * h);
  passes.forEach((p) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#000"; g.fillRect(0, 0, w, h);
    g.filter = p.blur ? `blur(${p.blur}px)` : "none";
    g.fillStyle = "#fff";
    layout.words.forEach((wd) => g.fillText(wd.text, wd.x, wd.y));
    const d = g.getImageData(0, 0, w, h).data;
    for (let i = 0; i < w * h; i++) acc[i] += (d[i * 4] / 255) * p.alpha;
  });
  g.filter = "none";
  const total = passes.reduce((s, p) => s + p.alpha, 0);
  const height = new Float32Array(w * h);
  const letter = new Float32Array(w * h);
  const s1 = 1 / 90, s2 = 1 / 22, s3 = 1 / 5;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const l = acc[i] / total;
      letter[i] = l;
      const grain =
        valueNoise(x * s1, y * s1) * 0.55 +
        valueNoise(x * s2 + 31, y * s2) * 0.3 +
        valueNoise(x * s3, y * s3 + 17) * 0.15;
      height[i] = grain * 0.18 - l * 0.9;
    }
  }
  return { height, letter };
}

function textures(THREE, w, h, field, strength) {
  const { height, letter } = field;
  const normal = new Uint8Array(w * h * 4);
  const albedo = new Uint8Array(w * h * 4);
  const at = (x, y) => height[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      // canvas rows run downward; flipY on the texture turns them up
      normal[i * 4] = ((-dx / len) * 0.5 + 0.5) * 255;
      normal[i * 4 + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      normal[i * 4 + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      normal[i * 4 + 3] = 255;
      // basalt, the cut floors dusted pale the way epigraphers chalk them
      const n = valueNoise(x / 7, y / 7) * 0.5 + valueNoise(x / 40, y / 40) * 0.5;
      const base = 40 + n * 20;
      const dust = letter[i] * 92;
      albedo[i * 4] = base + dust;
      albedo[i * 4 + 1] = base + 4 + dust;
      albedo[i * 4 + 2] = base + 6 + dust * 0.9;
      albedo[i * 4 + 3] = 255;
    }
  }
  const mk = (data, srgb) => {
    const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
    t.flipY = true;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  };
  return { normalMap: mk(normal, false), map: mk(albedo, true) };
}

const HeroStone = ({ nameRef }) => {
  const mount = useRef(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const el = mount.current;

    (async () => {
      const [THREE, { gsap }] = await Promise.all([import("three"), import("gsap")]);
      await document.fonts.load(FONT).catch(() => {});
      if (disposed || !el) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "low-power" });
      } catch {
        return; // no WebGL: the hero keeps its plain type
      }
      const dpr = Math.min(window.devicePixelRatio, 1.75);
      renderer.setPixelRatio(dpr);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x15181a);
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 5;

      const material = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
      scene.add(plane);

      const lamp = new THREE.PointLight(0xffe2bd, 0, 0, 1.4);
      scene.add(lamp);
      const fill = new THREE.HemisphereLight(0xb8c7d4, 0x1a1712, 0.55);
      scene.add(fill);

      // where the lamp is, in 0..1 across the slab, and how low it hangs
      const light = { u: -0.25, v: 0.5, power: 0 };
      let W = 0, H = 0, line = 0.6;

      const build = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        W = w; H = h;
        renderer.setSize(w, h, false);
        camera.left = -w / 2; camera.right = w / 2; camera.top = h / 2; camera.bottom = -h / 2;
        camera.updateProjectionMatrix();
        plane.scale.set(w, h, 1);

        // the cut follows the visible heading, so the stone and the page agree
        const host = el.getBoundingClientRect();
        const scale = Math.min(1, 1600 / w);
        const tw = Math.round(w * scale), th = Math.round(h * scale);
        const heading = nameRef.current;
        const size = heading ? parseFloat(getComputedStyle(heading).fontSize) * scale : th * 0.3;
        const spans = heading ? [...heading.querySelectorAll(".hero__word")] : [];
        const words = spans.length
          ? spans.map((sp) => {
              const r = sp.getBoundingClientRect();
              // baseline from the font's own metrics: ascent 1020 of a 1340 line box
              const lead = (r.height - (size / scale) * 1.34) / 2;
              return {
                text: sp.textContent,
                x: (r.left - host.left) * scale,
                y: (r.top - host.top + lead) * scale + size * 1.02,
              };
            })
          : [{ text: "Arya Shakya", x: tw * 0.06, y: th * 0.55 }];
        const ls = heading ? parseFloat(getComputedStyle(heading).letterSpacing) : 0;
        const layout = { size, words, tracking: (Number.isFinite(ls) ? ls : 0) * scale };
        const box = heading?.getBoundingClientRect();
        const old = [material.map, material.normalMap];
        const t = textures(THREE, tw, th, carve(tw, th, layout), 7 * (size / 160));
        line = box ? (box.top - host.top + box.height * 0.55) / h : 0.6;
        material.map = t.map; material.normalMap = t.normalMap;
        material.needsUpdate = true;
        old.forEach((o) => o?.dispose());
      };
      build();
      let pending;
      const ro = new ResizeObserver(() => {
        clearTimeout(pending);
        pending = setTimeout(() => { build(); if (reduce) draw(); }, 180);
      });
      ro.observe(el);

      const draw = () => {
        lamp.position.set((light.u - 0.5) * W, (light.v - 0.5) * -H, Math.max(W, H) * 0.085);
        lamp.distance = Math.max(W, H) * 2.2;
        lamp.intensity = light.power * Math.max(W, H) * 4.5;
        renderer.render(scene, camera);
      };

      const tl = gsap.timeline();
      const toU = gsap.quickTo(light, "u", { duration: 1.4, ease: "power3.out" });
      const toV = gsap.quickTo(light, "v", { duration: 1.4, ease: "power3.out" });
      let following = false;
      const onMove = (e) => {
        if (!following) return;
        const r = el.getBoundingClientRect();
        toU((e.clientX - r.left) / r.width);
        toV((e.clientY - r.top) / r.height);
      };

      if (reduce) {
        Object.assign(light, { u: 0.16, v: line - 0.2, power: 1 });
        draw();
      } else {
        // the lamp comes up and drags across the slab, low, from left to right
        light.v = line - 0.12;
        tl.to(light, { power: 1, duration: 1.2, ease: "power2.out" }, 0.1)
          .to(light, { u: 1.1, duration: 3.2, ease: "power2.inOut" }, 0.1)
          .to(light, { u: 0.16, v: line - 0.2, duration: 2, ease: "power3.inOut" })
          .call(() => { following = true; });
        // without a pointer the lamp keeps drifting so the cuts keep turning
        if (window.matchMedia("(hover: none)").matches) {
          tl.to(light, { u: 0.86, v: line - 0.2, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 });
        }
        window.addEventListener("pointermove", onMove, { passive: true });
      }

      let running = false;
      const loop = () => draw();
      const start = () => { if (!running && !reduce) { running = true; renderer.setAnimationLoop(loop); } };
      const stop = () => { if (running) { running = false; renderer.setAnimationLoop(null); } };
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
      io.observe(el);

      el.dataset.ready = "true";

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        clearTimeout(pending);
        window.removeEventListener("pointermove", onMove);
        tl.kill();
        gsap.killTweensOf(light);
        plane.geometry.dispose();
        material.map?.dispose();
        material.normalMap?.dispose();
        material.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [nameRef]);

  return <div ref={mount} className="hero__stone" aria-hidden="true" />;
};

export default HeroStone;
