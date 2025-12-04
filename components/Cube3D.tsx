"use client";

import { Environment, Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh } from "three";

function Cube() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.5}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial
          color="#050505"
          roughness={0.1}
          metalness={0.8}
          emissive="#00ff41"
          emissiveIntensity={0.1}
          wireframe={true}
        />
      </mesh>
      {/* Inner solid cube to block background */}
      <mesh scale={1.48}>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </Float>
  );
}

export default function Cube3D() {
  return (
    <div className="fixed inset-0 z-0 w-full h-full pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />
        <Cube />
        <Environment preset="city" />
      </Canvas>
      {/* Overlay to ensure text remains readable */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
    </div>
  );
}
