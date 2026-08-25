'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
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
  Send,
  Zap,
} from 'lucide-react';
import { CandidateProfile } from '@/types';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { useStore } from '@/components/app/StoreProvider';

interface CandidateProfileModalProps {
  candidate: CandidateProfile | null;
  isOpen: boolean;
  onClose: () => void;
  onInvite?: (candidateId: string) => void;
}

export function CandidateProfileModal({
  candidate,
  isOpen,
  onClose,
  onInvite,
}: CandidateProfileModalProps) {
  const { invitedCandidateIds, inviteCandidate } = useStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!candidate) return null;

  const isInvited = invitedCandidateIds.includes(candidate.id);
  const matchScore = candidate.matchScore || candidate.matchBreakdown?.overallScore || 92;

  const handleInvite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onInvite) {
      onInvite(candidate.id);
    } else {
      await inviteCandidate(candidate.id);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink-soft/25 backdrop-blur-md z-40 cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Container — premium white glass profile sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="candidate-profile-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-50 w-full max-w-2xl max-h-[90vh] bg-white/95 border border-ink-soft/10 rounded-3xl shadow-[0_40px_100px_-24px_rgba(30,27,75,0.35)] overflow-hidden flex flex-col my-auto"
          >
            {/* Modal Header / Banner — large portrait, dark vignette kept for legibility */}
            <div className="relative h-48 sm:h-56 w-full bg-gradient-to-br from-violet-100 via-paper-200 to-cyan-50 shrink-0">
              <Image
                src={candidate.avatar}
                alt={candidate.name}
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full glass-panel border border-white/30 bg-white/20 text-white hover:text-white hover:bg-white/30 transition-colors z-20"
                aria-label="Close Profile"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Team Compatibility Index Floating Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-violet-200 text-violet-700 text-xs font-mono font-bold shadow-[0_0_20px_rgba(124,58,237,0.2)]">
                <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                <span>{matchScore}% TEAM COMPATIBILITY</span>
              </div>

              {/* Avatar & Main Identity */}
              <div className="absolute -bottom-6 left-6 z-20 flex items-end gap-4">
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-paper-300">
                  <Image
                    src={candidate.avatar}
                    alt={candidate.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Modal Body (Scrollable) — editorial spacing, soft dividers */}
            <div className="p-6 pt-10 overflow-y-auto space-y-6 flex-1">
              {/* Name, Role & Socials */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-ink-soft/[0.08] pb-5">
                <div>
                  <h2 id="candidate-profile-title" className="text-2xl font-bold text-ink flex items-center gap-2">
                    {candidate.name}
                    <CheckCircle2 className="w-5 h-5 text-cyan-600 inline" />
                  </h2>
                  <p className="text-sm text-ink-muted font-medium">{candidate.headline}</p>
                  <p className="text-xs text-ink-muted/70 pt-1">{candidate.location}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="role">{candidate.primaryRole}</Badge>
                  <Badge variant="outline">
                    <Clock className="w-3 h-3 text-violet-500 inline mr-1" />
                    {candidate.availabilityHrs}h / wk
                  </Badge>
                </div>
              </div>

              {/* Why Matched Insights */}
              {candidate.matchBreakdown?.whyMatched && candidate.matchBreakdown.whyMatched.length > 0 && (
                <div className="p-4 rounded-2xl bg-violet-50 border border-violet-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-violet-700">
                    <Zap className="w-3.5 h-3.5 text-violet-600" />
                    <span>WHY THIS CANDIDATE MATCHES</span>
                  </div>
                  <ul className="space-y-1 text-xs text-ink-muted">
                    {candidate.matchBreakdown.whyMatched.map((insight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-violet-600 font-bold">•</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Bio */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
                  About
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed font-light">{candidate.bio}</p>
              </div>

              {/* Technical Skills with Proficiency Levels */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
                  Skills & Proficiency
                </h3>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill) => (
                    <Badge key={skill.name} variant="skill" level={skill.level}>
                      <span className="font-semibold">{skill.name}</span>
                      <span className="opacity-60 text-[10px]">({skill.level})</span>
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Notable Projects */}
              {candidate.projects && candidate.projects.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
                    Featured Projects & Repos
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {candidate.projects.map((proj, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-paper-200 border border-ink-soft/[0.06] space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-ink truncate">{proj.title}</h4>
                          {proj.stars !== undefined && (
                            <span className="text-[10px] font-mono text-amber-600">
                              ★ {proj.stars}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-ink-muted line-clamp-2">{proj.description}</p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {proj.tech.map((t) => (
                            <span
                              key={t}
                              className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white text-ink-muted border border-ink-soft/[0.06]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements & Hackathon Wins */}
              {candidate.achievements && candidate.achievements.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold">
                    Achievements & Competition Record
                  </h3>
                  <div className="space-y-1.5">
                    {candidate.achievements.map((ach, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-paper-200 border border-ink-soft/[0.06] text-xs text-ink-muted"
                      >
                        <Award className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-violet-500" />
                    Education
                  </h3>
                  <div className="p-3 rounded-xl bg-paper-200 border border-ink-soft/[0.06] text-xs text-ink-muted">
                    <p className="font-semibold text-ink">{candidate.education.degree}</p>
                    <p className="text-ink-muted">{candidate.education.institution} • {candidate.education.year}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-cyan-600" />
                    Experience Track
                  </h3>
                  <div className="p-3 rounded-xl bg-paper-200 border border-ink-soft/[0.06] text-xs text-ink-muted">
                    <p className="font-semibold text-ink">{candidate.experienceYears} Years Production Experience</p>
                    <p className="text-ink-muted">{candidate.pastProjectCount} Shipped Projects</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-2">
                {candidate.socialLinks.github && (
                  <a
                    href={candidate.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-paper-200 hover:bg-paper-300 text-ink-muted hover:text-ink transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {candidate.socialLinks.linkedin && (
                  <a
                    href={candidate.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-paper-200 hover:bg-paper-300 text-ink-muted hover:text-ink transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {candidate.socialLinks.portfolio && (
                  <a
                    href={candidate.socialLinks.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-paper-200 hover:bg-paper-300 text-ink-muted hover:text-ink transition-colors"
                    aria-label="Portfolio Website"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
                {candidate.socialLinks.twitter && (
                  <a
                    href={candidate.socialLinks.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-paper-200 hover:bg-paper-300 text-ink-muted hover:text-ink transition-colors"
                    aria-label="Twitter Profile"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Modal Sticky Footer CTA */}
            <div className="p-4 px-6 bg-white/95 border-t border-ink-soft/[0.08] flex items-center justify-between gap-4 shrink-0">
              <Button variant="outline" size="md" onClick={onClose}>
                Close
              </Button>
              <Button
                variant={isInvited ? 'secondary' : 'glow'}
                size="md"
                disabled={isInvited}
                onClick={handleInvite}
                className="px-6"
              >
                {isInvited ? (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Already Invited
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Invite to Active Squad
                  </span>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
