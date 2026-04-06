"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Simple un-bloated classnames utility
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

const PROJECTS = [
  {
    id: "01",
    name: "Virtual Reality Theatre",
    description: "An immersive VR theater with runtime movie switching, spatial audio, dynamic lighting, and Multiplayer systems.",
    tags: ["Unreal Engine 5", "VR", "Blueprint", "UMG", "Multiplayer", "Meta Quest"],
    youtubeUrl: "https://youtu.be/mLY3llUm7Oc", // PASTE YOUR YOUTUBE LINK HERE
  },
  {
    id: "02",
    name: "Weather Digital Twin",
    description: "A real-time environmental simulation system driven by external data, enabling dynamic weather control and energy computation within Unreal Engine.",
    tags: ["Unreal Engine", "Blueprints", "C++", "API/IOT"],
    youtubeUrl: "https://youtu.be/NK4eW9HPvXk", // PASTE YOUR YOUTUBE LINK HERE
  },
  {
    id: "03",
    name: "Stevie Balls — Immersive Cinematic VR Experience",
    description: "A real-time system that transitions from a traditional theater setup to an open, immersive environment with synchronized visuals and spatial effects.",
    tags: ["UE5", "Blueprints", "UMG", "VR", "Optimization", "Event Driven"],
    youtubeUrl: "https://youtu.be/WRKFYNO4qew", // PASTE YOUR YOUTUBE LINK HERE
  },
  {
    id: "04",
    name: "BIM Interactive Architectural System",
    description: "A Datasmith-based real-time architectural system with UI-driven controls for environment, materials, and multi-view navigation including cinematic and walkthrough modes.",
    tags: ["UE5", "Datasmith", "BLueprints", "UMG"],
    youtubeUrl: "https://youtu.be/gBi3I_F6A9Q", // PASTE YOUR YOUTUBE LINK HERE
  }
];

// Helper to convert standard youtube links to embed links safely
function getYouTubeEmbedUrl(url: string) {
  if (!url) return "";
  if (url.includes("embed/")) return url;
  if (url.includes("watch?v=")) {
    return url.replace("watch?v=", "embed/").split("&")[0];
  }
  if (url.includes("youtu.be/")) {
    return url.replace("youtu.be/", "www.youtube.com/embed/").split("?")[0];
  }
  return url;
}

const TECH_STACK = [
  {
    category: "ENGINE",
    items: ["Unreal Engine 5"]
  },
  {
    category: "DEVELOPMENT",
    items: ["Blueprint System", "C++", "Multiplayer", "Digital Twins"]
  },
  {
    category: "SYSTEM DESIGN",
    items: ["Interaction System", "Real-Time Simulation"]
  },
  {
    category: "VR / XR",
    items: ["Meta Quest", "OpenXR"]
  }
];

export default function ProjectShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const techSectionRef = useRef<HTMLDivElement>(null);
  const techItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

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

    // Tech Stack Scroll Animation using IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.fromTo(
            ".tech-header",
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 1, ease: "power3.out" }
          );
          gsap.fromTo(
            techItemsRef.current,
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              stagger: 0.2,
              ease: "power3.out",
              delay: 0.2
            }
          );
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    if (techSectionRef.current) observer.observe(techSectionRef.current);

    return () => {
      ctx.revert();
      observer.disconnect();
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
            Projects
          </span>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.9]" style={{ textShadow: "0 0 40px rgba(255,255,255,0.15)" }}>
            Selected<br />Experiences
          </h1>
        </div>

        {/* Project Cards Core Element */}
        <div className="flex flex-col gap-6 md:gap-8 pb-32">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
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
              onClick={() => {
                setActiveCard(index);
                setSelectedProject(project);
              }}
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
                    <span className="text-sm font-mono text-cyan-400/60 font-medium tracking-widest">{project.id}</span>
                    <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors drop-shadow-md">
                      {project.name}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-white/40 leading-relaxed font-light max-w-2xl group-hover:text-white/70 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] md:text-[11px] font-mono uppercase tracking-widest px-3 py-1.5 bg-white/[0.02] border border-white/[0.04] rounded-full text-white/40 group-hover:border-white/[0.15] group-hover:text-white/70 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Side Arrow */}
                <div className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-white/5 text-white/20 group-hover:text-cyan-400 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/5 transition-all duration-300 shrink-0 mt-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- TOOLS & TECH STACK SECTION --- */}
        <div ref={techSectionRef} className="relative w-full pt-16 mt-8 pb-48 border-t border-white/[0.04]">
          {/* Subtle Vertical Connecting Line (System Interface Details) */}
          <div className="absolute left-6 md:left-12 top-16 bottom-16 w-[1px] bg-gradient-to-b from-cyan-500/30 via-purple-500/10 to-transparent hidden md:block" />

          {/* Header */}
          <div className="tech-header opacity-0 mb-16 md:pl-24 flex flex-col gap-3">
            <span className="text-xs md:text-sm font-mono tracking-[0.4em] text-cyan-400/60 uppercase flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              Tech Stack
            </span>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight uppercase" style={{ textShadow: "0 0 30px rgba(255,255,255,0.05)" }}>
              Tools & <span className="text-white/60">Technologies</span>
            </h2>
          </div>

          {/* Content Structure */}
          <div className="flex flex-col gap-12 md:pl-24">
            {TECH_STACK.map((tech, index) => (
              <div
                key={tech.category}
                ref={(el) => { techItemsRef.current[index] = el; }}
                className="group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-16 opacity-0"
              >
                {/* Node Connection Indicator */}
                <div className="hidden md:flex absolute -left-[49px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-cyan-500/50 bg-[#02040a] group-hover:bg-cyan-400/80 group-hover:scale-[1.5] group-hover:shadow-[0_0_15px_rgba(34,211,238,0.8)] transition-all duration-500 z-10" />

                {/* Connecting Horizontal Line to Node (Hover Reveal) */}
                <div className="hidden md:block absolute -left-12 top-1/2 -translate-y-1/2 w-12 h-[1px] bg-gradient-to-r from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/50 group-hover:to-transparent transition-all duration-500" />

                {/* Category Title */}
                <div className="w-40 shrink-0">
                  <h3 className="text-[11px] md:text-xs font-mono text-white/30 tracking-[0.3em] group-hover:text-cyan-400/70 transition-colors duration-500">
                    {"// " + tech.category}
                  </h3>
                </div>

                {/* Tech Items */}
                <div className="flex flex-wrap gap-4">
                  {tech.items.map(item => (
                    <div
                      key={item}
                      className="px-5 py-2.5 rounded-md bg-white/[0.015] border border-white/[0.03] text-white/60 text-sm tracking-wide group-hover:border-white/[0.1] hover:!bg-white/[0.05] hover:!border-cyan-500/40 hover:!text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-sm cursor-default"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* YouTube Video Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 pointer-events-auto">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#02040a]/90 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(34,211,238,0.15)] bg-black z-10">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-12 h-12 rounded-full bg-black/50 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-all backdrop-blur-md cursor-pointer pointer-events-auto"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {/* Iframe */}
            {selectedProject.youtubeUrl ? (
              <iframe
                className="w-full h-full"
                src={getYouTubeEmbedUrl(selectedProject.youtubeUrl)}
                title={selectedProject.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-white/50 space-y-4 bg-white/[0.02]">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                <p className="font-mono text-sm md:text-base tracking-[0.2em] uppercase">Video Link Pending</p>
                <p className="font-mono text-xs text-white/30 tracking-widest mt-2">// Paste your youtubeUrl in the code</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
