'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { ImmersiveBackdrop } from './ImmersiveBackdrop';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden selection:bg-violet-200 selection:text-ink dark:selection:bg-violet-500/40 dark:selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-paper-50 focus:text-ink focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ImmersiveBackdrop />

      {/* Floating Navbar */}
      <Navbar />

      {/* Main Content Body */}
      <main id="main-content" className="relative z-10 flex-1 pt-16 md:pt-24 pb-20 md:pb-12 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
