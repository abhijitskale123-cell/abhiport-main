"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Simple un-bloated classnames utility
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

const EXPERIENCES = [
  {
    id: "01",
    name: "Unreal Engine Developer",
    description: "Metaverse Development: Developed a large-scale Metaverse project in Unreal Engine 5.4 with multiple levels and immersive experiences (theater, shopping, consulting).\n\nVirtual Reality (VR) & Interaction Design: Implemented VR interactions, locomotion, and UI/UX using OpenXR, Oculus SDK, and Enhanced Input System for seamless user engagement.",
    tags: ["Sept 2024 - Present", "TechLotus Pvt.Ltd"],
  },
  {
    id: "02",
    name: "Unreal Engine Developer Intern",
    description: "Virtual Reality Projects: Gained hands-on experience in VR development, working on Architectural visualization and car Customization projects.\n\n3D Environment & Asset Creation: Learned 3D environment design, digital twins, and XR interactions through coursework and practical projects.",
    tags: ["March 2024 - Aug 2024", "Visonment Studios"],
  }
];

export default function ExperienceShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance animation
      gsap.fromTo(
        ".showcase-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.1 }
      );

      // Cards entrance (staggered upward motion & fade-in with micro-rotation for organic feel)
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 60, scale: 0.98, rotation: () => Math.random() * 2 - 1 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 1.2,
          stagger: { each: 0.12, from: "start" }, // Uneven stagger timing
          ease: "power3.out",
          delay: 0.3
        }
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Soft Parallax effect tied to mouse movement for depth illusion
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    // Normalize coordinates to -1 -> 1
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;

    // Background grid moves slowest (deepest)
    gsap.to(".showcase-bg-grid", {
      x: x * -15,
      y: y * -15,
      duration: 3,
      ease: "power2.out"
    });

    // Background orb/glow moves slow
    gsap.to(".showcase-bg-glow", {
      x: x * -40,
      y: y * -40,
      duration: 2.5,
      ease: "power2.out"
    });

    // Header moves subtly
    gsap.to(".showcase-header", {
      x: x * 10,
      y: y * 10,
      duration: 1.5,
      ease: "power2.out"
    });

    // Cards move faster demonstrating they are floating above
    cardsRef.current.forEach((card, index) => {
      if (card) {
        // Deepest cards move least, top cards move most
        const depth = 1 + (index * 0.15);
        gsap.to(card, {
          x: x * 20 * depth,
          y: y * 20 * depth,
          duration: 1.5,
          ease: "power2.out"
        });
      }
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-screen text-white flex justify-center perspective-[1200px]"
      onMouseMove={handleMouseMove}
    >
      {/* Immersive Dark Background with Grid and Glow */}
      <div className="absolute inset-0 pointer-events-none z-[-1] overflow-hidden">
        {/* Soft blackout layer over anything behind it */}
        <div className="absolute inset-0 bg-[#02040a]/90 backdrop-blur-md z-0" />

        {/* Subdued Premium Grid Texture */}
        <div className="showcase-bg-grid absolute inset-0 bg-grid opacity-[0.25] transform scale-[1.1]" />

        {/* Cinematic Under-lighting Glow */}
        <div className="showcase-bg-glow absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-gradient-to-br from-cyan-500/10 via-purple-500/5 to-transparent blur-[120px] mix-blend-screen opacity-80" />
      </div>

      {/* Main Content Scrollable Area */}
      <div className="relative z-10 w-full max-w-5xl px-4 py-16 md:px-12 md:py-32 flex flex-col h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

        {/* Header section */}
        <div className="showcase-header mb-16 md:mb-24 flex flex-col gap-3">
          <span className="text-xs md:text-sm font-mono tracking-[0.4em] text-white/50 uppercase">
            Experience
          </span>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.9]" style={{ textShadow: "0 0 40px rgba(255,255,255,0.15)" }}>
            Professional<br />Journey
          </h1>
        </div>

        {/* Experience Details Cards Core Element */}
        <div className="flex flex-col gap-6 md:gap-8 pb-32">
          {EXPERIENCES.map((exp, index) => (
            <div
              key={exp.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={cn(
                "group relative p-6 md:p-8 rounded-2xl cursor-pointer transition-all duration-500 ease-out",
                "bg-white/[0.015] backdrop-blur-md md:backdrop-blur-[24px]", // Glassmorphism base
                "border-t border-l border-white/[0.05] border-b-transparent border-r-transparent", // Asymmetric light-catch border
                "hover:bg-white/[0.025] hover:border-white/[0.12] hover:scale-[1.015]", // Hover state
                activeCard === index ? "ring-1 ring-cyan-500/40 bg-white/[0.04] scale-[1.015]" : "" // Active click scale
              )}
              style={{
                boxShadow: "0 20px 40px -20px rgba(0,0,0,0.8), inset 0 2px 10px rgba(255,255,255,0.02)"
              }}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => setActiveCard(index)}
            >
              {/* Dynamic Hover Glow behind active card */}
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-cyan-500/0 opacity-0 blur-[30px] transition-all duration-700 -z-10 pointer-events-none",
                  activeCard === index ? "opacity-50 via-purple-500/20" : "group-hover:opacity-40 group-hover:via-cyan-500/15"
                )}
              />

              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10 w-full">
                {/* Left Side: Number & Info Content */}
                <div className="flex flex-col gap-3 md:gap-4 flex-1">
                  <div className="flex items-center gap-4 mb-1">
                    <span className="text-sm font-mono text-cyan-400/60 font-medium tracking-widest">{exp.id}</span>
                    <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors drop-shadow-md">
                      {exp.name}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-white/40 leading-relaxed font-light max-w-2xl group-hover:text-white/70 transition-colors duration-300 whitespace-pre-line">
                    {exp.description}
                  </p>

                  {/* Metadata Tags (e.g., Year, Institution) */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] md:text-[11px] font-mono uppercase tracking-widest px-3 py-1.5 bg-white/[0.02] border border-white/[0.04] rounded-full text-white/40 group-hover:border-white/[0.15] group-hover:text-white/70 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
