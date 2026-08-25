'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, Plus, X, RotateCcw, Repeat2, FlaskConical } from 'lucide-react';
import { CandidateProfile } from '@/types';
import { GlassCard } from '@/components/app/GlassCard';
import { Button } from '@/components/app/Button';

interface DemoControlsProps {
  members: CandidateProfile[];
  availableCandidates: CandidateProfile[];
  onAddMember: (candidateId: string) => void;
  onRemoveMember: (candidateId: string) => void;
  onResetSquad: () => void;
}

/**
 * Presenter-only squad simulation panel. Lets a demo host add, remove, or
 * replace squad members instantly to showcase how Squad Readiness,
 * Capability Coverage, and Squad Intelligence recompute live. Purely a UI +
 * local-state affordance — it never touches matchEngine/squadEngine logic,
 * it only changes which candidate IDs sit in the squad roster.
 */
export function DemoControls({
  members,
  availableCandidates,
  onAddMember,
  onRemoveMember,
  onResetSquad,
}: DemoControlsProps) {
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  // 'add' = filling an open slot; any other value = candidateId being replaced
  const [pickerMode, setPickerMode] = useState<'add' | string | null>(null);

  const removableMembers = members.filter((m) => m.id !== 'user-self');
  const isReplaceFlow = Boolean(pickerMode && pickerMode !== 'add');

  const handlePick = (candidateId: string) => {
    if (isReplaceFlow && pickerMode) {
      onRemoveMember(pickerMode);
    }
    onAddMember(candidateId);
    setPickerMode(null);
  };

  return (
    <GlassCard variant="subtle" className="p-0 overflow-hidden border-ink-soft/[0.06]">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 focus-visible:outline-offset-2"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-600 shrink-0">
            <FlaskConical className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-ink-muted flex items-center gap-2">
              Demo Controls
              <span className="text-[9px] font-sans font-semibold normal-case px-1.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                Presenter Only
              </span>
            </p>
            <p className="text-[10px] text-ink-muted/70">
              Simulate roster changes for a live demo — no production effect
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-ink-muted shrink-0" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 space-y-4 border-t border-ink-soft/[0.06]">
              {/* Current removable members */}
              <div className="space-y-2">
                <p className="text-[10px] font-mono uppercase text-ink-muted/70">
                  Current Members ({removableMembers.length})
                </p>
                {removableMembers.length === 0 ? (
                  <p className="text-xs text-ink-muted/60 italic">
                    No members beyond you yet — add one below.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    <AnimatePresence>
                      {removableMembers.map((m) => (
                        <motion.div
                          key={m.id}
                          layout
                          initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, x: 20 }}
                          transition={{ duration: reduceMotion ? 0 : 0.2 }}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-paper-50/70 border border-ink-soft/[0.06]"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="relative w-7 h-7 rounded-lg overflow-hidden shrink-0 border border-ink-soft/10">
                              <Image src={m.avatar} alt={m.name} fill className="object-cover" />
                            </div>
                            <span className="text-xs font-medium text-ink truncate">{m.name}</span>
                            <span className="text-[10px] font-mono text-ink-muted shrink-0">
                              {m.primaryRole}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => setPickerMode(m.id)}
                              className="p-1.5 rounded-lg text-ink-muted hover:text-violet-600 hover:bg-violet-50 transition-colors"
                              title="Replace member"
                              aria-label={`Replace ${m.name}`}
                            >
                              <Repeat2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onRemoveMember(m.id)}
                              className="p-1.5 rounded-lg text-ink-muted hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              title="Remove member"
                              aria-label={`Remove ${m.name}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Add member / candidate picker */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-mono uppercase text-ink-muted/70">
                    {isReplaceFlow ? 'Select Replacement' : 'Add Candidate'}
                  </p>
                  {members.length < 4 && !pickerMode && (
                    <button
                      onClick={() => setPickerMode('add')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-500 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 focus-visible:outline-offset-2"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Member
                    </button>
                  )}
                  {pickerMode && (
                    <button
                      onClick={() => setPickerMode(null)}
                      className="text-xs text-ink-muted hover:text-ink"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {pickerMode && (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1"
                    >
                      {availableCandidates.length === 0 ? (
                        <p className="text-xs text-ink-muted/60 italic col-span-2">
                          No more candidates available to add.
                        </p>
                      ) : (
                        availableCandidates.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => handlePick(c.id)}
                            className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-paper-50/70 hover:bg-violet-50 dark:hover:bg-violet-500/15 border border-ink-soft/[0.06] hover:border-violet-200 transition-colors text-left"
                          >
                            <div className="relative w-7 h-7 rounded-lg overflow-hidden shrink-0 border border-ink-soft/10">
                              <Image src={c.avatar} alt={c.name} fill className="object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-ink truncate">{c.name}</p>
                              <p className="text-[10px] font-mono text-ink-muted truncate">
                                {c.primaryRole}
                              </p>
                            </div>
                          </button>
                        ))
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Reset */}
              <div className="pt-2 border-t border-ink-soft/[0.06] flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onResetSquad}
                  className="gap-1.5 text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo Squad
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}
