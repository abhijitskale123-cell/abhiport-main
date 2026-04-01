"use client";

import React, { useState, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Preload, PerspectiveCamera, Sparkles } from "@react-three/drei";
import * as THREE from "three";

import MobileModel from "./MobileModel";

interface SceneProps {
  clicked: boolean;
  onPhoneClick: () => void;
}

function CameraRig({ clicked }: { clicked: boolean }) {
  const vec = new THREE.Vector3();
  useFrame((state) => {
    // Parallax values based on mouse position
    const parallaxX = state.pointer.x * 0.5;
    const parallaxY = state.pointer.y * 0.5;

    // If clicked, move camera extremely close to the screen (zoom in)
    const targetZ = clicked ? 2.5 : 8;
    const targetX = clicked ? 0 : parallaxX;
    const targetY = clicked ? 0 : parallaxY;
    
    state.camera.position.lerp(vec.set(targetX, targetY, targetZ), 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ clicked, onPhoneClick }: SceneProps) {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
  }, [hovered]);

  return (
    <div className="fixed inset-0 z-0 h-full w-full">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 2]}
          intensity={1.5}
          castShadow
          shadow-mapSize={1024}
        />
        {/* Cyan / Blue glow */}
        <pointLight position={[-3, -3, -3]} color="#00f0ff" intensity={1.5} />
        {/* Purple glow */}
        <pointLight position={[3, 4, -2]} color="#8a2be2" intensity={2} />
        {/* Pink rim light */}
        <pointLight position={[0, -5, 2]} color="#ff007f" intensity={1.5} />

        {/* Floating Effect wrapper for the Mobile Model */}
        <Float
          speed={clicked ? 0 : 2.5}
          rotationIntensity={clicked ? 0 : 0.5}
          floatIntensity={clicked ? 0 : 2}
        >
          {/* Centered mobile model */}
          <group 
            position={[0, 0, 0]}
            rotation={[0, 0, 0]}
            // Add a slight tilt for initial presentation
            rotation-y={clicked ? 0 : -0.25}
            rotation-x={clicked ? 0 : 0.05}
          >
            <MobileModel
              clicked={clicked}
              onPointerOver={() => setHovered(true)}
              onPointerOut={() => setHovered(false)}
              onClick={(e) => {
                e.stopPropagation();
                onPhoneClick();
              }}
            />
          </group>
        </Float>

        {/* Ambient Floating Particles representing digital/VR dust (Desaturated for realism) */}
        <Sparkles count={60} scale={12} size={1.5} speed={0.2} opacity={0.08} color="#48cae4" />
        <Sparkles count={40} scale={10} size={2} speed={0.1} opacity={0.05} color="#9d4edd" />

        {/* Minimal Environment Reflections */}
        <Environment preset="city" environmentIntensity={0.2} />

        <CameraRig clicked={clicked} />
        <Preload all />
      </Canvas>
    </div>
  );
}
