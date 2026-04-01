"use client";

import React, { useEffect, useRef, useState } from "react";

// Simple un-bloated classnames utility
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

// Adjust as needed: Defines the number of pre-rendered frames in /public/animation/frames/
const TOTAL_FRAMES = 240; 

// Pad numbers (e.g., 1 -> 001) for frame matching
const padNumber = (num: number, size: number) => {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
};

interface ImageSequencePlayerProps {
  onComplete: () => void;
  className?: string;
}

export default function ImageSequencePlayer({ onComplete, className }: ImageSequencePlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const frameIndexRef = useRef(0);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    // Aggressively preload all frames to memory for seamless 30fps playback
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = `/animation/frames/ezgif-frame-${padNumber(i, 3)}.jpg`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setImages(loadedImages);
            setLoaded(true);
          }
        };
        img.onerror = () => {
          console.warn(`[System] Missing or failed to preload: ezgif-frame-${padNumber(i, 3)}.jpg`);
          // Continue loading to prevent crash loop if a particular frame is missing
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setImages(loadedImages);
            if (loadedImages.length > 0) setLoaded(true);
          }
        }
        loadedImages.push(img);
      }
    };

    preloadImages();
  }, []);

  useEffect(() => {
    if (!loaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use a crisp HD resolution for the internal canvas rendering (Full HD 1080p width to handle massive fullscreen layer)
    canvas.width = 1920;
    canvas.height = 1080;

    let lastTime = 0;
    const fps = 30;
    const frameInterval = 1000 / fps;

    const playSequence = (time: number) => {
      if (!lastTime) lastTime = time;
      const deltaTime = time - lastTime;

      // Ensure stable framerate
      if (deltaTime >= frameInterval) {
        if (frameIndexRef.current < TOTAL_FRAMES) {
          const img = images[frameIndexRef.current];
          if (img && img.complete && img.naturalHeight !== 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Draw image scaled to cover the canvas exactly
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
          frameIndexRef.current++;
          lastTime = time - (deltaTime % frameInterval);
        } else {
          // Animation successfully reached its terminal frame
          onComplete();
          if (requestRef.current) cancelAnimationFrame(requestRef.current);
          return;
        }
      }

      // Loop only if terminal frame hasn't been reached
      if (frameIndexRef.current < TOTAL_FRAMES) {
        requestRef.current = requestAnimationFrame(playSequence);
      }
    };

    requestRef.current = requestAnimationFrame(playSequence);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [loaded, images, onComplete]);

  return (
    <div className={cn("fixed inset-0 w-full h-full pointer-events-none -z-10", className)}>
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover filter brightness-[1.1] contrast-[1.25] hue-rotate-[10deg] drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-opacity duration-1000 mix-blend-screen"
        style={{ opacity: loaded ? 1 : 0 }}
      />
      {/* Subtle fallback system text while loading assets */}
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase animate-pulse">
            Loading Character Assets...
          </p>
        </div>
      )}
    </div>
  );
}
