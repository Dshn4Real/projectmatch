'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import {
  Sparkles,
  ArrowRight,
  Zap,
  Cpu,
  Compass,
  Users,
  MessageSquare,
  ShieldCheck,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/app/Button';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { INITIAL_CANDIDATES } from '@/lib/mockData';

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Cinematic Entrance Sequence
    const ctx = gsap.context(() => {
      // Check reduced motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(headlineRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.1,
      })
        .from(
          '.hero-fade',
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          '-=0.6'
        )
        .from(
          heroCardRef.current,
          {
            x: 60,
            opacity: 0,
            scale: 0.95,
            duration: 1.2,
          },
          '-=0.8'
        )
        .from(
          '.floating-badge',
          {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
          },
          '-=0.6'
        );

      // Parallax mouse interaction on desktop
      const handleMouseMove = (e: MouseEvent) => {
        if (!heroRef.current) return;
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 20;
        const yPos = (clientY / window.innerHeight - 0.5) * 20;

        gsap.to('.hero-layer-bg', { x: -xPos * 0.5, y: -yPos * 0.5, duration: 1 });
        gsap.to(heroCardRef.current, { x: xPos, y: yPos, duration: 1.2 });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const featuredCandidate = INITIAL_CANDIDATES[0]; // Elena Rostova

  return (
    <div ref={heroRef} className="space-y-28 md:space-y-36 pb-16">
      {/* 1. HERO SECTION: Asymmetric, Editorial, Immersive */}
      <section className="relative min-h-[85vh] flex flex-col justify-center pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Column: Big Editorial Typography */}
          <div className="lg:col-span-7 space-y-8 z-10">
            {/* Tagline pill */}
            <div className="hero-fade inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-violet-200 text-xs text-violet-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
              <span className="font-mono tracking-wide uppercase font-semibold">
                PROJECTMATCH
              </span>
              <span className="text-ink-muted/60">•</span>
              <span className="text-ink-muted">AI Team Intelligence Platform</span>
            </div>

            {/* Editorial Headline */}
            <div className="space-y-3">
              <p className="hero-fade text-sm font-semibold tracking-wide text-violet-600">
                Welcome back, Dishaun
              </p>
              <h1
                ref={headlineRef}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[0.95] text-ink"
              >
                Build the team behind <br />
                <span className="text-gradient-purple">the breakthrough.</span>
              </h1>
              <p className="hero-fade text-lg md:text-xl text-ink-muted max-w-xl font-light leading-relaxed pt-2">
                AI-powered teammate discovery for hackathons, startups, research, and ambitious
                projects. Evaluate Team Chemistry, and assemble high-velocity squads in seconds.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="hero-fade flex flex-wrap items-center gap-4 pt-2">
              <Link href="/discover">
                <Button
                  size="lg"
                  variant="glow"
                  className="group px-8 py-4 text-base tracking-wide"
                >
                  <span>Find Your Squad</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/projects/new">
                <Button size="lg" variant="outline" className="px-7 py-4">
                  Create Project
                </Button>
              </Link>
            </div>

            {/* Micro proof badges */}
            <div className="hero-fade grid grid-cols-3 gap-6 pt-6 border-t border-ink-soft/[0.08] max-w-lg">
              <div>
                <p className="text-2xl font-bold font-mono text-ink tracking-tight">99.4%</p>
                <p className="text-xs text-ink-muted">Match Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-mono text-cyan-600 tracking-tight">&lt; 3 min</p>
                <p className="text-xs text-ink-muted">Squad Formation</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-mono text-violet-600 tracking-tight">4-Person</p>
                <p className="text-xs text-ink-muted">Optimal Velocity</p>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Layered 3D Card Stack Preview */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Ambient Background Glow */}
            <div className="hero-layer-bg absolute -inset-6 bg-gradient-to-tr from-violet-600/20 via-cyan-500/10 to-transparent blur-2xl rounded-3xl pointer-events-none" />

            {/* Floating Top Match Indicator */}
            <div className="floating-badge absolute -top-4 left-4 z-30 px-3.5 py-1.5 rounded-full glass-panel border border-emerald-200 text-emerald-700 text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              98% TEAM COMPATIBILITY
            </div>

            {/* Floating Bottom AI Strength Badge */}
            <div className="floating-badge absolute -bottom-4 right-4 z-30 px-4 py-2 rounded-2xl glass-panel border border-cyan-200 text-xs text-cyan-700 shadow-xl backdrop-blur-xl flex items-center gap-2 max-w-[240px]">
              <Cpu className="w-4 h-4 text-cyan-600 shrink-0" />
              <span className="truncate">Autonomous Agents & PyTorch Expert</span>
            </div>

            {/* Main Interactive Hero Candidate Card */}
            <div
              ref={heroCardRef}
              className="relative w-full max-w-[360px] aspect-[3/4.4] rounded-3xl overflow-hidden glass-card border border-white/20 shadow-2xl"
            >
              <Image
                src={featuredCandidate.avatar}
                alt={featuredCandidate.name}
                fill
                priority
                className="object-cover object-center brightness-95 contrast-105"
                sizes="(max-width: 768px) 100vw, 400px"
              />

              {/* Cinematic Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/60 to-transparent" />

              {/* Card Header Content */}
              <div className="absolute top-4 right-4 z-10">
                <Badge variant="role" className="bg-violet-950/80 border-violet-400/40 text-xs py-1">
                  {featuredCandidate.primaryRole}
                </Badge>
              </div>

              {/* Card Lower Details */}
              <div className="absolute bottom-0 inset-x-0 p-6 z-10 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      {featuredCandidate.name}
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 inline" />
                    </h3>
                    <p className="text-xs text-zinc-300 font-medium line-clamp-1">
                      {featuredCandidate.headline}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold font-mono text-cyan-300">98</span>
                    <span className="text-xs text-zinc-400 font-mono">%</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {featuredCandidate.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-white/10 text-zinc-200 border border-white/10"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>

                {/* Simulated Swipe Action Bar */}
                <div className="pt-3 grid grid-cols-2 gap-2">
                  <Link href="/discover" className="block">
                    <button className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-zinc-300 border border-white/10 transition-colors">
                      PASS (←)
                    </button>
                  </Link>
                  <Link href="/discover" className="block">
                    <button className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white shadow-lg shadow-violet-600/30 border border-violet-400/40 transition-colors">
                      INVITE (→)
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS: Visual Flow Timeline */}
      <section className="space-y-12">
        <div className="space-y-4 max-w-2xl">
          <Badge variant="outline" className="text-violet-700 border-violet-200 bg-violet-50">
            THE ARCHITECTURE
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
            From Idea to Shipped MVP <br />
            <span className="text-gradient-purple">in 6 Precise Steps.</span>
          </h2>
          <p className="text-ink-muted text-sm md:text-base leading-relaxed">
            Eliminate awkward hackathon team formation friction. Every candidate is ranked
            deterministically across skills, availability, and past achievements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Create Project Requirement',
              desc: 'Define domain weights (Hackathon, Startup, Research, Open Source), required skills, and sprint hours.',
              icon: Zap,
              color: 'text-amber-500',
            },
            {
              step: '02',
              title: 'Deterministic AI Matching',
              desc: 'Scored 0–100 algorithm calculates skill fit, availability coverage, and role diversity balance.',
              icon: Cpu,
              color: 'text-cyan-500',
            },
            {
              step: '03',
              title: 'Swipe & Discover Candidates',
              desc: '60fps tactile gesture deck. Drag right to Invite, left to Pass, or tap for full social & project dossiers.',
              icon: Compass,
              color: 'text-violet-500',
            },
            {
              step: '04',
              title: 'Squad Intelligence Engine',
              desc: 'Squad Intelligence analyzes team dynamics, identifies capability gaps, and recommends missing archetypes.',
              icon: Sparkles,
              color: 'text-pink-500',
            },
            {
              step: '05',
              title: 'Invitations & Locking',
              desc: 'Candidates receive invitations. When accepted, squad status automatically locks to Active.',
              icon: ShieldCheck,
              color: 'text-emerald-500',
            },
            {
              step: '06',
              title: 'Instant Chat & Sprint Launch',
              desc: 'Launch real-time collaboration channel with optimistic messaging, role badges, and sprint milestones.',
              icon: MessageSquare,
              color: 'text-indigo-500',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard
                key={item.step}
                variant="default"
                hoverEffect
                className="group border-ink-soft/[0.08] hover:border-violet-300/50 p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-ink-muted/70 group-hover:text-violet-600 transition-colors">
                      STEP {item.step}
                    </span>
                    <div className="p-2.5 rounded-xl bg-ink-soft/[0.04] border border-ink-soft/10 group-hover:scale-110 transition-transform">
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-ink tracking-tight">{item.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 3. AI MATCHING ENGINE SHOWCASE */}
      <section className="rounded-3xl glass-card border border-ink-soft/10 p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-300/15 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="outline" className="text-cyan-700 border-cyan-200 bg-cyan-50">
              DETERMINISTIC WEIGHTING
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Domain-Calibrated <br />
              <span className="text-gradient-cyan">Mathematical Matching.</span>
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Different team missions require radically different evaluation weights. Hackathons
              prioritize raw skill & sprint hours. Research prizes certifications and deep experience.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { domain: 'Hackathon', skill: '45%', avail: '35%', exp: '10%', other: '10%' },
                { domain: 'Startup', skill: '30%', avail: '20%', exp: '25%', other: '25%' },
                { domain: 'Research', skill: '35%', avail: '15%', exp: '25%', other: '25%' },
                { domain: 'Open Source', skill: '40%', avail: '25%', exp: '15%', other: '20%' },
              ].map((row) => (
                <div
                  key={row.domain}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/60 border border-ink-soft/[0.06] text-xs font-mono"
                >
                  <span className="font-bold text-ink">{row.domain}</span>
                  <div className="flex gap-3 text-ink-muted">
                    <span>Skill: <strong className="text-cyan-700">{row.skill}</strong></span>
                    <span>Avail: <strong className="text-violet-700">{row.avail}</strong></span>
                    <span>Exp: <strong className="text-emerald-700">{row.exp}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <GlassCard variant="elevated" className="border-cyan-200/60 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-ink-muted">Match Scoring Matrix</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                  REAL-TIME RANKED
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-muted">Capability Coverage</span>
                    <span className="font-mono text-cyan-700">96/100</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-ink-soft/[0.06] overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 w-[96%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-muted">Availability Commitment (35h/wk)</span>
                    <span className="font-mono text-violet-700">100/100</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-ink-soft/[0.06] overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 w-[100%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-muted">Experience & Track Record</span>
                    <span className="font-mono text-emerald-700">88/100</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-ink-soft/[0.06] overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 w-[88%]" />
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-violet-50 border border-violet-200 text-xs text-violet-800">
                💡 <strong>Squad Intelligence Insight:</strong> Candidate brings rare multimodal agent synthesis expertise with proven 1st place hackathon velocity.
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 4. SQUAD INTELLIGENCE & COLLABORATION PREVIEW */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <GlassCard variant="glow" className="space-y-6 p-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-violet-100 border border-violet-200 text-violet-600">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink">4-Person Squad Optimization</h3>
              <p className="text-xs text-ink-muted">Optimal team size for rapid zero-friction execution</p>
            </div>
          </div>
          <p className="text-xs text-ink-muted leading-relaxed">
            Squad engine continuously evaluates role diversity and penalizes redundant skill overlaps.
            Ensure you have Frontend, Backend/Distributed, AI, and Design leads locked in.
          </p>
          <div className="grid grid-cols-4 gap-2 pt-2">
            {INITIAL_CANDIDATES.slice(0, 4).map((m) => (
              <div key={m.id} className="text-center space-y-1">
                <div className="relative w-12 h-12 mx-auto rounded-full overflow-hidden border-2 border-violet-300">
                  <Image src={m.avatar} alt={m.name} fill className="object-cover" />
                </div>
                <p className="text-[10px] text-ink-muted font-medium truncate">{m.name.split(' ')[0]}</p>
                <span className="text-[9px] font-mono text-violet-600 block">{m.primaryRole}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard variant="glow" className="space-y-6 p-8 border-cyan-200/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-100 border border-cyan-200 text-cyan-600">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink">Instant Sprint Activation</h3>
              <p className="text-xs text-ink-muted">Squad launches trigger real-time chat & notifications</p>
            </div>
          </div>
          <p className="text-xs text-ink-muted leading-relaxed">
            When all 4 invitations are accepted, the squad launches into Active mode. Confetti
            celebration triggers, chat room is spawned, and the team starts building.
          </p>
          <div className="p-4 rounded-xl bg-white/70 border border-ink-soft/10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>SQUAD LAUNCHED • ALL 4 SLOTS LOCKED</span>
            </div>
            <p className="text-xs text-ink-muted italic">
              &quot;🎉 Squad formed. Start building.&quot;
            </p>
          </div>
        </GlassCard>
      </section>

      {/* 5. FINAL EDITORIAL CTA */}
      <section className="text-center space-y-8 py-16 relative">
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-ink leading-tight">
            YOUR DREAM TEAM <br />
            <span className="text-gradient-purple">IS ONE SWIPE AWAY.</span>
          </h2>
          <p className="text-ink-muted text-base md:text-lg max-w-xl mx-auto font-light">
            Stop building solo or guessing teammates. Assemble your high-performance squad right now.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/discover">
            <Button size="lg" variant="glow" className="px-10 py-4 text-base font-bold">
              LAUNCH DISCOVER DECK
            </Button>
          </Link>
          <Link href="/projects/new">
            <Button size="lg" variant="secondary" className="px-8 py-4">
              POST A PROJECT
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
