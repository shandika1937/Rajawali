"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

/**
 * Scene 3D hero (React Three Fiber):
 * komet geometris mengambang, cincin, dan bintang.
 * Dimuat lazy — hanya dirender setelah halaman siap.
 */

function FloatingShards() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.06;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.12;
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.7} floatIntensity={1.4}>
        <mesh position={[-2.6, 1.1, -1]}>
          <icosahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#0b1c33"
            emissive="#00c8ff"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.15}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.3} rotationIntensity={0.9} floatIntensity={1.2}>
        <mesh position={[2.7, 0.4, -0.5]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#1a1508"
            emissive="#f5c542"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.1} rotationIntensity={0.6} floatIntensity={1.6}>
        <mesh position={[0.4, 2.2, -2]}>
          <torusGeometry args={[0.55, 0.16, 20, 40]} />
          <meshStandardMaterial
            color="#101a33"
            emissive="#5b6cff"
            emissiveIntensity={0.65}
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.1}>
        <mesh position={[1.9, -1.5, -1.6]}>
          <dodecahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial
            color="#0e2a4a"
            emissive="#00c8ff"
            emissiveIntensity={0.5}
            metalness={0.7}
            roughness={0.2}
            wireframe
          />
        </mesh>
      </Float>

      {/* Blob aurora utama */}
      <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.9}>
        <mesh position={[0, -1.4, -2.5]} scale={2.4}>
          <sphereGeometry args={[1, 48, 48]} />
          <MeshDistortMaterial
            color="#0a1630"
            emissive="#0b2a52"
            emissiveIntensity={0.35}
            roughness={0.2}
            metalness={0.1}
            distort={0.38}
            speed={1.4}
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduce ? "demand" : "always"}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#bfe9ff" />
        <pointLight position={[-5, -2, -4]} intensity={22} color="#00c8ff" />
        <pointLight position={[5, 3, -2]} intensity={16} color="#f5c542" />

        <Suspense fallback={null}>
          <Stars radius={70} depth={50} count={reduce ? 400 : 1500} factor={4} saturation={0} fade speed={0.6} />
          <Sparkles count={reduce ? 30 : 90} scale={[12, 8, 8]} size={2.2} speed={0.35} color="#8fd8ff" />
          <FloatingShards />
        </Suspense>
      </Canvas>
    </div>
  );
}
