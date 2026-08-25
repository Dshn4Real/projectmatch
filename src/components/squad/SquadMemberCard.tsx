import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CandidateProfile } from '@/types';
import { Badge } from '@/components/app/Badge';
import { Plus, CheckCircle2, UserCheck } from 'lucide-react';

interface SquadMemberCardProps {
  member: CandidateProfile | null;
  slotNumber: number;
  isSelf?: boolean;
  onOpenProfile?: (candidate: CandidateProfile) => void;
}

export function SquadMemberCard({
  member,
  slotNumber,
  isSelf = false,
  onOpenProfile,
}: SquadMemberCardProps) {
  if (!member) {
    return (
      <Link
        href="/discover"
        className="group relative aspect-[3/4] rounded-3xl border-2 border-dashed border-ink-soft/15 hover:border-violet-400/60 bg-paper-50/50 hover:bg-violet-50 dark:hover:bg-violet-500/10 p-5 flex flex-col items-center justify-center text-center transition-all cursor-pointer"
      >
        <div className="w-14 h-14 rounded-2xl bg-ink-soft/[0.04] group-hover:bg-violet-100 border border-ink-soft/10 group-hover:border-violet-300 flex items-center justify-center text-ink-muted/60 group-hover:text-violet-600 transition-all group-hover:scale-110">
          <Plus className="w-6 h-6" />
        </div>
        <div className="pt-4 space-y-1">
          <p className="text-xs font-mono font-bold uppercase text-ink-muted group-hover:text-violet-700">
            Slot {slotNumber} Empty
          </p>
          <p className="text-[11px] text-ink-muted/70 group-hover:text-ink-muted">
            Tap to Discover Candidates
          </p>
        </div>
      </Link>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      onClick={() => onOpenProfile && onOpenProfile(member)}
      className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-paper-50 border border-ink-soft/10 hover:border-violet-300 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.3)] transition-all cursor-pointer flex flex-col justify-end"
    >
      {/* Background Avatar Image */}
      <Image
        src={member.avatar}
        alt={member.name}
        fill
        className="object-cover object-center group-hover:scale-105 transition-transform duration-500 contrast-105"
      />

      {/* Dark vignette kept intentionally for text legibility over the photo */}
      <div className="absolute inset-0 ink-vignette" />

      {/* Top Badges */}
      <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-ink-muted border border-ink-soft/10">
          SLOT #{slotNumber}
        </span>
        {isSelf ? (
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-violet-600 text-white shadow">
            SQUAD OWNER
          </span>
        ) : (
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/90 text-white flex items-center gap-1">
            <UserCheck className="w-3 h-3" />
            LOCKED
          </span>
        )}
      </div>

      {/* Bottom Identity & Skills */}
      <div className="relative z-10 p-4 space-y-2">
        <div>
          <h4 className="text-base font-bold text-white flex items-center gap-1.5 truncate">
            {member.name}
            <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 inline" />
          </h4>
          <p className="text-[11px] text-white/75 truncate">{member.headline}</p>
        </div>

        <div className="flex items-center justify-between gap-1 pt-1 border-t border-white/20 text-[10px] font-mono">
          <Badge variant="role" className="text-[10px] py-0.5 px-2">
            {member.primaryRole}
          </Badge>
          <span className="text-white/70">{member.availabilityHrs}h/wk</span>
        </div>

        {member.skills.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-0.5">
            {member.skills.slice(0, 3).map((skill) => (
              <span
                key={skill.name}
                className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/15 text-white/90 border border-white/20"
              >
                {skill.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
