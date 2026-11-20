"use client";

import { useEffect, useRef } from "react";
import type * as THREE_NS from "three";
import { onEngage } from "@/lib/engage";
import { useMotion } from "@/lib/motion";

/**
 * Ambient three.js backdrop: a drifting particle field around a slow wireframe icosahedron.
 * three is imported lazily so it never blocks the first paint.
 */
export default function Backdrop3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motion = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    // Builds the scene; invoked from `schedule` below.
    const boot = () => import("three").then((THREE: typeof THREE_NS) => {
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      const isSmall = window.innerWidth < 768;
      const count = isSmall ? 450 : 1100;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 4 + Math.random() * 9;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.035,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      const icoGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.6, 1));
      const icoMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.14 });
      const ico = new THREE.LineSegments(icoGeo, icoMat);
      ico.position.set(isSmall ? 0 : 3.2, 0.4, -1);
      scene.add(ico);

      const ringGeo = new THREE.TorusGeometry(4.2, 0.004, 8, 160);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.4;
      ring.position.copy(ico.position);
      scene.add(ring);

      const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();

      const pointer = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.x = e.clientX / window.innerWidth - 0.5;
        pointer.y = e.clientY / window.innerHeight - 0.5;
      };

      let frame = 0;
      let last = performance.now();
      const render = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const scroll = window.scrollY / Math.max(window.innerHeight, 1);
        particles.rotation.y += dt * 0.02;
        ico.rotation.x += dt * 0.06;
        ico.rotation.y += dt * 0.09;
        ring.rotation.z += dt * 0.05;
        camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.8 - scroll * 0.6 - camera.position.y) * 0.04;
        camera.lookAt(0, -scroll * 0.6, 0);
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };

      const start = () => {
        if (frame || !motion) return;
        last = performance.now();
        frame = requestAnimationFrame(render);
      };
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };
      const onVisibility = () => (document.hidden ? stop() : start());

      window.addEventListener("resize", resize);
      document.addEventListener("visibilitychange", onVisibility);
      if (motion) {
        window.addEventListener("pointermove", onPointer, { passive: true });
        start();
      } else {
        renderer.render(scene, camera);
      }
      canvas.style.opacity = "0.8";

      cleanup = () => {
        stop();
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        particleGeo.dispose();
        particleMat.dispose();
        icoGeo.dispose();
        icoMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        renderer.dispose();
      };
    });

    // Decorative only: wait for the first sign of engagement, then boot when the main thread is idle.
    // This keeps the ~180 KB three.js chunk entirely off the critical path (LCP, TBT, hydration).
    let idle = 0;
    const unsubscribe = onEngage(() => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(boot, { timeout: 1500 })
        : window.setTimeout(boot, 200);
    });

    return () => {
      disposed = true;
      unsubscribe();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup();
    };
  }, [motion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-1000"
    />
  );
}
