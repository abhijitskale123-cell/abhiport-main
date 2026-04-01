"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float, Image as DreiImage } from "@react-three/drei";
import * as THREE from "three";

interface MobileModelProps {
  clicked: boolean;
  onPointerOver: () => void;
  onPointerOut: () => void;
  onClick: (e: any) => void;
}

export default function MobileModel({
  clicked,
  onPointerOver,
  onPointerOut,
  onClick,
}: MobileModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);

  // Organic floating and screen flicker animation (using irrational multipliers for non-perfect loops)
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const t = state.clock.getElapsedTime();
    if (!clicked) {
      // Float up and down with uneven sine waves
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        Math.sin(t * 1.13) * 0.08 + Math.cos(t * 0.74) * 0.03,
        0.05
      );
      // Gentle, imperfect rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.sin(t * 0.63) * 0.08,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        Math.cos(t * 0.41) * 0.04,
        0.05
      );
    } else {
      // When clicked, reset rotation for zoom-in
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, 0.05);
    }

    // Subtle screen flicker (almost unnoticeable)
    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshPhysicalMaterial;
      const flicker = Math.sin(t * 20) * 0.02 + Math.cos(t * 43) * 0.02;
      material.emissiveIntensity = 1.2 + flicker;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      onClick={onClick}
      dispose={null}
    >
      {/* Phone Body / Frame - Slight Material Imperfections */}
      <RoundedBox
        args={[2, 4.2, 0.2]} // Width, Height, Depth
        radius={0.2}
        smoothness={8}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#060607"
          metalness={0.95}
          roughness={0.18}
          clearcoat={0.8}
          clearcoatRoughness={0.15}
          envMapIntensity={1.8}
        />
      </RoundedBox>

      {/* Thin Edge Rim Light */}
      <RoundedBox
        args={[1.98, 4.18, 0.205]}
        radius={0.19}
        smoothness={6}
      >
        <meshBasicMaterial color="#8a2be2" wireframe={false} opacity={0.15} transparent blending={THREE.AdditiveBlending} />
      </RoundedBox>

      {/* Screen Glowing Edge / Outline Highlight */}
      <RoundedBox
        args={[1.95, 4.15, 0.21]}
        radius={0.18}
        smoothness={4}
      >
        <meshBasicMaterial color="#4a00e0" wireframe={false} opacity={0.3} transparent blending={THREE.AdditiveBlending} />
      </RoundedBox>

      {/* Screen Inner Display Area */}
      <mesh ref={screenRef} position={[0, 0, 0.11]} castShadow>
        <planeGeometry args={[1.86, 4.06]} />
        <meshPhysicalMaterial
          color="#02040a"
          emissive="#0a041a"
          emissiveIntensity={1.2}
          roughness={0.2}
          metalness={0.6}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Inner Screen Elements Group (VR Headset + Text) */}
      <group position={[0, 0, 0.12]}>
        {/* Animated Inner Glow Pulse */}
        <mesh position={[0, 0, 0.001]}>
          <planeGeometry args={[1.5, 3]} />
          <meshBasicMaterial color="#00f0ff" opacity={0.03} transparent blending={THREE.AdditiveBlending} />
        </mesh>

        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          {/* Custom 3D Meta Quest 3s Model (Spider Eyes) */}
          <group position={[0, 0.38, 0.05]} scale={0.8}>
            {/* Front White Visor (Smooth plastic) */}
            <RoundedBox args={[0.7, 0.35, 0.2]} radius={0.1} smoothness={8} position={[0, 0, 0.1]}>
              <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.25} clearcoat={0.3} clearcoatRoughness={0.2} />
            </RoundedBox>

            {/* Left Spider Eyes (3 cameras) */}
            <group position={[-0.15, -0.03, 0.201]}>
              <mesh position={[-0.04, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
              <mesh position={[0.04, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
              <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
            </group>

            {/* Right Spider Eyes (3 cameras) */}
            <group position={[0.15, -0.03, 0.201]}>
              <mesh position={[-0.04, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
              <mesh position={[0.04, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
              <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.025, 0.025, 0.01, 16]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
            </group>

            {/* Inner Black Facial Interface Frame */}
            <RoundedBox args={[0.66, 0.32, 0.1]} radius={0.08} smoothness={4} position={[0, 0, -0.02]}>
              <meshBasicMaterial color="#111111" />
            </RoundedBox>

            {/* Black Foam Padding (Face Cushion) */}
            <RoundedBox args={[0.74, 0.38, 0.15]} radius={0.12} smoothness={4} position={[0, 0, -0.06]}>
              <meshBasicMaterial color="#050505" />
            </RoundedBox>

            {/* Side Straps (White arms) */}
            <mesh position={[-0.38, 0, -0.02]} rotation={[0, -0.2, 0]}>
              <boxGeometry args={[0.02, 0.08, 0.3]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0.8} />
            </mesh>
            <mesh position={[0.38, 0, -0.02]} rotation={[0, 0.2, 0]}>
              <boxGeometry args={[0.02, 0.08, 0.3]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0.8} />
            </mesh>

            {/* Top Strap Mount */}
            <mesh position={[0, 0.2, 0.05]} rotation={[0, 0, 0]}>
              <boxGeometry args={[0.08, 0.04, 0.1]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0.8} />
            </mesh>

            {/* Screen Depth Glow behind the headset */}
            <pointLight position={[0, 0, -0.2]} color="#00f0ff" intensity={0.6} distance={1.5} />
            {/* Subtle neon backlight mesh */}
            <mesh position={[0, 0, -0.15]}>
              <planeGeometry args={[1, 0.8]} />
              <meshBasicMaterial color="#00f0ff" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
            </mesh>
          </group>

          {/* Floating Text - Slightly shifted off-center for human imperfection */}
          <Text
            position={[0.015, -0.38, 0.05]}
            fontSize={0.12}
            letterSpacing={0.18}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
          >
            ENTER EXPERIENCE
            <meshBasicMaterial color="#f0f0f0" transparent opacity={0.85} />
          </Text>
          {/* Text Glow Reduced */}
          <Text
            position={[0.015, -0.38, 0.04]}
            fontSize={0.12}
            letterSpacing={0.18}
            color="#00efff"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
          >
            ENTER EXPERIENCE
            <meshBasicMaterial color="#00efff" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
          </Text>
        </Float>
      </group>

      {/* Screen Noise/Grain Emulation */}
      <mesh position={[0, 0, 0.125]}>
        <planeGeometry args={[1.86, 4.06]} />
        <meshBasicMaterial color="#ffffff" opacity={0.01} transparent blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Inner Screen Shadow (Vignette emulation) */}
      <mesh position={[0, 0, 0.13]}>
        <planeGeometry args={[1.86, 4.06]} />
        <meshBasicMaterial color="#000000" opacity={0.5} transparent alphaTest={0.01} />
      </mesh>

      {/* Screen Reflection Streak */}
      <mesh position={[0.2, 0, 0.131]} rotation={[0, 0, Math.PI / 6]}>
        <planeGeometry args={[0.5, 6]} />
        {/* Softened diagonal reflection */}
        <meshBasicMaterial color="#ffffff" opacity={0.015} transparent blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Camera bump or details */}
      <mesh position={[0, 1.8, 0.12]}>
        <capsuleGeometry args={[0.04, 0.25, 4, 8]} />
        <meshPhysicalMaterial color="#000" metalness={1} roughness={0} />
      </mesh>
    </group>
  );
}
