'use client';

import React from 'react';
import { Navbar } from './Navbar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden selection:bg-violet-200 selection:text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-white focus:text-ink focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>
      {/* Editorial Background Glows & Noise */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        {/* Top radial ambient glow */}
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-hero-glow rounded-full blur-3xl opacity-80" />
        {/* Bottom subtle secondary glow */}
        <div className="absolute -bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-gradient-radial from-cyan-300/20 to-transparent blur-3xl opacity-50" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 noise-bg opacity-60" />
      </div>

      {/* Floating Navbar */}
      <Navbar />

      {/* Main Content Body */}
      <main id="main-content" className="relative z-10 flex-1 pt-16 md:pt-24 pb-20 md:pb-12 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
