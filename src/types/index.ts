export type ProjectDomain = 'Hackathon' | 'Startup' | 'Research' | 'Open Source';

export interface SkillItem {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category?: 'Frontend' | 'Backend' | 'AI/ML' | 'Cloud/DevOps' | 'Design' | 'Mobile' | 'Security' | 'General';
}

export interface CandidateProject {
  title: string;
  description: string;
  tech: string[];
  role?: string;
  link?: string;
  stars?: number;
}

export interface CandidateEducation {
  degree: string;
  institution: string;
  year: string;
}

export interface CandidateSocialLinks {
  github?: string;
  linkedin?: string;
  portfolio?: string;
  twitter?: string;
}

export interface MatchScoreBreakdown {
  overallScore: number; // Normalized 30-99
  skillScore: number; // 0-100
  availabilityScore: number; // 0-100
  experienceScore: number; // 0-100
  certificationScore: number; // 0-100
  interestScore: number; // 0-100
  whyMatched: string[];
}

export interface CandidateProfile {
  id: string;
  name: string;
  avatar: string;
  primaryRole:
    | 'Frontend'
    | 'Backend'
    | 'ML/AI'
    | 'Data'
    | 'UI/UX'
    | 'Mobile'
    | 'DevOps'
    | 'Cybersecurity'
    | 'Product'
    | 'System Architect';
  headline: string;
  bio: string;
  location: string;
  skills: SkillItem[];
  availabilityHrs: number;
  experienceYears: number;
  pastProjectCount: number;
  interests: string[];
  certifications: string[];
  projects: CandidateProject[];
  achievements: string[];
  education: CandidateEducation;
  socialLinks: CandidateSocialLinks;
  matchScore?: number;
  matchBreakdown?: MatchScoreBreakdown;
}

export interface ProjectRequirement {
  id: string;
  title: string;
  domain: ProjectDomain;
  description: string;
  requiredSkills: string[];
  requiredAvailabilityHrs: number;
  minExperienceYears: number;
  minPastProjects: number;
  preferredInterests: string[];
  requiredCertifications: string[];
  createdAt?: string;
  status?: 'draft' | 'recruiting' | 'active' | 'completed';
}

export type SquadStatus = 'pending' | 'active' | 'completed';

export interface Squad {
  id: string;
  projectId: string;
  memberIds: string[];
  status: SquadStatus;
  createdAt: string;
  launchedAt?: string;
  customName?: string;
}

export type InvitationStatus = 'pending' | 'accepted' | 'declined';

export interface SquadInvitation {
  id: string;
  squadId: string;
  candidateId: string;
  status: InvitationStatus;
  createdAt: string;
  roleOffered?: string;
}

export interface SquadSynergyAnalysis {
  skillCoverage: number; // 0-100
  skillGaps: string[];
  coveredSkills: string[];
  roleDiversity: number; // 0-100
  availabilityCoverage: number; // 0-100
  experienceBalance: number; // 0-100
  duplicateRolePenalty: number;
  readiness: number; // 0-100
  synergyBaseScore: number; // 0-100
  synergySummary: string;
  keyStrengths: string[];
  recommendation: string;
}

export interface ChatMessage {
  id: string;
  squadId: string;
  senderId: string;
  message: string;
  createdAt: string;
  isSystem?: boolean;
}

export type NotificationType = 'invitation' | 'accepted' | 'squad_formed' | 'system';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  data?: {
    squadId?: string;
    candidateId?: string;
    projectId?: string;
  };
}
