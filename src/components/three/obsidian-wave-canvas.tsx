"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElev;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.9 + uTime * 0.35 + uMouse.x * 0.7) * 0.25;
    float w2 = cos(pos.y * 1.3 - uTime * 0.28 + uMouse.y * 0.5) * 0.20;
    pos.z += w1 + w2;
    vElev = pos.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElev;

  void main() {
    float band1 = exp(-pow((vUv.y - (0.48 + 0.14 * sin(vUv.x * 3.1 + uTime * 0.28))) * 5.2, 2.0));
    float band2 = exp(-pow((vUv.y - (0.34 + 0.12 * cos(vUv.x * 2.4 - uTime * 0.22))) * 6.5, 2.0));
    float rightFocus = smoothstep(0.12, 0.92, vUv.x);

    vec3 obsidian = vec3(0.035, 0.047, 0.063);
    vec3 deepSapphire = vec3(0.055, 0.125, 0.29);
    vec3 electricBlue = vec3(0.145, 0.388, 0.922);

    vec3 color = obsidian;
    color = mix(color, deepSapphire, band1 * rightFocus * 0.72);
    color = mix(color, electricBlue, band2 * rightFocus * 0.32 + smoothstep(0.15, 0.45, vElev) * rightFocus * 0.12);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function ObsidianWaveCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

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

    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 20);
    camera.position.set(0, -0.2, 3.2);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.PlaneGeometry(8.2, 5.4, 80, 80);
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) }
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.28;
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0, 0);
    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetMouse.set(nx * 0.4, ny * 0.4);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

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
      uniforms.uTime.value = prefersReducedMotion ? 1.0 : clock.getElapsedTime();
      uniforms.uMouse.value.lerp(targetMouse, 0.04);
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
      window.removeEventListener("pointermove", handlePointerMove);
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
        className="h-full w-full bg-[radial-gradient(ellipse_at_75%_45%,rgba(37,99,235,0.22)_0%,rgba(9,12,16,0.98)_65%)]"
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
