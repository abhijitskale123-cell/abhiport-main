"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import Background from "./components/Background";
import Scene from "./components/Scene";
import OverlayUI from "./components/OverlayUI";
import ProjectShowcase from "./components/ProjectShowcase";
import EducationShowcase from "./components/EducationShowcase";
import ExperienceShowcase from "./components/ExperienceShowcase";
import ConnectShowcase from "./components/ConnectShowcase";

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const fullScreenUIRef = useRef<HTMLDivElement>(null);

  // Handle initial page load animation
  useEffect(() => {
    gsap.to(".ui-element", {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power3.out",
      delay: 0.2
    });
  }, []);

  // Handle transition when phone is clicked
  useEffect(() => {
    if (activeSection) {
      // Fade out overlay UI
      gsap.to(overlayRef.current, {
        opacity: 0,
        y: -50,
        duration: 0.8,
        ease: "power3.inOut",
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.pointerEvents = "none";
        }
      });

      // Show Full Screen UI after a slight delay
      gsap.to(fullScreenUIRef.current, {
        opacity: 1,
        duration: 1,
        delay: 0.8, // Wait for camera zoom
        ease: "power2.out",
        onStart: () => {
          if (fullScreenUIRef.current) {
            fullScreenUIRef.current.style.pointerEvents = "auto";
            fullScreenUIRef.current.style.display = "flex";
          }
        }
      });
    } else {
      // Reset state if back button is pressed
      gsap.to(overlayRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        onStart: () => {
          if (overlayRef.current) overlayRef.current.style.pointerEvents = "none"; // Child elements handle pointer events
        }
      });

      gsap.to(fullScreenUIRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
        onComplete: () => {
          if (fullScreenUIRef.current) {
            fullScreenUIRef.current.style.pointerEvents = "none";
            fullScreenUIRef.current.style.display = "none";
          }
        }
      });
    }
  }, [activeSection]);

  return (
    // Applied subtle contrast & saturation boost for cinematic realism
    <main className="relative w-screen h-screen overflow-hidden bg-black contrast-[1.05] saturate-[1.1]">
      {/* 1. Background Layer */}
      <Background />

      {/* 2. 3D Scene Layer */}
      {/* We pass clicked state down so Scene can handle CameraRig zoom */}
      <Scene clicked={!!activeSection} onPhoneClick={() => setActiveSection('projects')} />

      {/* 3. Overlay UI Layer (visible before click) */}
      <div ref={overlayRef} className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <OverlayUI onNavClick={setActiveSection} />
      </div>

      {/* 4. Full-Screen UI Layer (visible after click zoom) */}
      <div
        ref={fullScreenUIRef}
        className="absolute inset-0 w-full h-full opacity-0 hidden flex-col items-center justify-center z-50 pointer-events-none"
      >
        {/* Immersive Detail Views */}
        {activeSection === 'projects' && <ProjectShowcase />}
        {activeSection === 'education' && <EducationShowcase />}
        {activeSection === 'experience' && <ExperienceShowcase />}
        {activeSection === 'connect' && <ConnectShowcase />}


        {/* Floating Return Button to Exit VR View */}
        <button
          onClick={() => setActiveSection(null)}
          className="absolute top-8 right-8 z-[60] px-6 py-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all duration-300 font-mono tracking-widest text-xs text-white/70 hover:text-white hover:scale-105 pointer-events-auto"
        >
          RETURN
        </button>
      </div>
    </main>
  );
}
