'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { CandidateProfile, Squad } from '@/types';
import { Button } from '@/components/app/Button';

interface SquadFinalizeModalProps {
  isOpen: boolean;
  squad: Squad;
  members: CandidateProfile[];
  onClose: () => void;
}

export function SquadFinalizeModal({
  isOpen,
  squad,
  members,
  onClose,
}: SquadFinalizeModalProps) {
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
      // Trigger canvas-confetti fireworks
      const count = 200;
      const defaults = { origin: { y: 0.7 } };

      const fire = (particleRatio: number, opts: confetti.Options) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      };

      fire(0.25, { spread: 26, startVelocity: 55, colors: ['#8b5cf6', '#06b6d4', '#10b981'] });
      fire(0.2, { spread: 60, colors: ['#a78bfa', '#22d3ee', '#f43f5e'] });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-ink-soft/30 backdrop-blur-xl z-40"
        />

        {/* Celebration Card */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="squad-finalize-title"
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="relative z-50 w-full max-w-xl bg-paper-50 border-2 border-violet-200 dark:border-violet-400/40 rounded-3xl p-8 text-center space-y-6 shadow-[0_30px_90px_-20px_rgba(124,58,237,0.35)] my-auto"
        >
          {/* Top Pulsing Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-mono font-bold shadow-lg shadow-violet-500/30 animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span>SQUAD ASSEMBLED & LAUNCHED</span>
          </div>

          <div className="space-y-2">
            <h2 id="squad-finalize-title" className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
              {squad.customName || 'NeuroFlow Vanguard'}
            </h2>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              All 4 builder positions have locked in. Your high-velocity sprint environment is now fully active.
            </p>
          </div>

          {/* 4 Member Reveal Row */}
          <div className="grid grid-cols-4 gap-3 py-4 border-y border-ink-soft/[0.08]">
            {members.slice(0, 4).map((m, idx) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * idx }}
                className="space-y-1.5 text-center"
              >
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl overflow-hidden border-2 border-violet-300 shadow-lg">
                  <Image src={m.avatar} alt={m.name} fill className="object-cover" />
                </div>
                <p className="text-xs font-bold text-ink truncate">{m.name.split(' ')[0]}</p>
                <p className="text-[10px] font-mono text-cyan-700">{m.primaryRole}</p>
              </motion.div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              variant="glow"
              size="lg"
              onClick={() => {
                onClose();
                router.push('/messages');
              }}
              className="w-full sm:w-auto px-8 gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Enter Sprint Chat</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onClose}
              className="w-full sm:w-auto px-6"
            >
              Close
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
