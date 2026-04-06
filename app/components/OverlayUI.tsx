"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface OverlayUIProps {
  onNavClick: (section: string) => void;
}

export default function OverlayUI({ onNavClick }: OverlayUIProps) {
  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 sm:p-6 md:p-12 text-white">
      {/* Top Navigation */}
      <header className="flex justify-between items-start w-full ui-element opacity-0 mb-4 md:mb-12">
        <div className="font-mono text-sm tracking-[0.3em] text-white/50">

        </div>
        <nav className="flex justify-between w-full max-w-[400px] md:w-[440px] text-[9px] sm:text-[11px] md:text-xs font-semibold tracking-[0.1em] md:tracking-[0.2em] pointer-events-auto text-white/60 border-b border-white/[0.15] pb-4">
          <button onClick={() => onNavClick('projects')} className="hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] relative after:content-[''] after:absolute after:-bottom-4 after:left-0 after:w-0 after:h-[2px] after:bg-white/80 after:transition-all hover:after:w-full">PROJECT</button>
          <button onClick={() => onNavClick('education')} className="hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] relative after:content-[''] after:absolute after:-bottom-4 after:left-0 after:w-0 after:h-[2px] after:bg-white/80 after:transition-all hover:after:w-full">EDUCATION</button>
          <button onClick={() => onNavClick('experience')} className="hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] relative after:content-[''] after:absolute after:-bottom-4 after:left-0 after:w-0 after:h-[2px] after:bg-white/80 after:transition-all hover:after:w-full">EXPERIENCE</button>
          <button onClick={() => onNavClick('connect')} className="hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] relative after:content-[''] after:absolute after:-bottom-4 after:left-0 after:w-0 after:h-[2px] after:bg-white/80 after:transition-all hover:after:w-full">CONNECT</button>
        </nav>
      </header>

      {/* Main Content Area */}
      {/* Shifted main content slightly up to center better aesthetically */}
      <main className="flex-1 flex flex-col md:flex-row items-start md:items-center justify-center md:justify-between w-full h-[80%] my-auto -mt-4 md:-mt-4 gap-8 md:gap-0">
        {/* Left Side: Large Heading */}
        <div className="w-full md:w-1/3 flex flex-col items-start gap-0 ui-element opacity-0 relative z-10 translate-y-[-1px] translate-x-[2px]">
          <h1 className="text-5xl md:text-8xl font-black leading-[0.8] md:leading-[0.78] tracking-wider uppercase text-white/95 drop-shadow-sm">
            Abhijit <br className="hidden md:block" />
            {/* Reduced glow & organic gradient orientation */}
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-br from-[#ffa1ce] via-[#d482ff] to-[#a248ff] text-glow-purple tracking-[0.11em] relative top-[2px] left-[1px]">
              Kale
            </span>
          </h1>
          <p className="mt-6 ml-[1px] text-lg font-mono tracking-[4px] text-cyan-400 text-glow-neon font-semibold text-left opacity-90">
            UNREAL ENGINE DEVELOPER
          </p>
        </div>

        {/* Right Side: Descriptive Text */}
        <div className="w-full max-w-[440px] flex flex-col justify-start ui-element opacity-0 relative z-10 mt-[12px] md:mt-[48px]">
          <p className="text-left text-[13px] md:text-[14.5px] leading-[1.7] md:leading-[1.9] text-white/80 font-medium tracking-wide drop-shadow-sm opacity-90 transition-all">
            I build interactive real-time experiences using Unreal Engine across VR, AR, and XR platforms.
            My work focuses on creating dynamic systems ranging from interaction frameworks and UI-driven controls to digital twins and real-time simulations designed to respond intelligently to user input and external data.
            I aim to bridge immersive environments with real-world systems through scalable, efficient, and engaging applications.
          </p>

          {/* Download Resume Button */}
          <a
            href="/ABHIJIT.pdf"
            download="ABHIJIT.pdf"
            className="mt-8 pointer-events-auto flex items-center justify-between px-5 py-3 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/[0.2] hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] backdrop-blur-sm transition-all duration-400 group/resume"
          >
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-white/60 group-hover/resume:text-white transition-colors duration-300">
              Download Resume
            </span>
            <div className="w-7 h-7 rounded-full bg-white/[0.05] flex items-center justify-center group-hover/resume:bg-white/[0.1] transition-colors duration-300">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 group-hover/resume:text-white group-hover/resume:translate-y-[2px] transition-all duration-300">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </div>
          </a>
        </div>
      </main>

      {/* Bottom Footer Area */}
      <footer className="flex flex-col md:flex-row justify-between items-start md:items-end w-full relative z-10">
        {/* Bottom Left: Selected Work Card Glassmorphism */}
        <div 
          onClick={() => onNavClick('projects')}
          className="bg-white/[0.03] backdrop-blur-md md:backdrop-blur-[24px] border border-white/[0.05] shadow-[inset_0_0_10px_rgba(255,255,255,0.02),0_8px_32px_rgba(0,0,0,0.4)] p-5 md:p-6 rounded-2xl w-full max-w-[320px] md:w-72 pointer-events-auto transition-all duration-300 hover:bg-white/[0.05] hover:border-white/[0.1] hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] group cursor-pointer ui-element opacity-0"
        >
          <div className="flex justify-between items-start mb-5">
            <h3 className="font-bold tracking-widest uppercase text-xs text-white/90">Selected Work</h3>
            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white/80 transition-colors" />
          </div>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex justify-between items-center border-b border-white/[0.04] pb-3 group/item">
              <span className="group-hover/item:text-white transition-colors tracking-wide text-[13px]">Virtual Reality Theater </span>
              <span className="text-[10px] font-mono text-white/30 group-hover/item:text-white/60">01</span>
            </li>
            <li className="flex justify-between items-center border-b border-white/[0.04] pb-3 group/item">
              <span className="group-hover/item:text-white transition-colors tracking-wide text-[13px]">Weather Digital Twin</span>
              <span className="text-[10px] font-mono text-white/30 group-hover/item:text-white/60">02</span>
            </li>
            <li className="flex justify-between items-center pb-1 group/item">
              <span className="group-hover/item:text-white transition-colors tracking-wide text-[13px]">Interactive Architectural System</span>
              <span className="text-[10px] font-mono text-white/30 group-hover/item:text-white/60">03</span>
            </li>
          </ul>
        </div>

        {/* Bottom Right: Engine Text */}
        <div className="absolute right-4 bottom-4 md:bottom-10 md:right-12 font-mono text-[8px] md:text-xs text-white/40 uppercase tracking-[0.3em] pointer-events-none select-none ui-element opacity-0 text-right leading-relaxed hidden sm:block">
          Powered By<br />Unreal Engine 5
        </div>
      </footer>
    </div>
  );
}
