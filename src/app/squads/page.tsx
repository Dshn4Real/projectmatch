'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/components/app/StoreProvider';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { INITIAL_CANDIDATES } from '@/lib/mockData';
import { Users, Sparkles, ArrowRight, Plus, MessageSquare, CheckCircle2 } from 'lucide-react';

export default function SquadsOverviewPage() {
  const { squads, projects, currentUser } = useStore();

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink-soft/[0.08] pb-6">
        <div>
          <Badge variant="outline" className="text-violet-700 border-violet-200 bg-violet-50">
            FORMATION HUBS
          </Badge>
          <h1 className="text-3xl font-extrabold text-ink tracking-tight pt-1">
            Active & Formed Squads
          </h1>
          <p className="text-sm text-ink-muted">
            Track your 4-builder teams, member allocations, and launch readiness.
          </p>
        </div>

        <Link href="/projects/new">
          <Button variant="glow" size="md" className="gap-2">
            <Plus className="w-4 h-4" />
            <span>Create New Squad Requirement</span>
          </Button>
        </Link>
      </div>

      {/* Squads List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {squads.map((squad) => {
          const project = projects.find((p) => p.id === squad.projectId);
          const members = squad.memberIds.map((id) => {
            if (id === 'user-self') return currentUser;
            return INITIAL_CANDIDATES.find((c) => c.id === id) || currentUser;
          });

          const isFull = squad.memberIds.length >= 4;

          return (
            <GlassCard
              key={squad.id}
              variant="elevated"
              hoverEffect
              className="p-6 space-y-5 border-ink-soft/10 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-ink tracking-tight">
                      {squad.customName || 'Active Squad'}
                    </h3>
                    <p className="text-xs text-ink-muted line-clamp-1">
                      {project?.title || 'NeuroFlow Swarm'}
                    </p>
                  </div>
                  <Badge variant="status" status={squad.status}>
                    {squad.status.toUpperCase()}
                  </Badge>
                </div>

                {/* 4 Member Slots Row */}
                <div className="grid grid-cols-4 gap-2 pt-2">
                  {[0, 1, 2, 3].map((idx) => {
                    const member = members[idx];
                    return (
                      <div key={idx} className="space-y-1 text-center">
                        <div
                          className={`relative aspect-square rounded-2xl overflow-hidden border ${
                            member
                              ? 'border-violet-300 bg-paper-300'
                              : 'border-dashed border-ink-soft/15 bg-ink-soft/[0.02] flex items-center justify-center'
                          }`}
                        >
                          {member ? (
                            <Image
                              src={member.avatar}
                              alt={member.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <Plus className="w-4 h-4 text-ink-muted/50" />
                          )}
                        </div>
                        <p className="text-[10px] text-ink-muted font-medium truncate">
                          {member ? member.name.split(' ')[0] : `Slot ${idx + 1}`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-ink-soft/[0.06] flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-ink-muted">
                  Capacity: <strong className="text-cyan-700">{squad.memberIds.length}/4</strong>
                </span>

                <div className="flex items-center gap-2">
                  {squad.status === 'active' && (
                    <Link href={`/messages`}>
                      <Button variant="secondary" size="sm" className="gap-1.5 text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-violet-400" />
                        Chat
                      </Button>
                    </Link>
                  )}
                  <Link href={`/squads/${squad.id}`}>
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      <span>Squad Hub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
