"use client";

import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Utility to merge tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Background() {
  return (
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none bg-black">
      {/* Base Radial Gradient: Deep Blue to Black */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0b1020_0%,#000000_80%)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid" />
      
      {/* Central lighting - slightly off center and reduced intensity for organic realism */}
      <div className="absolute top-[52%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full bg-gradient-to-r from-[#9d4edd]/10 to-[#48cae4]/5 blur-[120px] mix-blend-screen opacity-50" />

      {/* Noise Texture */}
      <div className="noise-overlay" />
      
      {/* Ambient Vignette around the screen edges */}
      <div className="absolute inset-0 opacity-[0.85] pointer-events-none" style={{ boxShadow: "inset 0 0 250px rgba(0,0,0,1)" }} />
    </div>
  );
}
