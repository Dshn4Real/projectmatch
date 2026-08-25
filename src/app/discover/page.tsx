'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/components/app/StoreProvider';
import { SwipeCardDeck } from '@/components/discover/SwipeCardDeck';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { Users, Layers, Sparkles, Plus, ArrowRight } from 'lucide-react';

export default function DiscoverPage() {
  const { candidates, activeProject, activeSquad } = useStore();

  const squadMemberCount = activeSquad ? activeSquad.memberIds.length : 1;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Banner / Domain Context Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-ink-soft/15 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="domain" domain={activeProject.domain}>
              {activeProject.domain}
            </Badge>
            <span className="text-xs font-mono text-ink-muted">
              Target: {activeProject.requiredAvailabilityHrs}h/wk
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            {activeProject.title}
          </h1>
          <p className="text-sm text-ink-muted max-w-xl leading-relaxed">
            {activeProject.description}
          </p>
        </div>

        {/* Squad Status Mini Counter */}
        <div className="flex items-center gap-3">
          <Link href={`/squads/${activeSquad?.id || 'squad-neuroflow'}`}>
            <GlassCard
              variant="elevated"
              hoverEffect
              className="p-3 px-4 flex items-center gap-3 border-violet-200"
            >
              <div className="w-9 h-9 rounded-xl bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-mono uppercase text-ink-muted">Squad Capacity</p>
                <p className="text-sm font-bold font-mono text-ink">
                  {squadMemberCount}/4 <span className="text-xs text-ink-muted font-normal">Locked</span>
                </p>
              </div>
            </GlassCard>
          </Link>
        </div>
      </div>

      {/* Main Discover Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Center: Swipe Deck */}
        <div className="lg:col-span-8 flex justify-center">
          <SwipeCardDeck candidates={candidates} />
        </div>

        {/* Right: Real-time Squad Pipeline & Skills Radar Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Squad Builder Card */}
          <GlassCard variant="glow" className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-ink-muted font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                Active Squad Formation
              </span>
              <span className="text-xs font-mono font-bold text-cyan-700">
                {Math.round((squadMemberCount / 4) * 100)}%
              </span>
            </div>

            {/* 4 Member Avatar Slots */}
            <div className="grid grid-cols-4 gap-2 py-2">
              {[0, 1, 2, 3].map((slotIdx) => {
                const memberId = activeSquad?.memberIds[slotIdx];
                return (
                  <div
                    key={slotIdx}
                    className={`aspect-square rounded-2xl border flex flex-col items-center justify-center text-center transition-all ${
                      memberId
                        ? 'border-violet-300 bg-violet-50 text-violet-700'
                        : 'border-dashed border-ink-soft/15 bg-ink-soft/[0.02] text-ink-muted/50'
                    }`}
                  >
                    {memberId ? (
                      <span className="text-[10px] font-mono font-bold text-ink px-1">
                        {slotIdx === 0 ? 'DISHAUN' : `M${slotIdx + 1}`}
                      </span>
                    ) : (
                      <Plus className="w-4 h-4 text-ink-muted/60" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 pt-2 border-t border-ink-soft/[0.06]">
              <div className="flex justify-between text-xs text-ink-muted">
                <span>Required Skills:</span>
                <span className="text-ink font-mono">
                  {activeProject.requiredSkills.length} listed
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {activeProject.requiredSkills.map((sk) => (
                  <span
                    key={sk}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-ink-soft/[0.04] text-ink-muted border border-ink-soft/[0.06]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href={`/squads/${activeSquad?.id || 'squad-neuroflow'}`}
              className="block pt-2"
            >
              <Button variant="outline" size="sm" className="w-full justify-between text-xs">
                <span>Open Squad Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </GlassCard>

          {/* Quick Navigation to Discovery */}
          <GlassCard variant="subtle" className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
              <Layers className="w-4 h-4 text-cyan-600" />
              <span className="font-bold text-ink">Pending Invitations</span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              Review sent invitations and candidate acceptances in the Discovery hub.
            </p>
            <Link href="/matches" className="block">
              <Button variant="secondary" size="sm" className="w-full text-xs">
                View Discovery & Invitations
              </Button>
            </Link>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
