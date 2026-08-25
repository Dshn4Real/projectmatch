'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/components/app/StoreProvider';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { Plus, ArrowRight, Sparkles, FolderKanban, Users } from 'lucide-react';

export default function ProjectsOverviewPage() {
  const { projects, activeProject, setActiveProject, squads } = useStore();

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink-soft/[0.08] pb-6">
        <div>
          <Badge variant="outline" className="text-violet-700 border-violet-200 bg-violet-50">
            INITIATIVES & SPRINT SPECS
          </Badge>
          <h1 className="text-3xl font-extrabold text-ink tracking-tight pt-1">
            Projects & Requirements
          </h1>
          <p className="text-sm text-ink-muted">
            Define requirements across Hackathon, Startup, Research, and Open Source domains.
          </p>
        </div>

        <Link href="/projects/new">
          <Button variant="glow" size="md" className="gap-2">
            <Plus className="w-4 h-4" />
            <span>Create New Project</span>
          </Button>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => {
          const isActive = proj.id === activeProject.id;
          const squad = squads.find((s) => s.projectId === proj.id);
          const memberCount = squad?.memberIds?.length || 1;

          return (
            <GlassCard
              key={proj.id}
              variant={isActive ? 'glow' : 'elevated'}
              className={`p-6 space-y-5 border-ink-soft/10 flex flex-col justify-between ${
                isActive ? 'border-violet-300' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="domain" domain={proj.domain}>
                    {proj.domain}
                  </Badge>
                  {isActive && (
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-violet-100 border border-violet-200 text-violet-700">
                      ACTIVE TARGET
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-ink tracking-tight">{proj.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed line-clamp-3">
                  {proj.description}
                </p>

                {/* Required Skills */}
                <div className="space-y-1.5 pt-2">
                  <p className="text-[10px] font-mono uppercase text-ink-muted">
                    Required Stack ({proj.requiredSkills.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.requiredSkills.slice(0, 4).map((sk) => (
                      <span
                        key={sk}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-lg bg-ink-soft/[0.04] border border-ink-soft/10 text-ink-muted"
                      >
                        {sk}
                      </span>
                    ))}
                    {proj.requiredSkills.length > 4 && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-lg bg-ink-soft/[0.04] border border-ink-soft/10 text-ink-muted/70">
                        +{proj.requiredSkills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-ink-soft/[0.06] flex items-center justify-between gap-3">
                <div className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-violet-500" />
                  <span>{memberCount}/4 Members</span>
                </div>

                <div className="flex items-center gap-2">
                  {!isActive && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveProject(proj)}
                      className="text-xs"
                    >
                      Set as Target
                    </Button>
                  )}
                  <Link href="/discover">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setActiveProject(proj)}
                      className="gap-1 text-xs"
                    >
                      <span>Discover Match</span>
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
