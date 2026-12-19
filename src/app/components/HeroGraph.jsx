"use client";
import React, { useEffect, useRef } from "react";

// The resume read the way Arya's own systems read: each entry arrives as a
// rough scan, a detector boxes it, a recognizer sweeps it clean, and it joins
// a knowledge graph of the tools it was built with.
const ENTRIES = [
  { id: "mlx", kind: "work", title: "MLExperts.ai", line: "Software engineer, May 2024 to now", at: [0, 2.25], m: [0, 2.75] },
  { id: "tutor", kind: "work", title: "AI Tutor", line: "Grades handwritten homework", at: [-2.7, 1.25], m: [-1.3, 1.7] },
  { id: "orchire", kind: "work", title: "Orchire", line: "Scores candidates, agentic", at: [2.7, 1.3], m: [1.35, 1.6] },
  { id: "consoli", kind: "work", title: "ConsoliDocs", line: "LLM evals, fine-tuning data", at: [-1.25, 0.0], m: [-1.2, 0.55] },
  { id: "amortec", kind: "work", title: "Amortec", line: "Serverless data pipeline", at: [1.75, -0.15], m: [1.4, 0.45] },
  { id: "lrec", kind: "paper", title: "LREC 2026", line: "Nepal Script on stone, 12.61% CER", at: [-2.75, -1.8], m: [-1.15, -0.6] },
  { id: "sigul", kind: "paper", title: "SIGUL 2024", line: "Nepal Script OCR, 6.65% CER", at: [0.05, -2.4], m: [1.35, -0.7] },
  { id: "ku", kind: "school", title: "Kathmandu University", line: "B.E. Computer Engineering", at: [2.95, -1.95], m: [0.05, -1.75] },
];
const TOOLS = [
  { id: "openai", title: "OpenAI SDK", at: [-3.95, 2.35] },
  { id: "pillow", title: "Pillow", at: [-4.15, 0.45] },
  { id: "langchain", title: "LangChain", at: [4.0, 2.4] },
  { id: "django", title: "Django", at: [4.1, 0.6] },
  { id: "celery", title: "Celery + Redis", at: [0.25, 0.6] },
  { id: "aws", title: "AWS", at: [3.75, -0.95] },
  { id: "opik", title: "Opik", at: [-3.45, -0.4] },
  { id: "sqs", title: "Amazon SQS", at: [-0.45, -1.0] },
  { id: "pandas", title: "Pandas", at: [1.6, -1.15] },
  { id: "yolo", title: "YOLOv8", at: [-4.15, -1.1] },
  { id: "crnn", title: "CRNN + CTC", at: [-1.45, -2.95] },
];
const LINKS = {
  mlx: ["tutor", "orchire", "consoli", "amortec"],
  tutor: ["openai", "pillow"],
  orchire: ["langchain", "django", "celery", "aws"],
  consoli: ["opik", "celery", "sqs"],
  amortec: ["aws", "pandas"],
  lrec: ["yolo", "crnn"],
  sigul: ["crnn", "ku"],
};

const INK = "#11161c";
const SCALE = 3; // canvas pixels per CSS pixel on each card
const UNIT = 112; // CSS pixels per world unit at the reference size

function cardCanvas(entry, tool, rough) {
  const pad = 14;
  const title = tool ? `500 17px Geist` : `400 30px "Hedvig Letters Serif"`;
  const sub = `400 17px Geist`;
  const m = document.createElement("canvas").getContext("2d");
  m.font = title;
  const tw = m.measureText(entry.title).width;
  m.font = sub;
  const sw = tool ? 0 : m.measureText(entry.line).width;
  const w = Math.ceil(Math.max(tw, sw) + pad * 2);
  const h = tool ? 38 : 84;
  const c = document.createElement("canvas");
  c.width = w * SCALE; c.height = h * SCALE;
  const g = c.getContext("2d");
  g.scale(SCALE, SCALE);
  g.fillStyle = rough ? "#b9bfc4" : "#eef2f5";
  g.fillRect(0, 0, w, h);
  g.fillStyle = rough ? "#3a3f44" : INK;
  if (rough) g.filter = "blur(0.9px)";
  const j = rough ? 1.4 : 0;
  g.font = title;
  g.textBaseline = "alphabetic";
  if (rough) { g.save(); g.translate(pad, 0); g.rotate(-0.012); g.translate(-pad, 0); }
  g.fillText(entry.title, pad + j, tool ? 25 : 37 + j * 0.5);
  if (!tool) {
    g.font = sub;
    g.fillStyle = rough ? "#4a4f54" : "#3c4650";
    g.fillText(entry.line, pad - j * 0.5, 65);
  }
  if (rough) {
    g.restore();
    g.filter = "none";
    // scanner speckle and a dropout band, as a phone photo of a page has
    for (let i = 0; i < w * h * 0.05; i++) {
      g.fillStyle = Math.random() < 0.5 ? "rgba(20,24,28,0.35)" : "rgba(255,255,255,0.4)";
      g.fillRect(Math.random() * w, Math.random() * h, 0.8, 0.8);
    }
    g.fillStyle = "rgba(255,255,255,0.18)";
    g.fillRect(0, h * (0.3 + Math.random() * 0.4), w, 2);
  }
  return { canvas: c, w, h };
}

const HeroGraph = () => {
  const mount = useRef(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const el = mount.current;

    (async () => {
      const [THREE, { gsap }] = await Promise.all([import("three"), import("gsap")]);
      await Promise.all([
        document.fonts.load('400 30px "Hedvig Letters Serif"'),
        document.fonts.load("500 17px Geist"),
        document.fonts.load("400 17px Geist"),
      ]).catch(() => {});
      if (disposed || !el) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
      camera.position.set(0, 0, 15);
      const group = new THREE.Group();
      scene.add(group);

      const disposables = [];
      const cards = new Map();
      const plane = new THREE.PlaneGeometry(1, 1);
      disposables.push(plane);

      const makeCard = (entry, tool) => {
        const clean = cardCanvas(entry, tool, false);
        const rough = cardCanvas(entry, tool, true);
        const tClean = new THREE.CanvasTexture(clean.canvas);
        const tRough = new THREE.CanvasTexture(rough.canvas);
        [tClean, tRough].forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; disposables.push(t); });
        const u = {
          uClean: { value: tClean },
          uRough: { value: tRough },
          uScan: { value: reduce ? 1.2 : -0.2 },
          uBox: { value: 0 },
          uShow: { value: reduce ? 1 : 0 },
          uAspect: { value: clean.w / clean.h },
        };
        const mat = new THREE.ShaderMaterial({
          uniforms: u,
          transparent: true,
          depthWrite: false,
          vertexShader: /* glsl */ `
            varying vec2 vUv;
            void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
          `,
          fragmentShader: /* glsl */ `
            uniform sampler2D uClean;
            uniform sampler2D uRough;
            uniform float uScan;
            uniform float uBox;
            uniform float uShow;
            uniform float uAspect;
            varying vec2 vUv;
            void main() {
              vec4 a = texture2D(uRough, vUv);
              vec4 b = texture2D(uClean, vUv);
              float read = step(vUv.x, uScan);
              vec4 c = mix(a, b, read);
              // the recognizer's sweep: a hot column with a short trail
              float d = uScan - vUv.x;
              float sweep = smoothstep(0.0, 0.004, d) * (1.0 - smoothstep(0.004, 0.09, d));
              sweep *= step(uScan, 1.0);
              c.rgb = mix(c.rgb, vec3(0.94, 0.48, 0.17), sweep * 0.85);
              // the detector's box, drawn 1.5px inside the edge
              float ex = min(vUv.x, 1.0 - vUv.x) * uAspect;
              float ey = min(vUv.y, 1.0 - vUv.y);
              float edge = 1.0 - smoothstep(0.018, 0.04, min(ex, ey));
              c.rgb = mix(c.rgb, vec3(0.94, 0.48, 0.17), edge * uBox);
              gl_FragColor = vec4(c.rgb, c.a * uShow);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        });
        disposables.push(mat);
        const mesh = new THREE.Mesh(plane, mat);
        mesh.scale.set(clean.w / UNIT, clean.h / UNIT, 1);
        mesh.position.set(entry.at[0], entry.at[1], tool ? -0.6 : 0);
        mesh.renderOrder = 2;
        group.add(mesh);
        cards.set(entry.id, { mesh, u, tool, entry });
      };
      ENTRIES.forEach((e) => makeCard(e, false));
      TOOLS.forEach((t) => makeCard(t, true));

      // edges: each grows from its entry to the tool or project it names
      const edges = [];
      Object.entries(LINKS).forEach(([from, tos]) => {
        tos.forEach((to) => {
          const a = cards.get(from).mesh.position, b = cards.get(to).mesh.position;
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute([a.x, a.y, a.z - 0.01, b.x, b.y, b.z - 0.01], 3));
          geo.setAttribute("aT", new THREE.Float32BufferAttribute([0, 1], 1));
          const u = { uDraw: { value: reduce ? 1 : 0 }, uPulse: { value: -1 } };
          const mat = new THREE.ShaderMaterial({
            uniforms: u,
            transparent: true,
            depthWrite: false,
            vertexShader: /* glsl */ `
              attribute float aT; varying float vT;
              void main() { vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
            `,
            fragmentShader: /* glsl */ `
              uniform float uDraw; uniform float uPulse; varying float vT;
              void main() {
                float on = step(vT, uDraw);
                float p = 1.0 - smoothstep(0.0, 0.12, abs(vT - uPulse));
                vec3 c = mix(vec3(0.55, 0.62, 0.68), vec3(0.94, 0.48, 0.17), p);
                gl_FragColor = vec4(c, on * (0.45 + p * 0.55));
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
              }
            `,
          });
          disposables.push(geo, mat);
          const line = new THREE.Line(geo, mat);
          line.renderOrder = 1;
          group.add(line);
          edges.push({ from, to, u, geo, line });
        });
      });

      // layout: the graph takes the right of the hero when there is room
      const place = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const wide = w > 960;
        // a phone gets the entries alone, pulled in close; the tools stay for wide screens
        cards.forEach((c) => {
          c.mesh.visible = wide || !c.tool;
          const [x, y] = wide ? c.entry.at : c.entry.m || c.entry.at;
          c.mesh.position.set(wide ? x * 0.93 : x, y, c.tool ? -0.6 : 0);
        });
        edges.forEach((ed) => {
          const a = cards.get(ed.from).mesh, b = cards.get(ed.to).mesh;
          ed.line.visible = a.visible && b.visible;
          const p = ed.geo.attributes.position;
          p.setXYZ(0, a.position.x, a.position.y, a.position.z - 0.01);
          p.setXYZ(1, b.position.x, b.position.y, b.position.z - 0.01);
          p.needsUpdate = true;
          ed.geo.computeBoundingSphere();
        });
        const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        const visW = visH * camera.aspect;
        const s = wide
          ? Math.min((visW * 0.55) / 9.0, (visH * 0.9) / 6.4)
          : Math.min((visW * 0.94) / 5.6, (visH * 0.52) / 5.4);
        group.scale.setScalar(s);
        group.position.set(wide ? visW * 0.19 : 0, wide ? 0.05 : visH * 0.22, 0);
      };
      place();
      const ro = new ResizeObserver(place);
      ro.observe(el);

      // every tween lives in one context so unmounting kills them all
      const ctx = gsap.context(() => {});
      let tl;
      ctx.add(() => { tl = gsap.timeline({ delay: 0.3 }); });
      if (!reduce) {
        ENTRIES.forEach((e, i) => {
          const c = cards.get(e.id).u;
          const t = i * 0.42;
          tl.to(c.uShow, { value: 1, duration: 0.25, ease: "power1.out" }, t)
            .to(c.uBox, { value: 1, duration: 0.18, ease: "steps(3)" }, t + 0.2)
            .to(c.uScan, { value: 1.2, duration: 0.75, ease: "power1.inOut" }, t + 0.4)
            .to(c.uBox, { value: 0, duration: 0.4, ease: "power2.out" }, t + 1.15);
          edges.filter((ed) => ed.from === e.id).forEach((ed, k) => {
            tl.to(ed.u.uDraw, { value: 1, duration: 0.55, ease: "power2.out" }, t + 1.05 + k * 0.08);
            const tool = cards.get(ed.to);
            if (tool.tool) {
              tl.to(tool.u.uShow, { value: 1, duration: 0.2 }, t + 1.35 + k * 0.08)
                .to(tool.u.uScan, { value: 1.2, duration: 0.35, ease: "none" }, t + 1.4 + k * 0.08);
            }
          });
        });
      }

      // afterwards a signal runs along a random edge, and now and then a card is read again
      const pulse = () => {
        if (disposed) return;
        const ed = edges[Math.floor(Math.random() * edges.length)];
        ctx.add(() => gsap.fromTo(ed.u.uPulse, { value: -0.15 }, { value: 1.15, duration: 1.1, ease: "none", onComplete: pulse }));
      };
      const reread = () => {
        if (disposed) return;
        const e = ENTRIES[Math.floor(Math.random() * ENTRIES.length)];
        const c = cards.get(e.id).u;
        ctx.add(() =>
          gsap.timeline({ onComplete: () => ctx.add(() => gsap.delayedCall(2.6, reread)) })
            .set(c.uScan, { value: -0.2 })
            .to(c.uBox, { value: 1, duration: 0.15, ease: "steps(2)" })
            .to(c.uScan, { value: 1.2, duration: 0.7, ease: "power1.inOut" })
            .to(c.uBox, { value: 0, duration: 0.35 }, "-=0.1")
        );
      };
      if (!reduce) tl.call(() => { pulse(); ctx.add(() => gsap.delayedCall(1.5, reread)); });

      // pointer: the graph leans toward it
      const tilt = { x: 0, y: 0 };
      let toX, toY;
      ctx.add(() => {
        toX = gsap.quickTo(tilt, "x", { duration: 1.4, ease: "power3.out" });
        toY = gsap.quickTo(tilt, "y", { duration: 1.4, ease: "power3.out" });
      });
      const onMove = (e) => {
        toY((e.clientX / window.innerWidth - 0.5) * 0.28);
        toX((e.clientY / window.innerHeight - 0.5) * 0.18);
      };
      if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

      const timer = new THREE.Timer();
      timer.connect(document);
      const frame = () => {
        timer.update();
        const t = timer.getElapsed();
        group.rotation.y = -0.12 + Math.sin(t * 0.18) * 0.06 + tilt.y;
        group.rotation.x = 0.04 + tilt.x;
        renderer.render(scene, camera);
      };
      let running = false;
      const start = () => { if (!running) { running = true; renderer.setAnimationLoop(frame); } };
      const stop = () => { if (running) { running = false; renderer.setAnimationLoop(null); } };
      let io;
      if (reduce) {
        group.rotation.set(0.04, -0.12, 0);
        renderer.render(scene, camera);
        ro.disconnect();
        const still = new ResizeObserver(() => { place(); renderer.render(scene, camera); });
        still.observe(el);
        io = still;
      } else {
        io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
        io.observe(el);
      }
      el.dataset.ready = "true";

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        ctx.kill();
        timer.dispose();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={mount} className="hero__graph" aria-hidden="true" />;
};

export default HeroGraph;
