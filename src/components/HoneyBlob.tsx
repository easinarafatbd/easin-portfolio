"use client";

import { useEffect, useRef } from "react";

// A slow, soft honey-coloured shape behind the order feed. Three.js is loaded
// only in the browser; without WebGL the CSS glow on the wrapper stays.
export function HoneyBlob() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      el.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6;

      const uniforms = {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform vec2 uPointer;
          varying vec3 vNormal;
          varying float vWave;
          // cheap smooth noise from layered sines
          float wave(vec3 p) {
            return sin(p.x * 1.7 + uTime * 0.55) * 0.5
                 + sin(p.y * 2.1 - uTime * 0.45) * 0.35
                 + sin((p.z + p.x) * 1.3 + uTime * 0.35) * 0.4;
          }
          void main() {
            vec3 p = position;
            float w = wave(p + vec3(uPointer * 0.6, 0.0));
            vWave = w;
            p += normal * w * 0.16;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vNormal;
          varying float vWave;
          void main() {
            vec3 honey = vec3(0.918, 0.643, 0.235);
            vec3 peach = vec3(0.965, 0.851, 0.651);
            vec3 cocoa = vec3(0.78, 0.45, 0.25);
            float light = dot(vNormal, normalize(vec3(-0.4, 0.7, 0.6))) * 0.5 + 0.5;
            vec3 col = mix(cocoa, honey, light);
            col = mix(col, peach, smoothstep(0.55, 1.0, light) * 0.85);
            col += vWave * 0.03;
            float rim = pow(1.0 - abs(vNormal.z), 2.2);
            col = mix(col, vec3(1.0, 0.93, 0.82), rim * 0.55);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });

      const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 48), material);
      scene.add(mesh);

      const resize = () => {
        const { width, height } = el.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const target = new THREE.Vector2();
      const onMove = (e: PointerEvent) => {
        target.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let raf = 0;
      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(el);

      const clock = new THREE.Clock();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;
        uniforms.uPointer.value.lerp(target, 0.04);
        mesh.rotation.y = t * 0.12 + uniforms.uPointer.value.x * 0.25;
        mesh.rotation.x = uniforms.uPointer.value.y * 0.2;
        renderer.render(scene, camera);
      };
      if (reduce) {
        uniforms.uTime.value = 2;
        renderer.render(scene, camera);
      } else {
        frame();
      }

      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        mesh.geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return <div ref={host} className="absolute inset-0 [&>canvas]:size-full" />;
}
