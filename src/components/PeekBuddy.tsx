"use client";

import { useEffect, useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

// A small 3D honey bear cub that peeks over the top middle of the screen.
// Its lower half hides behind the screen; it rises as you scroll, follows the pointer and blinks.

const W = "clamp(180px, 18vw, 270px)";

export function PeekBuddy({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const y = useTransform(progress, [0.4, 0.62], ["70%", "0%"]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(26, 4 / 3, 0.1, 50);
      camera.position.set(0, 0.35, 7.2);
      camera.lookAt(0, -0.05, 0);

      // soft studio light, warm key, cool rim
      scene.add(new THREE.HemisphereLight(0xfff4e6, 0x6b4a3c, 1.25));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(-2.5, 3.5, 4);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffd9a8, 2.2);
      rim.position.set(3, 2, -3);
      scene.add(rim);

      const geo = new THREE.SphereGeometry(1, 64, 48);
      const mat = (color: number, opts: Record<string, number | boolean> = {}) =>
        new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.35, sheen: 0.6, sheenColor: new THREE.Color(0xfff1d6), ...opts });
      const ball = (m: import("three").Material, s: [number, number, number], p: [number, number, number]) => {
        const mesh = new THREE.Mesh(geo, m);
        mesh.scale.set(...s);
        mesh.position.set(...p);
        return mesh;
      };

      const fur = mat(0xfff1e2);
      const cream = mat(0xf0b46a, { roughness: 0.5 });
      const pink = mat(0xf2a088, { roughness: 0.6, clearcoat: 0.2 });
      const ink = new THREE.MeshPhysicalMaterial({ color: 0x1e140e, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 });
      const shine = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const blush = new THREE.MeshBasicMaterial({ color: 0xff8f7a, transparent: true, opacity: 0.45 });

      const head = new THREE.Group();
      head.add(ball(fur, [1.18, 1.02, 1], [0, 0, 0]));
      head.add(ball(cream, [0.62, 0.46, 0.42], [0, -0.3, 0.72]));
      for (const sx of [-1, 1]) {
        head.add(ball(cream, [0.36, 0.36, 0.3], [sx * 0.86, 0.8, -0.05]));
        head.add(ball(pink, [0.2, 0.2, 0.12], [sx * 0.86, 0.8, 0.17]));
        head.add(ball(blush, [0.2, 0.11, 0.05], [sx * 0.7, -0.22, 0.82]));
      }
      const eyes = new THREE.Group();
      for (const sx of [-1, 1]) {
        const eye = new THREE.Group();
        eye.position.set(sx * 0.4, 0.06, 0.86);
        eye.add(ball(ink, [0.25, 0.29, 0.15], [0, 0, 0]));
        eye.add(ball(shine, [0.09, 0.09, 0.04], [0.07, 0.1, 0.13]));
        eye.add(ball(shine, [0.035, 0.035, 0.02], [-0.06, -0.08, 0.12]));
        eyes.add(eye);
      }
      head.add(eyes);
      head.add(ball(ink, [0.15, 0.1, 0.08], [0, -0.17, 1.12]));
      head.position.y = 0.05;
      scene.add(head);

      const size = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(el);

      if (still) {
        renderer.render(scene, camera);
        stop = () => {
          ro.disconnect();
          geo.dispose();
          renderer.dispose();
        };
        return;
      }

      // look at the pointer
      const target = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        target.x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
        target.y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let on = true;
      const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
      io.observe(el);

      let raf = 0;
      let nextBlink = 1.8;
      const t0 = performance.now();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!on) return;
        const t = (performance.now() - t0) / 1000;
        head.rotation.y += (target.x * 0.55 - head.rotation.y) * 0.08;
        head.rotation.x += (target.y * 0.35 - head.rotation.x) * 0.08;
        head.rotation.z = Math.sin(t * 1.3) * 0.04;
        head.position.y = 0.05 + Math.sin(t * 2) * 0.03;
        // blink
        const b = t - nextBlink;
        eyes.scale.y = b > 0 && b < 0.16 ? 0.12 : 1;
        if (b >= 0.16) nextBlink = t + 2.5 + Math.random() * 3;
        renderer.render(scene, camera);
      };
      tick();

      stop = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onMove);
        io.disconnect();
        ro.disconnect();
        geo.dispose();
        [fur, cream, pink, ink, shine, blush].forEach((m) => m.dispose());
        renderer.dispose();
      };
    })();

    return () => {
      cancelled = true;
      stop();
    };
  }, [still]);

  return (
    <div
      className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 overflow-hidden"
      style={{ width: W, aspectRatio: "4 / 2.45" }}
      aria-hidden
    >
      <motion.div className="absolute inset-x-0 top-0" style={{ aspectRatio: "4 / 3", y: still ? 0 : y }}>
        <canvas ref={canvas} className="size-full" />
      </motion.div>
    </div>
  );
}
