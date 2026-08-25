import React from 'react';
import { cn } from '@/lib/utils';
import { ProjectDomain } from '@/types';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'role' | 'domain' | 'skill' | 'match' | 'status' | 'outline';
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  domain?: ProjectDomain;
  status?: 'pending' | 'active' | 'completed' | 'accepted' | 'declined';
  score?: number;
}

export function Badge({
  children,
  className,
  variant = 'outline',
  level,
  domain,
  status,
  score,
  ...props
}: BadgeProps) {
  let styleClasses = 'bg-ink-soft/[0.04] border-ink-soft/10 text-ink-muted';

  if (variant === 'role') {
    styleClasses =
      'bg-violet-50 border-violet-200 text-violet-700 shadow-sm dark:bg-violet-500/15 dark:border-violet-400/30 dark:text-violet-200';
  } else if (variant === 'domain') {
    switch (domain) {
      case 'Hackathon':
        styleClasses =
          'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-200';
        break;
      case 'Startup':
        styleClasses =
          'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-400/30 dark:text-emerald-200';
        break;
      case 'Research':
        styleClasses =
          'bg-cyan-50 border-cyan-200 text-cyan-700 dark:bg-cyan-500/15 dark:border-cyan-400/30 dark:text-cyan-200';
        break;
      case 'Open Source':
        styleClasses =
          'bg-violet-50 border-violet-200 text-violet-700 dark:bg-violet-500/15 dark:border-violet-400/30 dark:text-violet-200';
        break;
    }
  } else if (variant === 'skill') {
    switch (level) {
      case 'Expert':
        styleClasses =
          'bg-cyan-50 border-cyan-200 text-cyan-700 dark:bg-cyan-500/15 dark:border-cyan-400/30 dark:text-cyan-200';
        break;
      case 'Advanced':
        styleClasses =
          'bg-violet-50 border-violet-200 text-violet-700 dark:bg-violet-500/15 dark:border-violet-400/30 dark:text-violet-200';
        break;
      case 'Intermediate':
        styleClasses =
          'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-500/15 dark:border-blue-400/30 dark:text-blue-200';
        break;
      default:
        styleClasses = 'bg-paper-300 border-paper-500 text-ink-muted';
    }
  } else if (variant === 'match' && score !== undefined) {
    if (score >= 85) {
      styleClasses =
        'bg-emerald-50 border-emerald-200 text-emerald-700 font-bold dark:bg-emerald-500/15 dark:border-emerald-400/30 dark:text-emerald-200';
    } else if (score >= 70) {
      styleClasses =
        'bg-cyan-50 border-cyan-200 text-cyan-700 font-bold dark:bg-cyan-500/15 dark:border-cyan-400/30 dark:text-cyan-200';
    } else {
      styleClasses =
        'bg-violet-50 border-violet-200 text-violet-700 font-medium dark:bg-violet-500/15 dark:border-violet-400/30 dark:text-violet-200';
    }
  } else if (variant === 'status') {
    switch (status) {
      case 'active':
      case 'accepted':
        styleClasses =
          'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/15 dark:border-emerald-400/30 dark:text-emerald-200';
        break;
      case 'pending':
        styleClasses =
          'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-200';
        break;
      case 'declined':
        styleClasses =
          'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-500/15 dark:border-rose-400/30 dark:text-rose-200';
        break;
      case 'completed':
        styleClasses =
          'bg-cyan-50 border-cyan-200 text-cyan-700 dark:bg-cyan-500/15 dark:border-cyan-400/30 dark:text-cyan-200';
        break;
    }
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border backdrop-blur-md transition-all',
        styleClasses,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
