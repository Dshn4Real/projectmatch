'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/components/app/StoreProvider';
import { INITIAL_CANDIDATES } from '@/lib/mockData';
import { CandidateProfile } from '@/types';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { CandidateProfileModal } from '@/components/profile/CandidateProfileModal';
import {
  Check,
  X,
  Sparkles,
  Users,
  Clock,
  ArrowRight,
  Layers,
  HeartHandshake,
} from 'lucide-react';

export default function MatchesPage() {
  const {
    invitations,
    candidates,
    squads,
    respondToInvitation,
    activeSquad,
  } = useStore();

  const [selectedProfile, setSelectedProfile] = useState<CandidateProfile | null>(null);

  const pendingInvitations = invitations.filter((i) => i.status === 'pending');
  const acceptedInvitations = invitations.filter((i) => i.status === 'accepted');

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink-soft/[0.08] pb-6">
        <div>
          <Badge variant="outline" className="text-cyan-700 border-cyan-200 bg-cyan-50">
            PIPELINE & CONNECTIONS
          </Badge>
          <h1 className="text-3xl font-extrabold text-ink tracking-tight pt-1">
            Discovery & Invitations
          </h1>
          <p className="text-sm text-ink-muted">
            Manage your outgoing squad invitations, incoming candidate responses, and active rosters.
          </p>
        </div>

        <Link href="/discover">
          <Button variant="glow" size="md" className="gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Discover More Candidates</span>
          </Button>
        </Link>
      </div>

      {/* 1. Pending Invitations Section (with instant Accept/Decline action) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink tracking-tight flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" />
            <span>Pending Squad Invitations</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">
              {pendingInvitations.length}
            </span>
          </h2>
          <span className="text-xs text-ink-muted">Awaiting candidate or team confirmation</span>
        </div>

        {pendingInvitations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingInvitations.map((inv) => {
              const candidate = INITIAL_CANDIDATES.find((c) => c.id === inv.candidateId);
              if (!candidate) return null;

              return (
                <GlassCard
                  key={inv.id}
                  variant="elevated"
                  className="p-5 flex flex-col justify-between space-y-4 border-amber-200"
                >
                  <div className="flex items-start gap-4">
                    <div
                      onClick={() => setSelectedProfile(candidate)}
                      className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-ink-soft/10 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <Image
                        src={candidate.avatar}
                        alt={candidate.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3
                          onClick={() => setSelectedProfile(candidate)}
                          className="text-base font-bold text-ink truncate cursor-pointer hover:text-violet-600"
                        >
                          {candidate.name}
                        </h3>
                        <Badge variant="role" className="text-[10px]">
                          {candidate.primaryRole}
                        </Badge>
                      </div>
                      <p className="text-xs text-ink-muted truncate pt-0.5">
                        Offered Role: <strong className="text-ink">{inv.roleOffered || candidate.primaryRole}</strong>
                      </p>
                      <p className="text-[11px] text-ink-muted/70 pt-1">
                        {candidate.availabilityHrs}h/wk • {candidate.experienceYears}y exp
                      </p>
                    </div>
                  </div>

                  {/* Actions: Accept or Decline simulation */}
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-ink-soft/[0.06]">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProfile(candidate)}
                      className="text-xs"
                    >
                      View Profile
                    </Button>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => respondToInvitation(inv.id, 'declined')}
                        className="gap-1 text-xs"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Decline</span>
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => respondToInvitation(inv.id, 'accepted')}
                        className="gap-1 text-xs bg-emerald-600 hover:bg-emerald-500 border-emerald-500/30 text-white"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Accept into Squad</span>
                      </Button>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        ) : (
          <GlassCard variant="subtle" className="p-8 text-center text-xs text-ink-muted">
            No pending invitations. Swipe candidates on the Discover page to send invitations.
          </GlassCard>
        )}
      </div>

      {/* 2. Accepted Members & Active Squads */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink tracking-tight flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-emerald-600" />
            <span>Accepted Squad Roster</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
              {acceptedInvitations.length}
            </span>
          </h2>
          <Link
            href={`/squads/${activeSquad?.id || 'squad-neuroflow'}`}
            className="text-xs text-violet-600 hover:text-violet-500 flex items-center gap-1"
          >
            <span>Open Squad Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {acceptedInvitations.map((inv) => {
            const candidate = INITIAL_CANDIDATES.find((c) => c.id === inv.candidateId);
            if (!candidate) return null;

            return (
              <GlassCard
                key={inv.id}
                variant="default"
                hoverEffect
                onClick={() => setSelectedProfile(candidate)}
                className="p-4 flex items-center gap-3 border-emerald-200 cursor-pointer"
              >
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden shrink-0 border border-emerald-300">
                  <Image
                    src={candidate.avatar}
                    alt={candidate.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-1">
                    <h4 className="text-sm font-bold text-ink truncate">{candidate.name}</h4>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">LOCKED</span>
                  </div>
                  <p className="text-xs text-ink-muted truncate">{candidate.primaryRole}</p>
                  <p className="text-[10px] text-ink-muted/70 font-mono pt-0.5">
                    {candidate.skills.slice(0, 2).map((s) => s.name).join(', ')}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* 3. Top Ranked Available Matches */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-ink tracking-tight flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-500" />
          <span>Top Affinity Candidates</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {candidates.slice(0, 4).map((candidate) => (
            <GlassCard
              key={candidate.id}
              variant="default"
              hoverEffect
              onClick={() => setSelectedProfile(candidate)}
              className="p-4 space-y-3 cursor-pointer"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-ink-soft/10">
                <Image
                  src={candidate.avatar}
                  alt={candidate.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-mono font-bold text-violet-700 border border-violet-200">
                  {candidate.matchScore || 90}%
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-ink truncate">{candidate.name}</h4>
                <p className="text-xs text-ink-muted truncate">{candidate.primaryRole}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Candidate Profile Modal */}
      <CandidateProfileModal
        candidate={selectedProfile}
        isOpen={!!selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />
    </div>
  );
}
