'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/components/app/StoreProvider';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import {
  Bell,
  CheckCircle2,
  Sparkles,
  UserPlus,
  Users,
  Info,
  Check,
} from 'lucide-react';
import { formatTimeAgo } from '@/lib/utils';

export default function NotificationsPage() {
  const { notifications, markNotificationsAsRead, unreadCount } = useStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'accepted':
        return <UserPlus className="w-5 h-5 text-emerald-600" />;
      case 'squad_formed':
        return <Sparkles className="w-5 h-5 text-cyan-600" />;
      case 'invitation':
        return <Users className="w-5 h-5 text-violet-600" />;
      default:
        return <Info className="w-5 h-5 text-ink-muted" />;
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink-soft/[0.08] pb-6">
        <div>
          <Badge variant="outline" className="text-violet-700 border-violet-200 bg-violet-50">
            SYSTEM NOTIFICATIONS
          </Badge>
          <h1 className="text-3xl font-extrabold text-ink tracking-tight pt-1">
            Activity & Squad Alerts
          </h1>
          <p className="text-sm text-ink-muted">
            Real-time updates on candidate invitations, squad activations, and match engine refreshes.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={markNotificationsAsRead}
            className="gap-2 text-xs"
          >
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>Mark All as Read ({unreadCount})</span>
          </Button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <GlassCard
              key={notif.id}
              variant={notif.read ? 'default' : 'elevated'}
              className={`p-5 flex items-start gap-4 transition-all ${
                !notif.read ? 'border-violet-300 bg-white' : 'opacity-75'
              }`}
            >
              <div className="p-3 rounded-2xl bg-ink-soft/[0.04] border border-ink-soft/10 shrink-0 mt-0.5">
                {getIcon(notif.type)}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-ink flex items-center gap-2 truncate">
                    {notif.title}
                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-violet-500 inline shrink-0" />
                    )}
                  </h3>
                  <span className="text-[11px] font-mono text-ink-muted shrink-0">
                    {formatTimeAgo(notif.createdAt)}
                  </span>
                </div>

                <p className="text-xs text-ink-muted leading-relaxed font-light">{notif.body}</p>

                {notif.data?.squadId && (
                  <div className="pt-2">
                    <Link
                      href={`/squads/${notif.data.squadId}`}
                      className="text-xs font-mono text-violet-600 hover:text-violet-500 hover:underline"
                    >
                      View Squad Details →
                    </Link>
                  </div>
                )}
              </div>
            </GlassCard>
          ))
        ) : (
          <GlassCard variant="subtle" className="p-12 text-center text-xs text-ink-muted space-y-2">
            <Bell className="w-8 h-8 text-ink-muted/50 mx-auto" />
            <p>No notifications yet.</p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
