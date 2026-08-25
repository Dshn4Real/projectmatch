'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Cpu } from 'lucide-react';
import { CandidateProfile } from '@/types';
import { Badge } from '@/components/app/Badge';
import { cn } from '@/lib/utils';

interface HeroCardStackProps {
  candidates: CandidateProfile[];
  cardRef: React.Ref<HTMLDivElement>;
}

function MiniPortraitCard({
  candidate,
  className,
  score,
}: {
  candidate: CandidateProfile;
  className?: string;
  score: number;
}) {
  return (
    <div
      className={cn(
        'absolute inset-0 rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-surface-800',
        className
      )}
    >
      <Image
        src={candidate.avatar}
        alt=""
        fill
        className="object-cover object-center brightness-90"
        sizes="360px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/40 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
        <p className="text-sm font-semibold text-white truncate">{candidate.name}</p>
        <p className="text-cyan-300 font-mono font-bold text-sm">{score}%</p>
      </div>
    </div>
  );
}

export function HeroCardStack({ candidates, cardRef }: HeroCardStackProps) {
  const featured = candidates[0];
  const mid = candidates[1];
  const back = candidates[2];

  return (
    <div className="lg:col-span-5 relative flex justify-center [perspective:1400px]">
      <div className="hero-layer-bg absolute -inset-10 bg-gradient-to-tr from-violet-600/25 via-cyan-500/10 to-transparent blur-2xl rounded-3xl pointer-events-none" />

      <div className="floating-badge absolute -top-4 left-2 z-30 px-3.5 py-1.5 rounded-full glass-panel border border-emerald-200 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        98% TEAM COMPATIBILITY
      </div>

      <div className="floating-badge absolute -bottom-4 right-2 z-30 px-4 py-2 rounded-2xl glass-panel border border-cyan-200 dark:border-cyan-400/30 text-xs text-cyan-700 dark:text-cyan-300 shadow-xl backdrop-blur-xl flex items-center gap-2 max-w-[240px]">
        <Cpu className="w-4 h-4 text-cyan-600 shrink-0" />
        <span className="truncate">Autonomous Agents & PyTorch Expert</span>
      </div>

      <div
        ref={cardRef}
        className="relative w-full max-w-[360px] aspect-[3/4.4] [transform-style:preserve-3d]"
      >
        {back && (
          <div className="hero-stack-card pointer-events-none absolute inset-0 translate-x-10 -translate-y-2 rotate-[8deg] scale-[0.9] opacity-50">
            <MiniPortraitCard candidate={back} score={91} />
          </div>
        )}
        {mid && (
          <div className="hero-stack-card pointer-events-none absolute inset-0 -translate-x-6 translate-y-3 -rotate-[7deg] scale-[0.94] opacity-70">
            <MiniPortraitCard candidate={mid} score={96} />
          </div>
        )}

        <div className="hero-stack-front relative w-full h-full rounded-3xl overflow-hidden glass-card border border-white/20 shadow-2xl rotate-[-2deg]">
          <Image
            src={featured.avatar}
            alt={featured.name}
            fill
            priority
            className="object-cover object-center brightness-95 contrast-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/60 to-transparent" />
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="role" className="bg-violet-950/80 border-violet-400/40 text-xs py-1">
              {featured.primaryRole}
            </Badge>
          </div>
          <div className="absolute bottom-0 inset-x-0 p-6 z-10 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  {featured.name}
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 inline" />
                </h3>
                <p className="text-xs text-zinc-300 font-medium line-clamp-1">{featured.headline}</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold font-mono text-cyan-300">98</span>
                <span className="text-xs text-zinc-400 font-mono">%</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {featured.skills.slice(0, 3).map((skill) => (
                <span
                  key={skill.name}
                  className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-white/10 text-zinc-200 border border-white/10"
                >
                  {skill.name}
                </span>
              ))}
            </div>
            <div className="pt-3 grid grid-cols-2 gap-2">
              <Link href="/discover" className="block">
                <button
                  type="button"
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-zinc-300 border border-white/10 transition-colors"
                >
                  PASS (←)
                </button>
              </Link>
              <Link href="/discover" className="block">
                <button
                  type="button"
                  className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white shadow-lg shadow-violet-600/30 border border-violet-400/40 transition-colors"
                >
                  INVITE (→)
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
