import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, AlertTriangle } from 'lucide-react';
import { SquadSynergyAnalysis } from '@/types';
import { GlassCard } from '@/components/app/GlassCard';

interface SquadSynergyCardProps {
  analysis: SquadSynergyAnalysis;
}

export function SquadSynergyCard({ analysis }: SquadSynergyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassCard variant="glow" className="space-y-6 p-6 sm:p-8">
        {/* Header with Gemini Tag — reads as intelligence output, not plain text */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-ink-soft/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/25">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-ink tracking-tight">Squad Intelligence</h3>
              <p className="text-xs text-ink-muted font-mono">Generative + Deterministic Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-ink-muted">Capability Coverage:</span>
            <span className="text-sm font-extrabold font-mono text-cyan-700">
              {analysis.skillCoverage}%
            </span>
          </div>
        </div>

        {/* AI Qualitative Summary */}
        <div className="p-4 rounded-2xl bg-violet-50 border border-violet-200 text-xs sm:text-sm text-ink leading-relaxed font-light">
          {analysis.synergySummary}
        </div>

        {/* Grid: Strengths & Skill Coverage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
          {/* Key Strengths */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Key Team Strengths
            </h4>
            <ul className="space-y-2 text-xs text-ink-muted">
              {analysis.keyStrengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skill Gaps & Recommendation */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              Capability Coverage & Gaps
            </h4>

            {analysis.skillGaps.length > 0 ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {analysis.skillGaps.map((gap) => (
                    <span
                      key={gap}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600"
                    >
                      Missing: {gap}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-ink-muted pt-1 leading-relaxed">
                  {analysis.recommendation}
                </p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700">
                ✓ All required project technologies and frameworks are fully covered by locked members.
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
