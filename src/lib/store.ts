import {
  CandidateProfile,
  ChatMessage,
  Notification,
  ProjectRequirement,
  Squad,
  SquadInvitation,
} from '@/types';
import { INITIAL_CANDIDATES, INITIAL_PROJECT, DEMO_PROJECTS } from './mockData';

export const CURRENT_USER: CandidateProfile = {
  id: 'user-self',
  name: 'Dishaun Jose',
  avatar: '/avatar/Screenshot 2026-08-25 131730.png',
  primaryRole: 'Frontend',
  headline: 'CSE Student',
  bio: 'CSE student building full-stack, AI-powered products. Exploring React and Python to ship fast, thoughtful prototypes with real teams.',
  location: 'Remote',
  skills: [
    { name: 'React', level: 'Advanced', category: 'Frontend' },
    { name: 'AI', level: 'Intermediate', category: 'AI/ML' },
    { name: 'Python', level: 'Advanced', category: 'AI/ML' },
    { name: 'Full Stack Development', level: 'Intermediate', category: 'General' },
  ],
  availabilityHrs: 20,
  experienceYears: 1,
  pastProjectCount: 3,
  interests: ['AI/ML', 'Full Stack Development', 'Open Source'],
  certifications: [],
  projects: [
    {
      title: 'ProjectMatch',
      description: 'AI-powered team formation platform for hackathons, startups, and research.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Gemini AI'],
      role: 'Builder',
      stars: 480,
    },
  ],
  achievements: [
    '1st Place @ Prompt Wars Hackathon 2026',
  ],
  education: {
    degree: 'B.S. in Computer Science & Engineering (In Progress)',
    institution: 'CSE Program',
    year: '2027',
  },
  socialLinks: {
    github: 'https://github.com/dishaunjose-demo',
    linkedin: 'https://linkedin.com/in/dishaunjose-demo',
  },
};

export const INITIAL_SQUADS: Squad[] = [
  {
    id: 'squad-neuroflow',
    projectId: 'proj-1',
    memberIds: ['user-self', 'cand-1', 'cand-2'],
    status: 'pending',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    customName: 'NeuroFlow Core Vanguard',
  },
];

export const INITIAL_INVITATIONS: SquadInvitation[] = [
  {
    id: 'inv-1',
    squadId: 'squad-neuroflow',
    candidateId: 'cand-1',
    status: 'accepted',
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    roleOffered: 'ML/AI Lead',
  },
  {
    id: 'inv-2',
    squadId: 'squad-neuroflow',
    candidateId: 'cand-2',
    status: 'accepted',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    roleOffered: 'Frontend & Motion Specialist',
  },
  {
    id: 'inv-3',
    squadId: 'squad-neuroflow',
    candidateId: 'cand-3',
    status: 'pending',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    roleOffered: 'Distributed Systems Architect',
  },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-sys-1',
    squadId: 'squad-neuroflow',
    senderId: 'system',
    message: '🎉 Squad initialized for NeuroFlow: Autonomous Swarm Workspace.',
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    isSystem: true,
  },
  {
    id: 'msg-1',
    squadId: 'squad-neuroflow',
    senderId: 'cand-1',
    message: 'Hey team! Super excited to build out the agent orchestration pipeline. I have a multi-agent memory prototype we can plug in right away.',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'msg-2',
    squadId: 'squad-neuroflow',
    senderId: 'cand-2',
    message: 'Awesome Elena! I have already started scaffolding the cinematic UI components and gesture deck. Let’s make this demo unforgettable.',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'msg-3',
    squadId: 'squad-neuroflow',
    senderId: 'user-self',
    message: 'Let’s lock in our 4th builder and finalize the architecture sprint kickoff!',
    createdAt: new Date(Date.now() - 1200000).toISOString(),
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-self',
    type: 'accepted',
    title: 'Elena Rostova accepted your squad invitation',
    body: 'Elena has joined the NeuroFlow squad as ML/AI Lead with 35h/wk availability.',
    read: false,
    createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    data: { squadId: 'squad-neuroflow', candidateId: 'cand-1' },
  },
  {
    id: 'notif-2',
    userId: 'user-self',
    type: 'accepted',
    title: 'Marcus Vance joined NeuroFlow',
    body: 'Marcus accepted your invitation for Frontend & Creative Tech Lead.',
    read: false,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    data: { squadId: 'squad-neuroflow', candidateId: 'cand-2' },
  },
  {
    id: 'notif-3',
    userId: 'user-self',
    type: 'system',
    title: 'AI Match Engine Refreshed',
    body: '12 new high-affinity candidates matched for your active Hackathon requirements.',
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

// Helper functions for localStorage persistence
const STORAGE_KEYS = {
  PROJECTS: 'pm_projects',
  ACTIVE_PROJECT_ID: 'pm_active_project_id',
  SQUADS: 'pm_squads',
  INVITATIONS: 'pm_invitations',
  MESSAGES: 'pm_messages',
  NOTIFICATIONS: 'pm_notifications',
  PASSED_CANDIDATES: 'pm_passed_candidates',
};

export function getStoredData<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setStoredData<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
}
