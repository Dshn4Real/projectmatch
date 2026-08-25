'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Compass,
  Users,
  MessageSquare,
  FolderKanban,
  Bell,
  User,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useStore } from './StoreProvider';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const { unreadCount, activeProject, projects, setActiveProject } = useStore();
  // Avoid badge text mismatch (e.g. Server "2" / Client "6") before store hydrates from localStorage.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const alertBadge = mounted && unreadCount > 0 ? unreadCount : undefined;

  const navLinks = [
    { href: '/', label: 'Home', icon: Sparkles, exact: true },
    { href: '/discover', label: 'Home', icon: Compass },
    { href: '/matches', label: 'Discovery', icon: Layers },
    { href: '/squads', label: 'Squads', icon: Users },
    { href: '/messages', label: 'Collaboration', icon: MessageSquare },
    { href: '/projects', label: 'Projects', icon: FolderKanban },
    {
      href: '/notifications',
      label: 'Alerts',
      icon: Bell,
      badge: alertBadge,
    },
    { href: '/profile', label: 'Builder Profile', icon: User },
  ];

  const isCurrentActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Floating Desktop Navigation */}
      <header className="fixed top-4 left-0 right-0 z-50 hidden md:flex items-center justify-between px-6 max-w-7xl mx-auto pointer-events-none">
        {/* Brand Logo */}
        <Link
          href="/"
          className="pointer-events-auto flex items-center gap-2.5 px-4 py-2 rounded-2xl glass-panel border border-ink-soft/10 hover:border-violet-300/50 transition-colors shadow-[0_12px_32px_-16px_rgba(30,27,75,0.25)] backdrop-blur-xl group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-tight text-ink flex items-center gap-1.5">
              PROJECTMATCH
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-violet-100 text-violet-700 border border-violet-200">
                AI SQUAD
              </span>
            </span>
          </div>
        </Link>

        {/* Central Nav Links Floating Pill */}
        <nav aria-label="Main Navigation" className="pointer-events-auto flex items-center gap-1 px-3 py-1.5 rounded-full glass-panel border border-ink-soft/[0.08] shadow-[0_16px_40px_-18px_rgba(30,27,75,0.28)] backdrop-blur-2xl bg-white/70">
          {navLinks.map((link) => {
            const active = isCurrentActive(link.href, link.exact);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-2 group',
                  active
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink hover:bg-ink-soft/[0.04]'
                )}
              >
                {active && (
                  <motion.div
                    layoutId="desktop-active-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-100 via-violet-50 to-cyan-50 border border-violet-200 shadow-sm"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <Icon
                  className={cn(
                    'w-3.5 h-3.5 relative z-10 transition-colors',
                    active ? 'text-violet-600' : 'text-ink-muted group-hover:text-ink'
                  )}
                />
                <span className="relative z-10">{link.label}</span>

                {link.badge !== undefined && (
                  <span className="relative z-10 ml-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-violet-600 text-white animate-pulse">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Active Project Switcher Pill */}
        <div className="pointer-events-auto flex items-center gap-2">
          {activeProject && (
            <div className="relative group">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl glass-panel border border-ink-soft/10 text-xs text-ink-muted shadow-[0_12px_32px_-16px_rgba(30,27,75,0.25)]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-ink-muted">Target:</span>
                <span className="font-medium text-ink max-w-[140px] truncate">
                  {activeProject.title.split(':')[0]}
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-ink-soft/[0.05] border border-ink-soft/10 text-ink-muted">
                  {activeProject.domain}
                </span>
              </div>

              {/* Hover Dropdown to switch active project */}
              <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl glass-card p-2 hidden group-hover:block z-50 shadow-[0_24px_60px_-20px_rgba(30,27,75,0.3)] border border-ink-soft/10">
                <p className="text-[10px] font-mono uppercase text-ink-muted px-2 py-1">
                  Active Requirement
                </p>
                {projects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveProject(p)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-xl text-xs flex flex-col gap-0.5 transition-colors',
                      p.id === activeProject.id
                        ? 'bg-violet-50 text-violet-700 border border-violet-200'
                        : 'text-ink-muted hover:text-ink hover:bg-ink-soft/[0.04]'
                    )}
                  >
                    <span className="font-medium text-ink truncate">{p.title}</span>
                    <span className="text-[10px] text-ink-muted/80">{p.domain} • {p.requiredSkills.slice(0, 2).join(', ')}</span>
                  </button>
                ))}
                <Link
                  href="/projects/new"
                  className="mt-1 block text-center py-1.5 text-[11px] text-violet-600 hover:text-violet-500 font-medium"
                >
                  + Create New Project
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 flex md:hidden items-center justify-between px-4 py-3 glass-panel border-b border-ink-soft/[0.08] backdrop-blur-xl bg-white/75">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-xs tracking-wider text-ink">PROJECTMATCH</span>
        </Link>
        <Link
          href="/notifications"
          className="relative p-2 rounded-xl glass-panel border border-ink-soft/10 text-ink-muted hover:text-ink"
        >
          <Bell className="w-4 h-4" />
          {alertBadge !== undefined && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-violet-600 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
              {alertBadge}
            </span>
          )}
        </Link>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav aria-label="Mobile Navigation" className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around px-2 py-2.5 glass-panel border-t border-ink-soft/[0.08] backdrop-blur-2xl bg-white/85">
        {navLinks.slice(1).map((link) => {
          const active = isCurrentActive(link.href, link.exact);
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'relative flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-all',
                active ? 'text-violet-600 font-medium' : 'text-ink-muted/80 hover:text-ink-muted'
              )}
            >
              <div className="relative">
                <Icon className={cn('w-5 h-5', active ? 'text-violet-600' : 'text-ink-muted')} />
                {link.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-violet-600 text-white text-[8px] font-bold flex items-center justify-center">
                    {link.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{link.label}</span>
              {active && (
                <span className="w-1 h-1 rounded-full bg-violet-600 absolute bottom-0" />
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
