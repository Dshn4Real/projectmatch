'use client';

import React from 'react';
import Image from 'next/image';
import { useStore } from '@/components/app/StoreProvider';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import {
  Github,
  Linkedin,
  Globe,
  Twitter,
  Briefcase,
  GraduationCap,
  Award,
  Clock,
  Sparkles,
  CheckCircle2,
  Edit3,
} from 'lucide-react';

export default function UserProfilePage() {
  const { currentUser } = useStore();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Profile Banner & Identity Header */}
      <div className="relative rounded-3xl overflow-hidden glass-card border border-ink-soft/10">
        <div className="h-48 sm:h-56 bg-gradient-to-r from-violet-100 via-paper-200 to-cyan-50 dark:from-violet-950/80 dark:via-surface-700 dark:to-cyan-950/60 relative">
          <div className="absolute inset-0 noise-bg opacity-50" />
          <div className="absolute top-4 right-4 z-10">
            <span className="chip-on-photo px-3 py-1 rounded-full text-xs font-mono font-bold">
              BUILDER PROFILE
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 pt-0 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-16 sm:-mt-20 border-b border-ink-soft/[0.08] pb-6">
            <div className="flex items-end gap-5">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-4 border-paper-50 shadow-xl bg-paper-300 shrink-0">
                <Image
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-ink flex items-center gap-2">
                  {currentUser.name}
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 inline" />
                </h1>
                <p className="text-sm text-ink-muted font-medium">{currentUser.headline}</p>
                <p className="text-xs text-ink-muted/70">{currentUser.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="role">{currentUser.primaryRole}</Badge>
              <Badge variant="outline">
                <Clock className="w-3 h-3 text-violet-500 inline mr-1" />
                {currentUser.availabilityHrs}h / wk
              </Badge>
            </div>
          </div>

          {/* Bio */}
          <div className="pt-6 space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
              About & Philosophy
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">{currentUser.bio}</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-6">
            {currentUser.socialLinks.github && (
              <a
                href={currentUser.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-ink-soft/[0.04] hover:bg-ink-soft/[0.08] text-ink-muted hover:text-ink transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {currentUser.socialLinks.linkedin && (
              <a
                href={currentUser.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-ink-soft/[0.04] hover:bg-ink-soft/[0.08] text-ink-muted hover:text-ink transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {currentUser.socialLinks.portfolio && (
              <a
                href={currentUser.socialLinks.portfolio}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-ink-soft/[0.04] hover:bg-ink-soft/[0.08] text-ink-muted hover:text-ink transition-colors"
                aria-label="Portfolio"
              >
                <Globe className="w-4 h-4" />
              </a>
            )}
            {currentUser.socialLinks.twitter && (
              <a
                href={currentUser.socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-ink-soft/[0.04] hover:bg-ink-soft/[0.08] text-ink-muted hover:text-ink transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <GlassCard variant="default" className="p-6 space-y-4">
        <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
          Skills & Technical Matrix
        </h3>
        <div className="flex flex-wrap gap-2">
          {currentUser.skills.map((skill) => (
            <Badge key={skill.name} variant="skill" level={skill.level}>
              <span className="font-semibold">{skill.name}</span>
              <span className="opacity-60 text-[10px]">({skill.level})</span>
            </Badge>
          ))}
        </div>
      </GlassCard>

      {/* Projects */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
          Shipped Projects
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentUser.projects.map((proj, idx) => (
            <GlassCard key={idx} variant="elevated" className="p-5 space-y-2 border-ink-soft/10">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-ink">{proj.title}</h4>
                {proj.stars && (
                  <span className="text-xs font-mono text-amber-600">★ {proj.stars}</span>
                )}
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">{proj.description}</p>
              <div className="flex flex-wrap gap-1 pt-2">
                {proj.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-ink-soft/[0.04] text-ink-muted border border-ink-soft/[0.06]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Achievements & Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <GlassCard variant="default" className="p-6 space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            Competition Achievements
          </h3>
          <ul className="space-y-2 text-xs text-ink-muted">
            {currentUser.achievements.map((ach, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{ach}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard variant="default" className="p-6 space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-cyan-600" />
            Education & Background
          </h3>
          <div className="space-y-1 text-xs text-ink-muted">
            <p className="font-bold text-ink">{currentUser.education.degree}</p>
            <p className="text-ink-muted">
              {currentUser.education.institution} • Class of {currentUser.education.year}
            </p>
            <p className="text-ink-muted pt-2">
              {currentUser.experienceYears} Years Production Experience • {currentUser.pastProjectCount} Shipped Projects
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
