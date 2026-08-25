import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface SquadReadinessMeterProps {
  score: number; // 0 - 100
  label?: string;
}

export function SquadReadinessMeter({
  score,
  label = 'Squad Readiness Index',
}: SquadReadinessMeterProps) {
  const reduceMotion = useReducedMotion();
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Smoothly count up to the target score whenever it changes (e.g. after an invite).
  const [displayScore, setDisplayScore] = useState(reduceMotion ? score : 0);
  useEffect(() => {
    if (reduceMotion) {
      setDisplayScore(score);
      return;
    }
    let frame: number;
    const start = performance.now();
    const duration = 900;
    const from = displayScore;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(from + (score - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score, reduceMotion]);

  let strokeColor = '#7c3aed';
  if (score >= 85) {
    strokeColor = '#10b981';
  } else if (score >= 65) {
    strokeColor = '#06b6d4';
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-3xl glass-card border border-ink-soft/10 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-violet-300/15 via-transparent to-transparent opacity-70 pointer-events-none" />

      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          {/* Track Circle */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="rgba(30, 27, 75, 0.08)"
            strokeWidth="10"
            fill="transparent"
          />
          {/* Progress Circle */}
          <motion.circle
            cx="72"
            cy="72"
            r={radius}
            stroke={strokeColor}
            strokeWidth="10"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Center Number Display — large, visually important */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-extrabold font-mono text-ink tracking-tight">
            {displayScore}
          </span>
          <span className="text-[10px] font-mono uppercase text-ink-muted">/ 100</span>
        </div>
      </div>

      <p className="text-xs font-mono font-bold uppercase tracking-wider text-ink-muted pt-3">
        {label}
      </p>
    </div>
  );
}
