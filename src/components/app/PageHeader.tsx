import React from 'react';
import { Badge } from './Badge';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'violet' | 'cyan';
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  tone = 'violet',
  children,
}: PageHeaderProps) {
  const badgeClass =
    tone === 'cyan'
      ? 'text-cyan-800 border-cyan-200 bg-cyan-50 dark:text-cyan-100 dark:border-cyan-400/30 dark:bg-cyan-500/15'
      : 'text-violet-800 border-violet-200 bg-violet-50 dark:text-violet-100 dark:border-violet-400/30 dark:bg-violet-500/15';

  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-ink-soft/15 pb-6">
      <div className="space-y-2 min-w-0">
        <Badge variant="outline" className={badgeClass}>
          {eyebrow}
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">{title}</h1>
        {description ? (
          <p className="text-sm text-ink-muted max-w-xl leading-relaxed">{description}</p>
        ) : null}
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </div>
  );
}
