import React from 'react';
import Image from 'next/image';
import { motion, MotionValue, useMotionValue, useTransform } from 'framer-motion';
import { Sparkles, Info, Clock, CheckCircle2 } from 'lucide-react';
import { CandidateProfile } from '@/types';
import { Badge } from '@/components/app/Badge';
import { SwipeFeedback } from './SwipeFeedback';

interface CandidateCardProps {
  candidate: CandidateProfile;
  isFront: boolean;
  dragX?: MotionValue<number>;
  onOpenProfile: (candidate: CandidateProfile) => void;
  style?: React.CSSProperties;
}

export function CandidateCard({
  candidate,
  isFront,
  dragX,
  onOpenProfile,
  style,
}: CandidateCardProps) {
  const idleX = useMotionValue(0);
  const swipeX = dragX ?? idleX;
  const backgroundGlow = useTransform(
    swipeX,
    [-150, 0, 150],
    [
      'radial-gradient(circle at 50% 30%, rgba(244,63,94,0.16), transparent 70%)',
      'radial-gradient(circle at 50% 30%, rgba(124,92,246,0.08), transparent 70%)',
      'radial-gradient(circle at 50% 30%, rgba(16,185,129,0.16), transparent 70%)',
    ]
  );

  const matchScore = candidate.matchScore || candidate.matchBreakdown?.overallScore || 92;

  const handleInfoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenProfile(candidate);
  };

  return (
    <div
      style={style}
      className="relative w-full h-full rounded-[2rem] overflow-hidden bg-white border border-ink-soft/10 shadow-[0_30px_70px_-24px_rgba(30,27,75,0.28)] select-none flex flex-col"
    >
      {/* Background Interactive Lighting */}
      {isFront && dragX && (
        <motion.div
          style={{ background: backgroundGlow }}
          className="absolute inset-0 z-0 pointer-events-none transition-colors"
        />
      )}

      {/* Swipe Feedback Stamp Overlays */}
      {isFront && dragX && <SwipeFeedback x={dragX} />}

      {/* Top ~68% Portrait Image Area — dominates the card */}
      <div className="relative flex-1 w-full overflow-hidden">
        <Image
          src={candidate.avatar}
          alt={candidate.name}
          fill
          priority={isFront}
          className="object-cover object-center scale-[1.02] contrast-105"
          sizes="(max-width: 640px) 100vw, 480px"
          draggable={false}
        />

        {/* Dark vignette kept intentionally on the photo for text legibility */}
        <div className="absolute inset-0 ink-vignette" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent h-24" />

        {/* Top Header: Role & Prominent Match Score */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20 pointer-events-none">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/90 backdrop-blur-md border border-violet-200 text-violet-700 shadow-sm">
            {candidate.primaryRole}
          </span>

          {/* Match Score — large, indigo/violet treatment with subtle glow */}
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-violet-200 shadow-[0_0_22px_rgba(124,58,237,0.25)]">
            <Sparkles className="w-3.5 h-3.5 text-violet-600" />
            <span className="text-base font-extrabold font-mono text-gradient-purple">
              {matchScore}%
            </span>
          </div>
        </div>

        {/* Middle Floating Info Button */}
        <div className="absolute bottom-4 right-4 z-20">
          <button
            onClick={handleInfoClick}
            onPointerDown={(e) => e.stopPropagation()}
            className="p-3 rounded-full glass-panel border border-white/30 bg-white/25 hover:bg-violet-600 text-white hover:text-white transition-all shadow-xl hover:scale-110 active:scale-95"
            aria-label="View Full Profile"
            title="View Full Profile"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Lower ~32% Clean Information Area — minimal, premium white glass */}
      <div className="p-5 sm:p-6 z-10 space-y-3 bg-white">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight flex items-center gap-2">
              {candidate.name}
              <CheckCircle2 className="w-5 h-5 text-cyan-600 inline" />
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted font-medium line-clamp-1 pt-0.5">
              {candidate.headline}
            </p>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-mono text-ink-muted shrink-0">
            <Clock className="w-3 h-3 text-violet-500" />
            <span>{candidate.availabilityHrs}h/wk</span>
          </div>
        </div>

        {/* Top 3 Skills — minimal soft pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {candidate.skills.slice(0, 3).map((skill) => (
            <span
              key={skill.name}
              className="px-2.5 py-1 rounded-lg text-xs font-mono bg-violet-50 text-violet-700 border border-violet-100"
            >
              {skill.name}
            </span>
          ))}
          {candidate.skills.length > 3 && (
            <span className="px-2 py-1 rounded-lg text-xs font-mono bg-ink-soft/[0.04] text-ink-muted border border-ink-soft/[0.06]">
              +{candidate.skills.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
