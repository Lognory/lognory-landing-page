"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type ShopTaskKey = "whatsapp" | "appointment" | "register" | "stock";

interface StripeMeshCanvasProps {
  activeTask: ShopTaskKey;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave1 = sin(pos.x * 1.4 + uTime * 0.45 + uMouse.x * 0.8) * 0.22;
    float wave2 = cos(pos.y * 1.8 - uTime * 0.35 + uMouse.y * 0.6) * 0.18;
    float wave3 = sin((pos.x + pos.y) * 1.1 + uTime * 0.28) * 0.14;
    pos.z += wave1 + wave2 + wave3;
    vWave = pos.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uColorD;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float n1 = sin(vUv.x * 3.2 + uTime * 0.22 + vWave * 2.1) * 0.5 + 0.5;
    float n2 = cos(vUv.y * 2.6 - uTime * 0.18 + vUv.x * 1.8) * 0.5 + 0.5;
    float highlight = smoothstep(0.05, 0.45, vWave + 0.18);

    vec3 base = mix(uColorA, uColorB, n1);
    base = mix(base, uColorC, n2 * 0.65);
    vec3 finalColor = mix(base, uColorD, highlight * 0.42);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const TASK_PALETTES: Record<
  ShopTaskKey,
  { a: string; b: string; c: string; d: string }
> = {
  whatsapp: { a: "#EFF6FF", b: "#DBEAFE", c: "#60A5FA", d: "#2563EB" },
  appointment: { a: "#F0F9FF", b: "#E0F2FE", c: "#38BDF8", d: "#0284C7" },
  register: { a: "#EEF2FF", b: "#E0E7FF", c: "#818CF8", d: "#4F46E5" },
  stock: { a: "#EFF6FF", b: "#DBEAFE", c: "#3B82F6", d: "#1D4ED8" }
};

export function StripeMeshCanvas({ activeTask }: StripeMeshCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetColorsRef = useRef<{
    a: THREE.Color;
    b: THREE.Color;
    c: THREE.Color;
    d: THREE.Color;
  }>({
    a: new THREE.Color(TASK_PALETTES[activeTask].a),
    b: new THREE.Color(TASK_PALETTES[activeTask].b),
    c: new THREE.Color(TASK_PALETTES[activeTask].c),
    d: new THREE.Color(TASK_PALETTES[activeTask].d)
  });

  const [webglFailed] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      return !(
        c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl")
      );
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const p = TASK_PALETTES[activeTask];
    targetColorsRef.current.a.set(p.a);
    targetColorsRef.current.b.set(p.b);
    targetColorsRef.current.c.set(p.c);
    targetColorsRef.current.d.set(p.d);
  }, [activeTask]);

  useEffect(() => {
    if (webglFailed) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance"
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 20);
    camera.position.set(0, -0.3, 3.2);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.PlaneGeometry(6.8, 5.2, 84, 84);
    const initial = TASK_PALETTES.whatsapp;

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(initial.a) },
      uColorB: { value: new THREE.Color(initial.b) },
      uColorC: { value: new THREE.Color(initial.c) },
      uColorD: { value: new THREE.Color(initial.d) }
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.36;
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0, 0);
    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetMouse.set(nx * 0.45, ny * 0.45);
    };

    container.addEventListener("pointermove", handlePointerMove);

    let resizeRaf = 0;
    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height);
      });
    });
    resizeObserver.observe(container);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      uniforms.uTime.value = prefersReducedMotion ? 1.2 : clock.getElapsedTime();
      uniforms.uMouse.value.lerp(targetMouse, 0.05);

      const t = targetColorsRef.current;
      uniforms.uColorA.value.lerp(t.a, 0.06);
      uniforms.uColorB.value.lerp(t.b, 0.06);
      uniforms.uColorC.value.lerp(t.c, 0.06);
      uniforms.uColorD.value.lerp(t.d, 0.06);

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(resizeRaf);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglFailed]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,#DBEAFE_0%,#EFF6FF_45%,#BFDBFE_100%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full select-none"
    />
  );
}
