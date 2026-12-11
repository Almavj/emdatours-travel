"use client";

import dynamic from "next/dynamic";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function TerrainMesh() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => { if (ref.current) { ref.current.rotation.z = Math.sin(clock.elapsedTime * .12) * .04; ref.current.position.y = Math.sin(clock.elapsedTime * .25) * .05; } });
  return <mesh ref={ref} rotation={[-Math.PI / 2.2, 0, -.18]} position={[0, -.95, 0]}>
    <planeGeometry args={[8, 8, 30, 30]} />
    <meshBasicMaterial wireframe transparent opacity={.34} color="#D4A338" />
  </mesh>;
}

function Scene() {
  return <>
    <ambientLight intensity={.7} color="#D4A338" /><pointLight position={[2, 3, 2]} intensity={18} color="#D4A338" distance={10} />
    <TerrainMesh /><Float speed={1.2} rotationIntensity={.12} floatIntensity={.5}><mesh position={[0, -.2, -.6]} rotation={[0, 0, -.28]}><icosahedronGeometry args={[1.65, 2]} /><meshStandardMaterial color="#2c3a2a" emissive="#6b4f1d" emissiveIntensity={.22} roughness={.9} wireframe /></mesh></Float>
    <Sparkles count={80} scale={[7, 4, 5]} size={1.3} speed={.25} color="#D4A338" opacity={.55} /><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.25} maxPolarAngle={Math.PI / 1.9} minPolarAngle={Math.PI / 2.9} />
  </>;
}

const CanvasScene = dynamic(() => Promise.resolve(function HeroCanvas() { return <Canvas camera={{ position: [0, 1.2, 5], fov: 42 }} dpr={[1, 1.5]}><Scene /></Canvas>; }), { ssr: false });

export function TerrainHero() { return <div className="absolute inset-0 opacity-80"><CanvasScene /></div>; }
