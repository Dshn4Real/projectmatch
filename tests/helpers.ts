import { CandidateProfile, ProjectRequirement, Squad, SquadInvitation } from '@/types';

export function makeCandidate(overrides: Partial<CandidateProfile> = {}): CandidateProfile {
  return {
    id: 'cand-test',
    name: 'Test Builder',
    avatar: '/avatars/test.png',
    primaryRole: 'Frontend',
    headline: 'Test headline',
    bio: 'Test bio',
    location: 'Remote',
    skills: [{ name: 'React', level: 'Advanced', category: 'Frontend' }],
    availabilityHrs: 30,
    experienceYears: 4,
    pastProjectCount: 6,
    interests: ['Hackathons'],
    certifications: [],
    projects: [],
    achievements: [],
    education: { degree: 'B.S.', institution: 'Test U', year: '2024' },
    socialLinks: {},
    ...overrides,
  };
}

export function makeRequirement(overrides: Partial<ProjectRequirement> = {}): ProjectRequirement {
  return {
    id: 'proj-test',
    title: 'Test Project',
    domain: 'Hackathon',
    description: 'Ship a demo',
    requiredSkills: ['React', 'TypeScript'],
    requiredAvailabilityHrs: 20,
    minExperienceYears: 2,
    minPastProjects: 2,
    preferredInterests: ['Hackathons'],
    requiredCertifications: [],
    ...overrides,
  };
}

export function makeSquad(overrides: Partial<Squad> = {}): Squad {
  return {
    id: 'squad-test',
    projectId: 'proj-test',
    memberIds: ['user-self'],
    status: 'pending',
    createdAt: new Date().toISOString(),
    customName: 'Test Squad',
    ...overrides,
  };
}

export function makeInvitation(overrides: Partial<SquadInvitation> = {}): SquadInvitation {
  return {
    id: 'inv-test',
    squadId: 'squad-test',
    candidateId: 'cand-1',
    status: 'pending',
    createdAt: new Date().toISOString(),
    roleOffered: 'Frontend',
    ...overrides,
  };
}
