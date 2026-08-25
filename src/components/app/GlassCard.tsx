import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glow' | 'subtle';
  hoverEffect?: boolean;
}

export function GlassCard({
  children,
  className,
  variant = 'default',
  hoverEffect = false,
  ...props
}: GlassCardProps) {
  const variantStyles = {
    default: 'glass-card border-ink-soft/20 text-ink',
    elevated: 'glass-card border-ink-soft/20 shadow-[0_24px_60px_-24px_rgba(30,27,75,0.18)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] text-ink',
    glow: 'glass-card border-violet-300/40 dark:border-violet-400/30 shadow-[0_0_44px_rgba(124,58,237,0.10)] dark:shadow-[0_0_50px_rgba(124,58,237,0.22)] text-ink',
    subtle: 'glass-panel text-ink-muted',
  };

  return (
    <div
      className={cn(
        'rounded-2xl p-5 relative overflow-hidden transition-all duration-300',
        variantStyles[variant],
        hoverEffect && 'glass-card-hover',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
