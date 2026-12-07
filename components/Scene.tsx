"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Core({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pts = useMemo(() => {
    const a = new Float32Array(count * 3), rand = rng(7);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + rand() * 3.2, t = rand() * Math.PI * 2, p = Math.acos(2 * rand() - 1);
      a.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p)], i * 3);
    }
    return a;
  }, [count]);
  useFrame((s, dt) => {
    const g = group.current, r = ring.current;
    if (!g || !r) return;
    const y = typeof window === "undefined" ? 0 : window.scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    g.rotation.y += dt * 0.12;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, s.pointer.y * 0.3 + y * 1.4, 3, dt);
    const wide = s.size.width >= 1024;
    const baseX = wide ? s.viewport.width * 0.24 : 0;
    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + s.pointer.x * 0.4, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, wide ? 0 : s.viewport.height * 0.2, 3, dt);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, wide ? 1 : 0.7, 3, dt));
    g.position.z = THREE.MathUtils.damp(g.position.z, -y * 3, 3, dt);
    r.rotation.z += dt * 0.4;
  });
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color="#7cf5d2" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshBasicMaterial color="#ff7a59" />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.1, 0.012, 8, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pts, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.025} color="#cfd6ff" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}

export default function Scene() {
  const small = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      aria-hidden
      dpr={[1, small ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: !small, powerPreference: "low-power" }}
      frameloop={typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches ? "demand" : "always"}
    >
      <Core count={small ? 700 : 2200} />
    </Canvas>
  );
}
