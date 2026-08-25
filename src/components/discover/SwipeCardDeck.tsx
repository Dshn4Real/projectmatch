'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
} from 'framer-motion';
import { X, Heart, Info, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { CandidateProfile } from '@/types';
import { CandidateCard } from './CandidateCard';
import { CandidateProfileModal } from '@/components/profile/CandidateProfileModal';
import { Button } from '@/components/app/Button';
import { useStore } from '@/components/app/StoreProvider';

interface SwipeCardDeckProps {
  candidates: CandidateProfile[];
}

export function SwipeCardDeck({ candidates }: SwipeCardDeckProps) {
  const {
    passedCandidateIds,
    invitedCandidateIds,
    passCandidate,
    inviteCandidate,
    resetDiscoverDeck,
    activeProject,
  } = useStore();

  const [selectedProfile, setSelectedProfile] = useState<CandidateProfile | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Filter out candidates already passed or already invited
  const remainingCandidates = candidates.filter(
    (c) => !passedCandidateIds.includes(c.id) && !invitedCandidateIds.includes(c.id)
  );

  const activeCandidate = remainingCandidates[0] || null;
  const nextCandidate = remainingCandidates[1] || null;
  const thirdCandidate = remainingCandidates[2] || null;

  // Motion values for front card drag
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-18, 18]);

  // Interpolate underlying cards during drag
  const nextCardScale = useTransform(x, [-200, 0, 200], [1, 0.96, 1]);
  const nextCardY = useTransform(x, [-200, 0, 200], [0, 12, 0]);
  const thirdCardScale = useTransform(x, [-200, 0, 200], [0.96, 0.92, 0.96]);
  const thirdCardY = useTransform(x, [-200, 0, 200], [12, 24, 12]);

  const handleSwipeComplete = useCallback(
    async (direction: 'left' | 'right') => {
      if (!activeCandidate || isAnimating) return;
      setIsAnimating(true);

      const targetX = direction === 'right' ? 500 : -500;

      await animate(x, targetX, {
        type: 'spring',
        velocity: direction === 'right' ? 800 : -800,
        stiffness: 260,
        damping: 24,
      });

      if (direction === 'right') {
        await inviteCandidate(activeCandidate.id);
      } else {
        passCandidate(activeCandidate.id);
      }

      x.set(0);
      setIsAnimating(false);
    },
    [activeCandidate, isAnimating, inviteCandidate, passCandidate, x]
  );

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const threshold = 120;
    const velocity = info.velocity.x;
    const offset = info.offset.x;

    if (offset > threshold || velocity > 400) {
      handleSwipeComplete('right');
    } else if (offset < -threshold || velocity < -400) {
      handleSwipeComplete('left');
    } else {
      // Snap-back on incomplete swipe
      animate(x, 0, { type: 'spring', stiffness: 350, damping: 25 });
    }
  };

  // Keyboard navigation: ArrowLeft = pass, ArrowRight = invite
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProfile) return; // Don't swipe if modal is open
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSwipeComplete('right');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSwipeComplete('left');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSwipeComplete, selectedProfile]);

  return (
    <div className="flex flex-col items-center justify-center max-w-md mx-auto w-full space-y-6">
      {/* Active Requirement Mini Indicator */}
      <div className="w-full flex items-center justify-between px-2 text-xs font-mono text-ink-muted">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-violet-500" />
          Ranked for: <strong className="text-ink">{activeProject.domain}</strong>
        </span>
        <span>
          Remaining:{' '}
          <strong className="text-cyan-600 font-bold">{remainingCandidates.length}</strong>
        </span>
      </div>

      {/* Card Deck Area (3 Cards Stack) */}
      <div className="relative w-full aspect-[3/4.5] max-h-[580px] [perspective:1200px]">
        {remainingCandidates.length > 0 ? (
          <>
            {/* 3rd Card in Stack */}
            {thirdCandidate && (
              <motion.div
                style={{ scale: thirdCardScale, y: thirdCardY, rotateY: -10 }}
                className="absolute inset-0 z-10 pointer-events-none opacity-60 origin-bottom"
              >
                <CandidateCard
                  candidate={thirdCandidate}
                  isFront={false}
                  onOpenProfile={() => {}}
                />
              </motion.div>
            )}

            {/* 2nd Card in Stack */}
            {nextCandidate && (
              <motion.div
                style={{ scale: nextCardScale, y: nextCardY, rotateY: 8 }}
                className="absolute inset-0 z-20 pointer-events-none opacity-85 origin-bottom"
              >
                <CandidateCard
                  candidate={nextCandidate}
                  isFront={false}
                  onOpenProfile={() => {}}
                />
              </motion.div>
            )}

            {/* 1st (Active Front) Swipable Card */}
            {activeCandidate && (
              <motion.div
                key={activeCandidate.id}
                initial={{ opacity: 0, scale: 0.96, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ x, rotate }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.9}
                onDragEnd={handleDragEnd}
                className="absolute inset-0 z-30 cursor-grab active:cursor-grabbing touch-none"
              >
                <CandidateCard
                  candidate={activeCandidate}
                  isFront={true}
                  dragX={x}
                  onOpenProfile={(c) => setSelectedProfile(c)}
                />
              </motion.div>
            )}
          </>
        ) : (
          /* Empty State: All Candidates Swiped */
          <div className="w-full h-full rounded-3xl glass-card border border-ink-soft/10 p-8 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-xl shadow-violet-500/20">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-ink">Deck Fully Explored</h3>
              <p className="text-xs text-ink-muted max-w-xs leading-relaxed">
                You’ve reviewed all ranked candidates for {activeProject.title.split(':')[0]}. Check
                your squad progress or reset the deck.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <Button
                variant="glow"
                size="md"
                onClick={resetDiscoverDeck}
                className="w-full gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Discover Deck
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Tactile Bottom Action Controls */}
      {remainingCandidates.length > 0 && (
        <div className="flex items-center justify-center gap-6 w-full pt-2">
          {/* PASS BUTTON — outlined secondary */}
          <button
            onClick={() => handleSwipeComplete('left')}
            disabled={isAnimating}
            className="w-16 h-16 rounded-full glass-panel border border-rose-200 hover:border-rose-300 bg-paper-50/80 hover:bg-rose-50 dark:hover:bg-rose-500/20 text-rose-500 hover:text-rose-600 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all disabled:opacity-50"
            aria-label="Pass Candidate (Left Arrow)"
            title="Pass (Left Arrow)"
          >
            <X className="w-8 h-8 stroke-[2.5]" />
          </button>

          {/* INFO / PROFILE MODAL BUTTON */}
          <button
            onClick={() => activeCandidate && setSelectedProfile(activeCandidate)}
            className="w-12 h-12 rounded-full glass-panel border border-ink-soft/10 hover:border-ink-soft/20 bg-paper-50/80 hover:bg-paper-50 text-ink-muted hover:text-ink flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all"
            aria-label="View Candidate Profile"
            title="View Profile"
          >
            <Info className="w-5 h-5" />
          </button>

          {/* INVITE BUTTON (PRIMARY — violet/cyan accent) */}
          <button
            onClick={() => handleSwipeComplete('right')}
            disabled={isAnimating}
            className="w-16 h-16 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white flex items-center justify-center shadow-[0_10px_34px_-6px_rgba(124,58,237,0.55)] hover:scale-110 active:scale-95 transition-all border border-white/40 disabled:opacity-50"
            aria-label="Invite Candidate (Right Arrow)"
            title="Invite (Right Arrow)"
          >
            <Heart className="w-8 h-8 fill-white stroke-white" />
          </button>
        </div>
      )}

      {/* Keyboard Helper Hint */}
      <div className="hidden sm:flex items-center justify-center gap-4 text-[11px] font-mono text-ink-muted">
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-ink-soft/[0.05] border border-ink-soft/10 text-ink-muted">
            ←
          </kbd>{' '}
          Pass
        </span>
        <span>•</span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded bg-ink-soft/[0.05] border border-ink-soft/10 text-ink-muted">
            →
          </kbd>{' '}
          Invite
        </span>
      </div>

      {/* Full Candidate Profile Modal */}
      <CandidateProfileModal
        candidate={selectedProfile}
        isOpen={!!selectedProfile}
        onClose={() => setSelectedProfile(null)}
        onInvite={(id) => inviteCandidate(id)}
      />
    </div>
  );
}
