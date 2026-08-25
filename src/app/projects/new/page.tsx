'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/components/app/StoreProvider';
import { ProjectDomain, ProjectRequirement } from '@/types';
import { GlassCard } from '@/components/app/GlassCard';
import { Badge } from '@/components/app/Badge';
import { Button } from '@/components/app/Button';
import { Sparkles, X } from 'lucide-react';

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject } = useStore();

  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState<ProjectDomain>('Hackathon');
  const [description, setDescription] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<string[]>([
    'React',
    'TypeScript',
    'AI/LLM',
    'Tailwind CSS',
  ]);
  const [availabilityHrs, setAvailabilityHrs] = useState(30);
  const [minExp, setMinExp] = useState(3);
  const [minPastProjects, setMinPastProjects] = useState(5);
  const [interestInput, setInterestInput] = useState('');
  const [preferredInterests, setPreferredInterests] = useState<string[]>([
    'Autonomous Agents',
    'Rapid Prototyping',
  ]);

  const handleAddSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (trimmed && !requiredSkills.includes(trimmed)) {
      setRequiredSkills([...requiredSkills, trimmed]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setRequiredSkills(requiredSkills.filter((s) => s !== skill));
  };

  const handleAddInterest = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    const trimmed = interestInput.trim();
    if (trimmed && !preferredInterests.includes(trimmed)) {
      setPreferredInterests([...preferredInterests, trimmed]);
      setInterestInput('');
    }
  };

  const handleRemoveInterest = (interest: string) => {
    setPreferredInterests(preferredInterests.filter((i) => i !== interest));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill out the project title and description.');
      return;
    }

    const newProj = createProject({
      title: title.trim(),
      domain,
      description: description.trim(),
      requiredSkills,
      requiredAvailabilityHrs: availabilityHrs,
      minExperienceYears: minExp,
      minPastProjects,
      preferredInterests,
      requiredCertifications: [],
    });

    router.push('/discover');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="space-y-2 border-b border-ink-soft/[0.08] pb-6">
        <Badge variant="outline" className="text-cyan-700 border-cyan-200 bg-cyan-50">
          CREATION ENGINE
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
          Create Project Requirement
        </h1>
        <p className="text-sm text-ink-muted">
          Our mathematical match engine will rank candidates based on your domain-specific weights.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <GlassCard variant="elevated" className="p-6 sm:p-8 space-y-6 border-ink-soft/10">
          {/* Domain Selection Tabs */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold block">
              1. Select Project Domain & Evaluation Weights
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(['Hackathon', 'Startup', 'Research', 'Open Source'] as ProjectDomain[]).map(
                (d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={domain === d}
                    onClick={() => setDomain(d)}
                    className={`p-3.5 rounded-2xl border text-xs font-mono font-bold transition-all ${
                      domain === d
                        ? 'border-violet-400 bg-violet-50 text-violet-700 shadow-sm'
                        : 'border-ink-soft/10 bg-white/50 text-ink-muted hover:text-ink hover:bg-white'
                    }`}
                  >
                    {d}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Title & Description */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="project-title" className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold block">
                2. Project Title
              </label>
              <input
                id="project-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. NeuroFlow: Autonomous Swarm Workspace"
                required
                className="w-full bg-white border border-ink-soft/10 rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-violet-400 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="project-description" className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold block">
                3. Technical Vision & Description
              </label>
              <textarea
                id="project-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe your MVP goal, technical challenges, and what kind of team dynamic you are forming..."
                required
                className="w-full bg-white border border-ink-soft/10 rounded-2xl p-4 text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-violet-400 transition-colors"
              />
            </div>
          </div>

          {/* Required Skills Chips */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold block">
              4. Required Tech Stack & Frameworks
            </label>
            <div className="flex gap-2">
              <input
                id="skill-input"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleAddSkill}
                aria-label="Add required skill"
                placeholder="Type skill & press enter (e.g. PyTorch, Rust, Go)..."
                className="flex-1 bg-white border border-ink-soft/10 rounded-2xl px-4 py-2.5 text-xs text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-violet-400"
              />
              <Button type="button" variant="secondary" size="sm" onClick={handleAddSkill}>
                Add Skill
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {requiredSkills.map((sk) => (
                <span
                  key={sk}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono bg-violet-50 border border-violet-200 text-violet-700"
                >
                  {sk}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(sk)}
                    aria-label={`Remove skill ${sk}`}
                    className="hover:text-rose-500 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Availability & Experience Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-ink-muted">Availability Commitment:</span>
                <span className="text-cyan-700 font-bold">{availabilityHrs} hrs / week</span>
              </div>
              <input
                id="availability-hrs"
                type="range"
                min={10}
                max={50}
                step={5}
                value={availabilityHrs}
                onChange={(e) => setAvailabilityHrs(Number(e.target.value))}
                aria-label="Required availability hours per week"
                className="w-full accent-violet-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-ink-muted">Min Experience Level:</span>
                <span className="text-emerald-700 font-bold">{minExp}+ Years</span>
              </div>
              <input
                id="min-experience"
                type="range"
                min={1}
                max={10}
                step={1}
                value={minExp}
                onChange={(e) => setMinExp(Number(e.target.value))}
                aria-label="Minimum years of experience"
                className="w-full accent-cyan-500"
              />
            </div>
          </div>

          {/* Preferred Interests */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-ink-muted font-bold block">
              5. Preferred Domains & Interests
            </label>
            <div className="flex gap-2">
              <input
                id="interest-input"
                type="text"
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyDown={handleAddInterest}
                aria-label="Add preferred interest"
                placeholder="e.g. Autonomous Agents, Open Source..."
                className="flex-1 bg-white border border-ink-soft/10 rounded-2xl px-4 py-2.5 text-xs text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-violet-400"
              />
              <Button type="button" variant="secondary" size="sm" onClick={handleAddInterest}>
                Add
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {preferredInterests.map((intr) => (
                <span
                  key={intr}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono bg-ink-soft/[0.04] border border-ink-soft/10 text-ink-muted"
                >
                  {intr}
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(intr)}
                    aria-label={`Remove interest ${intr}`}
                    className="hover:text-rose-500 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-ink-soft/[0.08] flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="px-6"
            >
              Cancel
            </Button>
            <Button type="submit" variant="glow" size="lg" className="px-8 gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Initialize Matching & Discover</span>
            </Button>
          </div>
        </GlassCard>
      </form>
    </div>
  );
}
