import { CandidateProfile, MatchScoreBreakdown, ProjectDomain, ProjectRequirement } from '@/types';

interface DomainWeights {
  skill: number;
  availability: number;
  experience: number;
  certification: number;
  interest: number;
}

/**
 * Domain-specific scoring weights. Hackathon scoring favors skills + availability;
 * Startup/Research shift more weight onto experience and certifications.
 * Weights always sum to 1.0 so overallScore stays comparable across domains.
 */
const DOMAIN_WEIGHTS: Record<ProjectDomain, DomainWeights> = {
  Hackathon: {
    skill: 0.45,
    availability: 0.35,
    experience: 0.10,
    certification: 0.05,
    interest: 0.05,
  },
  Startup: {
    skill: 0.30,
    availability: 0.20,
    experience: 0.25,
    certification: 0.15,
    interest: 0.10,
  },
  Research: {
    skill: 0.35,
    availability: 0.15,
    experience: 0.25,
    certification: 0.15,
    interest: 0.10,
  },
  'Open Source': {
    skill: 0.40,
    availability: 0.25,
    experience: 0.15,
    certification: 0.10,
    interest: 0.10,
  },
};

export function calculateSkillScore(candidateSkills: CandidateProfile['skills'], requiredSkills: string[]): { score: number; matchedSkills: string[] } {
  if (!requiredSkills || requiredSkills.length === 0) {
    return { score: 85, matchedSkills: [] };
  }

  const levelMultiplier: Record<string, number> = {
    Expert: 1.0,
    Advanced: 0.9,
    Intermediate: 0.75,
    Beginner: 0.5,
  };

  const matchedSkills: string[] = [];
  let totalSkillPoints = 0;

  for (const req of requiredSkills) {
    const reqLower = req.toLowerCase().trim();
    const foundSkill = candidateSkills.find(
      (s) => s.name.toLowerCase().trim() === reqLower ||
             s.name.toLowerCase().includes(reqLower) ||
             reqLower.includes(s.name.toLowerCase())
    );

    if (foundSkill) {
      const mult = levelMultiplier[foundSkill.level] || 0.75;
      totalSkillPoints += mult;
      matchedSkills.push(foundSkill.name);
    }
  }

  const ratio = totalSkillPoints / requiredSkills.length;
  // Scale to 0-100 with minimum floor if some match
  const score = Math.min(100, Math.round(ratio * 100));
  return { score, matchedSkills };
}

export function calculateAvailabilityScore(candidateHrs: number, requiredHrs: number): number {
  if (!requiredHrs || requiredHrs <= 0) return 90;
  if (candidateHrs >= requiredHrs) return 100;
  const ratio = candidateHrs / requiredHrs;
  return Math.min(100, Math.max(20, Math.round(ratio * 100)));
}

export function calculateExperienceScore(
  candExp: number,
  candProjects: number,
  minExp: number,
  minProjects: number
): number {
  const expRatio = minExp > 0 ? Math.min(1.5, candExp / minExp) : 1.0;
  const projRatio = minProjects > 0 ? Math.min(1.5, candProjects / minProjects) : 1.0;

  const combined = (expRatio * 0.6 + projRatio * 0.4);
  const score = Math.min(100, Math.round((combined / 1.2) * 100));
  return Math.max(30, score);
}

export function calculateCertificationScore(candidateCerts: string[], requiredCerts: string[]): number {
  if (!requiredCerts || requiredCerts.length === 0) {
    return candidateCerts && candidateCerts.length > 0 ? 90 : 75;
  }
  if (!candidateCerts || candidateCerts.length === 0) return 30;

  const matched = requiredCerts.filter((rc) =>
    candidateCerts.some((cc) => cc.toLowerCase().includes(rc.toLowerCase()) || rc.toLowerCase().includes(cc.toLowerCase()))
  );

  const ratio = matched.length / requiredCerts.length;
  return Math.min(100, Math.max(35, Math.round(ratio * 100)));
}

export function calculateInterestScore(candidateInterests: string[], preferredInterests: string[]): number {
  if (!preferredInterests || preferredInterests.length === 0) {
    return candidateInterests && candidateInterests.length > 0 ? 85 : 70;
  }
  if (!candidateInterests || candidateInterests.length === 0) return 40;

  const matched = preferredInterests.filter((pi) =>
    candidateInterests.some((ci) => ci.toLowerCase().includes(pi.toLowerCase()) || pi.toLowerCase().includes(ci.toLowerCase()))
  );

  const ratio = matched.length / preferredInterests.length;
  return Math.min(100, Math.max(30, Math.round(ratio * 100)));
}

export function evaluateCandidateMatch(
  candidate: CandidateProfile,
  requirement: ProjectRequirement
): MatchScoreBreakdown {
  const domain = requirement.domain || 'Hackathon';
  const weights = DOMAIN_WEIGHTS[domain] || DOMAIN_WEIGHTS.Hackathon;

  const { score: skillScore, matchedSkills } = calculateSkillScore(candidate.skills, requirement.requiredSkills);
  const availabilityScore = calculateAvailabilityScore(candidate.availabilityHrs, requirement.requiredAvailabilityHrs);
  const experienceScore = calculateExperienceScore(
    candidate.experienceYears,
    candidate.pastProjectCount,
    requirement.minExperienceYears,
    requirement.minPastProjects
  );
  const certificationScore = calculateCertificationScore(candidate.certifications, requirement.requiredCertifications);
  const interestScore = calculateInterestScore(candidate.interests, requirement.preferredInterests);

  const rawWeightedScore =
    skillScore * weights.skill +
    availabilityScore * weights.availability +
    experienceScore * weights.experience +
    certificationScore * weights.certification +
    interestScore * weights.interest;

  // Normalize to 30–99 so weak matches still appear usable in the swipe deck
  // and perfect matches never display as an unbelievable 100.
  const normalizedOverall = Math.min(99, Math.max(30, Math.round(rawWeightedScore)));

  // Generate whyMatched insights
  const whyMatched: string[] = [];
  if (matchedSkills.length > 0) {
    whyMatched.push(`Covers ${matchedSkills.length} key skill${matchedSkills.length > 1 ? 's' : ''}: ${matchedSkills.slice(0, 3).join(', ')}`);
  }
  if (candidate.availabilityHrs >= requirement.requiredAvailabilityHrs) {
    whyMatched.push(`Strong commitment (${candidate.availabilityHrs}h/wk matches requirement)`);
  }
  if (candidate.experienceYears >= requirement.minExperienceYears) {
    whyMatched.push(`${candidate.experienceYears}+ years experience with ${candidate.pastProjectCount} shipped projects`);
  }
  if (candidate.achievements && candidate.achievements.length > 0) {
    whyMatched.push(`Notable: ${candidate.achievements[0]}`);
  }
  if (whyMatched.length === 0) {
    whyMatched.push(`High synergy for ${domain} team dynamics`);
  }

  return {
    overallScore: normalizedOverall,
    skillScore,
    availabilityScore,
    experienceScore,
    certificationScore,
    interestScore,
    whyMatched,
  };
}

export function rankCandidatesForProject(
  candidates: CandidateProfile[],
  requirement: ProjectRequirement
): (CandidateProfile & { matchBreakdown: MatchScoreBreakdown; matchScore: number })[] {
  return candidates
    .map((candidate) => {
      const matchBreakdown = evaluateCandidateMatch(candidate, requirement);
      return {
        ...candidate,
        matchScore: matchBreakdown.overallScore,
        matchBreakdown,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
