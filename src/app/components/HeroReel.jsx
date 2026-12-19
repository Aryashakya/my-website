"use client";
import React, { useEffect, useRef } from "react";

// A reel of the real work: the project screens on a gently curved strip.
// It drifts on its own, follows a drag or a sideways scroll, and bends with speed.
const SHOTS = [
  { src: "/images/projects/aakhah.png", title: "Aakhah, Nepal Lipi text recognition", href: "https://aakhah.vercel.app/demo", label: "Open the demo" },
  { src: "/images/projects/laptey.png", title: "Food Delivery Website", href: "https://github.com/ashutoshbr/Laptey", label: "Source on GitHub" },
  { src: "/images/projects/eledger.png", title: "eLedger", href: "https://github.com/ashutoshbr/e-Ledger", label: "Source on GitHub" },
];

const HeroReel = ({ captionRef }) => {
  const mount = useRef(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const el = mount.current;

    (async () => {
      const [THREE, { gsap }] = await Promise.all([import("three"), import("gsap")]);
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
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 10);

      const loader = new THREE.TextureLoader();
      const textures = await Promise.all(
        SHOTS.map((s) => new Promise((res) => loader.load(s.src, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, () => res(null))))
      );
      if (disposed) { textures.forEach((t) => t?.dispose()); renderer.dispose(); return; }

      // six frames, the three screens twice, so the strip can loop
      const CARD_W = 3.2, CARD_H = 2.0, GAP = 0.32;
      const STEP = CARD_W + GAP;
      const COUNT = 6;
      const LOOP = STEP * COUNT;
      const geo = new THREE.PlaneGeometry(CARD_W, CARD_H, 32, 8);
      const uniforms = { uBend: { value: 0 }, uIntro: { value: reduce ? 1 : 0 } };
      const frames = [];
      for (let i = 0; i < COUNT; i++) {
        const k = i % SHOTS.length;
        const tex = textures[k];
        const img = tex?.image;
        const imgAspect = img ? img.width / img.height : 16 / 10;
        const mat = new THREE.ShaderMaterial({
          uniforms: {
            ...uniforms,
            uMap: { value: tex },
            uFocus: { value: 0 },
            uCover: { value: new THREE.Vector2(1, 1) },
            uOffset: { value: 0 },
          },
          vertexShader: /* glsl */ `
            uniform float uBend;
            uniform float uIntro;
            uniform float uOffset;
            varying vec2 vUv;
            void main() {
              vUv = uv;
              vec4 w = modelMatrix * vec4(position, 1.0);
              // the strip curves away at the edges and bows with speed
              w.z -= w.x * w.x * 0.02;
              w.y += sin(uv.x * 3.14159) * uBend * 0.35;
              w.y -= (1.0 - uIntro) * (1.6 + uOffset * 0.4);
              gl_Position = projectionMatrix * viewMatrix * w;
            }
          `,
          fragmentShader: /* glsl */ `
            uniform sampler2D uMap;
            uniform float uFocus;
            uniform float uIntro;
            uniform vec2 uCover;
            varying vec2 vUv;
            void main() {
              // cover-fit the screenshot, anchored to its top like a browser
              vec2 uv = vec2((vUv.x - 0.5) * uCover.x + 0.5, 1.0 - (1.0 - vUv.y) * uCover.y);
              vec4 c = texture2D(uMap, uv);
              float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
              c.rgb = mix(vec3(g) * 0.92 + 0.04, c.rgb, uFocus);
              gl_FragColor = vec4(c.rgb, uIntro);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
          transparent: true,
        });
        const frameAspect = CARD_W / CARD_H;
        if (imgAspect > frameAspect) mat.uniforms.uCover.value.set(frameAspect / imgAspect, 1);
        else mat.uniforms.uCover.value.set(1, imgAspect / frameAspect);
        mat.uniforms.uOffset.value = i % 3;
        const mesh = new THREE.Mesh(geo, mat);
        scene.add(mesh);
        frames.push({ mesh, mat, k });
      }

      const state = { pos: 0, vel: 0, target: 0 };
      const place = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // fit about two and a half frames across a phone, four on a wide screen
        const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        const visW = visH * camera.aspect;
        const across = w < 700 ? 1.35 : w < 1100 ? 2.4 : 3.6;
        const s = Math.min(visW / (STEP * across), (visH * 0.88) / CARD_H);
        scene.scale.setScalar(s);
      };
      place();
      const ro = new ResizeObserver(() => { place(); if (reduce) render(); });
      ro.observe(el);

      // input: drag, sideways wheel, or nothing (it drifts)
      let dragging = false, lastX = 0;
      const unitsPerPx = () => {
        const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        return (visH * camera.aspect) / el.clientWidth / scene.scale.x;
      };
      const down = (e) => { dragging = true; lastX = e.clientX; el.setPointerCapture?.(e.pointerId); };
      const move = (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX; lastX = e.clientX;
        state.target -= dx * unitsPerPx();
      };
      const up = () => { dragging = false; };
      const wheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // leave page scrolling alone
        e.preventDefault();
        state.target += e.deltaX * unitsPerPx();
      };
      if (!reduce) {
        el.addEventListener("pointerdown", down);
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerup", up);
        el.addEventListener("wheel", wheel, { passive: false });
      }

      const ctx = gsap.context(() => {});
      if (!reduce) {
        ctx.add(() => {
          gsap.to(uniforms.uIntro, { value: 1, duration: 1.6, ease: "expo.out", delay: 0.5 });
          gsap.from(state, { target: -STEP * 1.5, pos: -STEP * 1.5, duration: 2.4, ease: "expo.out", delay: 0.5 });
        });
      }

      let shown = -1;
      const caption = captionRef?.current;
      const setCaption = (k) => {
        if (!caption || k === shown) return;
        shown = k;
        const s = SHOTS[k];
        const t = caption.querySelector("[data-reel-title]");
        const a = caption.querySelector("[data-reel-link]");
        if (!t || !a) return;
        ctx.add(() =>
          gsap.timeline()
            .to([t, a], { autoAlpha: 0, y: -6, duration: 0.18, ease: "power1.in" })
            .add(() => { t.textContent = s.title; a.textContent = s.label; a.href = s.href; })
            .to([t, a], { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" })
        );
      };

      const render = () => {
        let best = Infinity, bestK = 0;
        frames.forEach((f, i) => {
          let x = i * STEP - state.pos;
          x = ((((x + LOOP / 2) % LOOP) + LOOP) % LOOP) - LOOP / 2;
          f.mesh.position.x = x;
          const focus = Math.max(0, 1 - Math.abs(x) / (STEP * 0.9));
          f.mat.uniforms.uFocus.value = focus;
          if (Math.abs(x) < best) { best = Math.abs(x); bestK = f.k; }
        });
        uniforms.uBend.value = THREE.MathUtils.clamp(state.vel * 4, -1, 1);
        setCaption(bestK);
        renderer.render(scene, camera);
      };

      const timer = new THREE.Timer();
      timer.connect(document);
      const frame = () => {
        timer.update();
        const dt = Math.min(timer.getDelta(), 0.05);
        if (!dragging) state.target += dt * 0.32; // the drift
        const prev = state.pos;
        state.pos += (state.target - state.pos) * Math.min(1, dt * 6);
        state.vel += ((state.pos - prev) - state.vel) * 0.2;
        render();
      };
      let running = false;
      const start = () => { if (!running) { running = true; renderer.setAnimationLoop(frame); } };
      const stop = () => { if (running) { running = false; renderer.setAnimationLoop(null); } };
      let io = null;
      if (reduce) render();
      else { io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())); io.observe(el); }
      el.dataset.ready = "true";

      cleanup = () => {
        stop();
        io?.disconnect();
        ro.disconnect();
        el.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        el.removeEventListener("wheel", wheel);
        ctx.kill();
        timer.dispose();
        geo.dispose();
        frames.forEach((f) => f.mat.dispose());
        textures.forEach((t) => t?.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [captionRef]);

  return (
    <div ref={mount} className="reel__stage" aria-hidden="true">
      <div className="reel__fallback">
        {SHOTS.map((s) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.src} src={s.src} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
};

export default HeroReel;
