'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/components/app/StoreProvider';
import { INITIAL_CANDIDATES } from '@/lib/mockData';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import {
  Send,
  Sparkles,
  Users,
  Shield,
  Circle,
  Hash,
  Paperclip,
  CheckCircle2,
} from 'lucide-react';
import { formatTimeAgo } from '@/lib/utils';

export default function MessagesPage() {
  const {
    activeSquad,
    projects,
    messages,
    sendMessage,
    currentUser,
    squads,
  } = useStore();

  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const squad = activeSquad || squads[0];
  const project = projects.find((p) => p.id === squad?.projectId) || projects[0];

  const squadMessages = messages.filter((m) => m.squadId === squad?.id);

  // Resolve members in squad
  const members = (squad?.memberIds || []).map((id) => {
    if (id === 'user-self') return currentUser;
    return INITIAL_CANDIDATES.find((c) => c.id === id) || currentUser;
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [squadMessages.length]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isSending || !squad) return;

    setIsSending(true);
    const text = inputMessage;
    setInputMessage('');

    await sendMessage(squad.id, text);
    setIsSending(false);
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-140px)] min-h-[550px] flex flex-col rounded-3xl glass-card border border-ink-soft/10 overflow-hidden shadow-[0_30px_80px_-24px_rgba(30,27,75,0.28)]">
      {/* 1. Chat Header */}
      <div className="p-4 sm:p-5 bg-white/90 border-b border-ink-soft/[0.08] flex items-center justify-between gap-4 shrink-0 backdrop-blur-xl">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-violet-500/20 shrink-0">
            <Hash className="w-5 h-5" />
          </div>
          <div className="truncate">
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-ink truncate">
                {squad?.customName || 'Sprint Channel'}
              </h2>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-xs text-ink-muted truncate">
              {project?.title || 'NeuroFlow Autonomous Swarm'} • {members.length}/4 Members Active
            </p>
          </div>
        </div>

        {/* Member Avatars Stack & Link */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center -space-x-2 overflow-hidden">
            {members.map((m) => (
              <div
                key={m.id}
                className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white"
                title={`${m.name} (${m.primaryRole})`}
              >
                <Image src={m.avatar} alt={m.name} fill className="object-cover" />
              </div>
            ))}
          </div>

          <Link href={`/squads/${squad?.id || 'squad-neuroflow'}`}>
            <Button variant="outline" size="sm" className="text-xs">
              Squad Info
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. Messages List Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-paper-200/60">
        {squadMessages.map((msg) => {
          if (msg.isSystem) {
            return (
              <div key={msg.id} className="flex justify-center py-2">
                <div className="px-4 py-1.5 rounded-full glass-panel border border-violet-200 text-violet-700 text-xs font-mono flex items-center gap-2 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                  <span>{msg.message}</span>
                </div>
              </div>
            );
          }

          const isSelf = msg.senderId === 'user-self';
          const sender = isSelf
            ? currentUser
            : INITIAL_CANDIDATES.find((c) => c.id === msg.senderId) || currentUser;

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isSelf ? 'flex-row-reverse' : ''}`}
            >
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shrink-0 border border-ink-soft/10 mt-1">
                <Image
                  src={sender.avatar}
                  alt={sender.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className={`max-w-[80%] sm:max-w-md space-y-1 ${isSelf ? 'items-end text-right' : ''}`}>
                <div className="flex items-center gap-2 px-1 text-[11px] font-mono text-ink-muted">
                  <span className="font-bold text-ink-muted">{sender.name}</span>
                  <span className="text-[10px] opacity-70">
                    {formatTimeAgo(msg.createdAt)}
                  </span>
                </div>

                <div
                  className={`p-3 sm:p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isSelf
                      ? 'bg-violet-600 text-white rounded-tr-none shadow-lg shadow-violet-600/20'
                      : 'bg-white text-ink border border-ink-soft/10 rounded-tl-none'
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* 3. Bottom Composer */}
      <form
        onSubmit={handleSend}
        className="p-3 sm:p-4 bg-white/95 border-t border-ink-soft/[0.08] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder={`Message ${squad?.customName || 'squad'}...`}
          className="flex-1 bg-white border border-ink-soft/10 rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-violet-400 transition-colors"
        />

        <Button
          type="submit"
          variant="glow"
          size="md"
          disabled={!inputMessage.trim() || isSending}
          className="px-5 shrink-0"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Send</span>
        </Button>
      </form>
    </div>
  );
}
