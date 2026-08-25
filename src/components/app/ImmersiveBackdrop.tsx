'use client';

import React from 'react';

/** Decorative 3D orbs and particles. Hidden from assistive tech. */
export function ImmersiveBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] hero-ambient rounded-full blur-3xl opacity-80 dark:opacity-100 hero-layer-bg" />
      <div className="absolute -bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-gradient-radial from-cyan-300/20 to-transparent dark:from-cyan-400/25 blur-3xl opacity-50 dark:opacity-70 hero-layer-bg" />
      <div className="absolute inset-0 noise-bg opacity-40 dark:opacity-30" />
      <div className="absolute inset-0 immersive-grid opacity-25 dark:opacity-35" />

      <div className="absolute top-[18%] right-[12%] w-24 h-24 orbit-path">
        <span className="orbit-node absolute left-1/2 top-1/2 -ml-2 -mt-2 w-4 h-4 rounded-full bg-cyan-400/90 shadow-[0_0_24px_rgba(34,211,238,0.8)]" />
        <span className="absolute inset-0 rounded-full border border-cyan-400/30" />
      </div>
      <div className="absolute bottom-[22%] left-[8%] w-32 h-32 orbit-path-slow">
        <span className="orbit-node absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 w-3 h-3 rounded-full bg-violet-400/90 shadow-[0_0_20px_rgba(167,139,250,0.75)]" />
        <span className="absolute inset-0 rounded-full border border-violet-400/25" />
      </div>
      <div className="absolute top-[42%] left-[18%] w-2 h-2 rounded-full bg-violet-300/50 blur-[1px] float-speck" />
      <div className="absolute top-[58%] right-[22%] w-1.5 h-1.5 rounded-full bg-cyan-300/40 blur-[1px] float-speck-delayed" />
      <div className="absolute top-[28%] left-[40%] w-1 h-1 rounded-full bg-white/30 dark:bg-white/40 float-speck" />
    </div>
  );
}
