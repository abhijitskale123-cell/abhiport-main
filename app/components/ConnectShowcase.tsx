"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

// Inline Linkedin icon to avoid export issues on older lucide versions
const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

const CONTACT_METHODS = [
  {
    id: "01",
    label: "Email",
    value: "abhijit.s.kale123@gmail.com",
    href: "mailto:abhijit.s.kale123@gmail.com",
    icon: <Mail className="w-6 h-6" />,
    color: "from-cyan-500/20 to-cyan-500/0",
    hoverColor: "group-hover:text-cyan-400",
    glow: "via-cyan-500/20"
  },
  {
    id: "02",
    label: "Phone",
    value: "+91 9579264339",
    href: "tel:+919579264339",
    icon: <Phone className="w-6 h-6" />,
    color: "from-purple-500/20 to-purple-500/0",
    hoverColor: "group-hover:text-purple-400",
    glow: "via-purple-500/20"
  },
  {
    id: "03",
    label: "LinkedIn",
    value: "linkedin.com/in/abhijit-kale-15b4a6257",
    href: "https://linkedin.com/in/abhijit-kale-15b4a6257",
    icon: <LinkedinIcon className="w-6 h-6" />,
    color: "from-blue-500/20 to-blue-500/0",
    hoverColor: "group-hover:text-blue-400",
    glow: "via-blue-500/20"
  }
];

export default function ConnectShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance animation
      gsap.fromTo(
        ".showcase-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.1 }
      );

      // Cards entrance (staggered upward motion & fade-in)
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          stagger: { each: 0.15, from: "start" },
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
        <div className="absolute inset-0 bg-[#02040a]/90 backdrop-blur-md z-0" />
        <div className="showcase-bg-grid absolute inset-0 bg-grid opacity-[0.25] transform scale-[1.1]" />

        {/* Dynamic under-glow based on active card */}
        <div className={cn(
          "showcase-bg-glow absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-gradient-to-br from-indigo-500/10 to-transparent blur-[120px] mix-blend-screen opacity-80 transition-all duration-1000",
          activeCard !== null ? CONTACT_METHODS[activeCard].glow : "via-purple-500/5"
        )} />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl px-4 py-16 md:px-12 md:py-32 flex flex-col h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

        {/* Header section */}
        <div className="showcase-header mb-16 md:mb-24 flex flex-col gap-3">
          <span className="text-xs md:text-sm font-mono tracking-[0.4em] text-white/50 uppercase">
            Let's Talk
          </span>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.9]" style={{ textShadow: "0 0 40px rgba(255,255,255,0.15)" }}>
            Get In<br />Touch
          </h1>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pb-32">
          {CONTACT_METHODS.map((method, index) => (
            <a
              key={method.id}
              href={method.href}
              target={method.label === "LinkedIn" ? "_blank" : undefined}
              rel={method.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={cn(
                "group relative p-8 md:p-10 rounded-3xl cursor-pointer transition-all duration-500 ease-out flex flex-col justify-between min-h-[220px] overflow-hidden pointer-events-auto",
                "bg-white/[0.015] backdrop-blur-md md:backdrop-blur-[24px]", // Glassmorphism base
                "border border-white/[0.05]",
                "hover:bg-white/[0.03] hover:border-white/[0.15] hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)]",
                activeCard === index ? "ring-1 ring-white/20 bg-white/[0.04]" : ""
              )}
              style={{
                boxShadow: "inset 0 2px 10px rgba(255,255,255,0.02)"
              }}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Subtle background gradient inject on hover */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10",
                  method.color
                )}
              />

              {/* Top Row: Icon & Number */}
              <div className="flex justify-between items-start w-full relative z-10">
                <div className={cn("p-3 rounded-2xl bg-white/[0.04] border border-white/[0.05] text-white/50 transition-colors duration-500", method.hoverColor)}>
                  {method.icon}
                </div>
                <span className="text-sm font-mono text-white/20 font-medium tracking-widest">{method.id}</span>
              </div>

              {/* Bottom Row: Text content */}
              <div className="flex flex-col gap-2 relative z-10">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg md:text-2xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">
                    {method.label}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-white/0 group-hover:text-white/50 transition-all duration-300 transform -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>
                <p className="text-sm md:text-base text-white/40 font-light truncate group-hover:text-white/70 transition-colors duration-300">
                  {method.value}
                </p>
              </div>
            </a>
          ))}

          {/* Direct message mini-card / CTA block (Spans 2 cols on medium screens if 3 items, layout filler) */}
          <div
            ref={(el) => { cardsRef.current[CONTACT_METHODS.length] = el as unknown as HTMLAnchorElement; }}
            className="md:col-span-1 p-8 md:p-10 rounded-3xl flex flex-col justify-center items-center text-center bg-white/[0.01] border border-white/[0.03] border-dashed relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <p className="text-white/40 font-light leading-relaxed max-w-sm">
              I'm always open to discussing new real-time 3D projects, XR applications, or innovative partnerships.
            </p>
            <span className="mt-4 font-mono text-xs tracking-widest uppercase text-white/30">Based in India</span>
          </div>
        </div>
      </div>
    </div>
  );
}
