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
    default: 'glass-card border-ink-soft/[0.08] text-ink',
    elevated: 'bg-white/90 backdrop-blur-2xl border-ink-soft/[0.09] shadow-[0_24px_60px_-24px_rgba(30,27,75,0.18)] text-ink',
    glow: 'glass-card border-violet-300/40 shadow-[0_0_44px_rgba(124,58,237,0.10)] text-ink',
    subtle: 'bg-white/55 backdrop-blur-md border-ink-soft/[0.06] text-ink-muted',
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
