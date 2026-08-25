'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/components/app/StoreProvider';
import { INITIAL_CANDIDATES } from '@/lib/mockData';
import { analyzeSquadSynergy } from '@/lib/squadEngine';
import { CandidateProfile, SquadSynergyAnalysis } from '@/types';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { SquadMemberCard } from '@/components/squad/SquadMemberCard';
import { SquadReadinessMeter } from '@/components/squad/SquadReadinessMeter';
import { SquadSynergyCard } from '@/components/squad/SquadSynergyCard';
import { SquadFinalizeModal } from '@/components/squad/SquadFinalizeModal';
import { DemoControls } from '@/components/squad/DemoControls';
import { CandidateProfileModal } from '@/components/profile/CandidateProfileModal';
import {
  MessageSquare,
  Compass,
  Rocket,
} from 'lucide-react';

export default function SquadDetailPage() {
  const params = useParams();
  const squadId = (params?.id as string) || 'squad-neuroflow';

  const {
    squads,
    projects,
    currentUser,
    invitations,
    finalizeSquad,
    demoAddSquadMember,
    demoRemoveSquadMember,
    demoResetSquad,
  } = useStore();

  const squad = squads.find((s) => s.id === squadId) || squads[0];
  const project = projects.find((p) => p.id === squad?.projectId) || projects[0];

  const [selectedProfile, setSelectedProfile] = useState<CandidateProfile | null>(null);
  const [isFinalizeModalOpen, setIsFinalizeModalOpen] = useState(false);
  const [analysis, setAnalysis] = useState<SquadSynergyAnalysis | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Resolve members
  const memberList: CandidateProfile[] = (squad?.memberIds || []).map((id) => {
    if (id === 'user-self') return currentUser;
    return INITIAL_CANDIDATES.find((c) => c.id === id) || currentUser;
  });

  // Candidates not currently on the roster — available for the demo "Add Member" picker.
  const availableCandidates = INITIAL_CANDIDATES.filter(
    (c) => !(squad?.memberIds || []).includes(c.id)
  );

  // Calculate Squad Intelligence (deterministic + generative)
  useEffect(() => {
    if (!squad) return;

    // 1. Instant deterministic Capability Coverage + Readiness
    const det = analyzeSquadSynergy(memberList, project);
    setAnalysis(det);

    // 2. Fetch enriched Squad Intelligence from API
    setIsLoadingAI(true);
    fetch('/api/squad/synergy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        memberIds: squad.memberIds,
        projectId: project.id,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setAnalysis(data.data);
        }
      })
      .catch(() => {})
      .finally(() => setIsLoadingAI(false));
    // Recalculate when roster size or project target changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [squad?.memberIds?.length, project?.id]);

  if (!squad) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-2xl font-bold text-ink">Squad Not Found</h2>
        <Link href="/squads">
          <Button variant="outline">Return to Squads</Button>
        </Link>
      </div>
    );
  }

  const squadInvitations = invitations.filter((inv) => inv.squadId === squad.id);
  const isFull = squad.memberIds.length >= 4;
  const isLaunched = squad.status === 'active';

  const handleFinalize = () => {
    finalizeSquad(squad.id);
    setIsFinalizeModalOpen(true);
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-12">
      {/* Top Banner & Status Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-ink-soft/[0.08] pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <Badge variant="domain" domain={project.domain}>
              {project.domain}
            </Badge>
            <Badge variant="status" status={squad.status}>
              {isLaunched ? 'SQUAD LAUNCHED • ACTIVE' : 'SQUAD FORMING (PENDING)'}
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            {squad.customName || 'NeuroFlow Vanguard'}
          </h1>
          <p className="text-sm text-ink-muted max-w-2xl">
            {project.description}
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/discover">
            <Button variant="outline" size="md" className="gap-2">
              <Compass className="w-4 h-4 text-violet-500" />
              <span>Discover Candidates</span>
            </Button>
          </Link>

          {isLaunched ? (
            <Link href="/messages">
              <Button variant="glow" size="md" className="gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>Open Collaboration</span>
              </Button>
            </Link>
          ) : (
            <Button
              variant="glow"
              size="md"
              onClick={handleFinalize}
              disabled={squad.memberIds.length < 2}
              className="gap-2 shadow-xl shadow-violet-500/25"
            >
              <Rocket className="w-4 h-4" />
              <span>{isFull ? 'FINALIZE & LAUNCH SQUAD' : 'LAUNCH SQUAD NOW'}</span>
            </Button>
          )}
        </div>
      </div>

      {/* 4 Member Slots Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink tracking-tight flex items-center gap-2">
            <span>Squad Roster</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-ink-soft/[0.06] text-ink-muted">
              {squad.memberIds.length}/4
            </span>
          </h2>
          <span className="text-xs font-mono text-ink-muted">
            Target team size: 4 builders
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((slotIdx) => {
            const member = memberList[slotIdx] || null;
            return (
              <SquadMemberCard
                key={slotIdx}
                slotNumber={slotIdx + 1}
                member={member}
                isSelf={slotIdx === 0}
                onOpenProfile={(c) => setSelectedProfile(c)}
              />
            );
          })}
        </div>

        {/* Demo Controls — presenter-only, secondary priority, collapsed by default */}
        <DemoControls
          members={memberList}
          availableCandidates={availableCandidates}
          onAddMember={(candidateId) => demoAddSquadMember(squad.id, candidateId)}
          onRemoveMember={(candidateId) => demoRemoveSquadMember(squad.id, candidateId)}
          onResetSquad={() => demoResetSquad(squad.id)}
        />
      </div>

      {/* Squad Intelligence & Readiness Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Squad Readiness Index Meter */}
        <div className="lg:col-span-4">
          <SquadReadinessMeter
            score={analysis?.readiness || 85}
            label="Squad Readiness Index"
          />

          {/* Additional metrics breakdown */}
          <GlassCard variant="subtle" className="mt-4 p-5 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-ink-muted">Role Diversity</span>
              <span className="font-mono text-cyan-700 font-bold">
                {analysis?.roleDiversity || 75}%
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-ink-muted">Availability Fit</span>
              <span className="font-mono text-violet-700 font-bold">
                {analysis?.availabilityCoverage || 90}%
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-ink-muted">Experience Spread</span>
              <span className="font-mono text-emerald-700 font-bold">
                {analysis?.experienceBalance || 80}%
              </span>
            </div>
          </GlassCard>
        </div>

        {/* Right: Squad Intelligence Analysis */}
        <div className="lg:col-span-8">
          {analysis && <SquadSynergyCard analysis={analysis} />}
        </div>
      </div>

      {/* Invitations Management Panel */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-ink tracking-tight">
          Squad Invitation Pipeline
        </h2>

        {squadInvitations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {squadInvitations.map((inv) => {
              const candidate = INITIAL_CANDIDATES.find((c) => c.id === inv.candidateId);
              return (
                <GlassCard
                  key={inv.id}
                  variant="default"
                  className="p-4 flex items-center justify-between gap-3 border-ink-soft/10"
                >
                  <div className="flex items-center gap-3 truncate">
                    {candidate && (
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-ink-soft/15">
                        <Image
                          src={candidate.avatar}
                          alt={candidate.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="truncate">
                      <p className="text-xs font-bold text-ink truncate">
                        {candidate?.name || 'Candidate'}
                      </p>
                      <p className="text-[10px] text-ink-muted font-mono truncate">
                        {inv.roleOffered || candidate?.primaryRole}
                      </p>
                    </div>
                  </div>

                  <Badge variant="status" status={inv.status}>
                    {inv.status}
                  </Badge>
                </GlassCard>
              );
            })}
          </div>
        ) : (
          <GlassCard variant="subtle" className="p-6 text-center text-xs text-ink-muted">
            No external invitations sent yet. Visit the{' '}
            <Link href="/discover" className="text-violet-600 hover:underline">
              Discover Deck
            </Link>{' '}
            to swipe and invite candidates.
          </GlassCard>
        )}
      </div>

      {/* Candidate Profile Modal */}
      <CandidateProfileModal
        candidate={selectedProfile}
        isOpen={!!selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />

      {/* Squad Finalize Celebration Modal */}
      <SquadFinalizeModal
        isOpen={isFinalizeModalOpen}
        squad={squad}
        members={memberList}
        onClose={() => setIsFinalizeModalOpen(false)}
      />
    </div>
  );
}
