import { CandidateProfile, ProjectRequirement, SquadSynergyAnalysis } from '@/types';

export function analyzeSquadSynergy(
  members: CandidateProfile[],
  requirement?: ProjectRequirement | null
): SquadSynergyAnalysis {
  if (!members || members.length === 0) {
    return {
      skillCoverage: 0,
      skillGaps: requirement?.requiredSkills || ['Frontend', 'Backend', 'AI/ML', 'Design'],
      coveredSkills: [],
      roleDiversity: 0,
      availabilityCoverage: 0,
      experienceBalance: 0,
      duplicateRolePenalty: 0,
      readiness: 0,
      synergyBaseScore: 0,
      synergySummary: 'Squad is currently empty. Invite members to begin synergy calculation.',
      keyStrengths: ['Awaiting candidate invitations'],
      recommendation: 'Start by matching candidates with core technical and domain skills.',
    };
  }

  const reqSkills = requirement?.requiredSkills && requirement.requiredSkills.length > 0
    ? requirement.requiredSkills
    : ['React', 'TypeScript', 'Node.js', 'AI/LLM', 'System Design'];

  const allCandidateSkills = members.flatMap((m) => m.skills.map((s) => s.name.toLowerCase()));
  const coveredSkills: string[] = [];
  const skillGaps: string[] = [];

  for (const skill of reqSkills) {
    const sLower = skill.toLowerCase();
    const hasSkill = allCandidateSkills.some(
      (cs) => cs.includes(sLower) || sLower.includes(cs)
    );
    if (hasSkill) {
      coveredSkills.push(skill);
    } else {
      skillGaps.push(skill);
    }
  }

  const skillCoverage = Math.round((coveredSkills.length / Math.max(1, reqSkills.length)) * 100);

  // Role diversity & duplicate penalty
  const roles = members.map((m) => m.primaryRole);
  const uniqueRoles = new Set(roles);
  const duplicatesCount = roles.length - uniqueRoles.size;
  const duplicateRolePenalty = duplicatesCount * 12; // 12% penalty per redundant role
  const roleDiversity = Math.max(20, Math.min(100, Math.round((uniqueRoles.size / Math.max(1, roles.length)) * 100)));

  // Availability coverage
  const targetHrs = requirement?.requiredAvailabilityHrs || 30;
  const avgHrs = members.reduce((sum, m) => sum + m.availabilityHrs, 0) / members.length;
  const availabilityCoverage = Math.min(100, Math.round((avgHrs / targetHrs) * 100));

  // Experience balance
  const experiences = members.map((m) => m.experienceYears);
  const avgExp = experiences.reduce((a, b) => a + b, 0) / experiences.length;
  const experienceSpread = Math.max(...experiences) - Math.min(...experiences);
  // Ideal is mix of senior lead + fast executors
  const experienceBalance = Math.min(100, Math.max(40, Math.round(50 + avgExp * 8 - (experienceSpread > 7 ? 10 : 0))));

  // Squad size readiness multiplier
  const sizeFactor = members.length / 4; // Target team size 4
  const synergyBaseScore = Math.min(
    99,
    Math.max(
      35,
      Math.round(
        skillCoverage * 0.4 +
        roleDiversity * 0.25 +
        availabilityCoverage * 0.2 +
        experienceBalance * 0.15 -
        duplicateRolePenalty
      )
    )
  );

  // Readiness [0, 100]
  const readiness = Math.min(
    100,
    Math.max(
      15,
      Math.round(synergyBaseScore * 0.7 + (sizeFactor >= 1 ? 30 : sizeFactor * 25))
    )
  );

  // Key Strengths
  const keyStrengths: string[] = [];
  if (skillCoverage >= 80) {
    keyStrengths.push('Comprehensive full-stack & domain skill coverage');
  } else if (skillCoverage >= 50) {
    keyStrengths.push(`Solid core stack coverage (${coveredSkills.slice(0, 3).join(', ')})`);
  }

  if (uniqueRoles.size >= 3) {
    keyStrengths.push(`Cross-functional team dynamic (${Array.from(uniqueRoles).slice(0, 3).join(' + ')})`);
  }

  if (avgHrs >= 25) {
    keyStrengths.push(`High combined sprint capacity (~${Math.round(avgHrs * members.length)} hours/wk total)`);
  }

  const hackathonWinners = members.filter((m) => m.achievements.some((a) => a.toLowerCase().includes('hackathon') || a.toLowerCase().includes('winner') || a.toLowerCase().includes('1st')));
  if (hackathonWinners.length > 0) {
    keyStrengths.push(`${hackathonWinners.length} battle-tested competition winner${hackathonWinners.length > 1 ? 's' : ''}`);
  }

  if (keyStrengths.length === 0) {
    keyStrengths.push('Complementary builder skill sets ready to ship fast');
  }

  // Recommendation
  let recommendation = '';
  if (members.length < 4) {
    if (skillGaps.length > 0) {
      recommendation = `Target candidate with ${skillGaps.slice(0, 2).join(' & ')} expertise to achieve complete stack readiness.`;
    } else {
      recommendation = `Invite ${4 - members.length} more specialist${4 - members.length > 1 ? 's' : ''} to reach full 4-person squad velocity.`;
    }
  } else if (skillGaps.length > 0) {
    recommendation = `Squad is full. Note potential gap in ${skillGaps.join(', ')}; consider leveraging AI copilot or external APIs.`;
  } else {
    recommendation = 'Squad is balanced, fully stacked, and ready for launch!';
  }

  // Summary
  const synergySummary = `Team features ${members.length} builder${members.length > 1 ? 's' : ''} spanning ${uniqueRoles.size} distinct discipline${uniqueRoles.size > 1 ? 's' : ''}. With ${skillCoverage}% stack alignment and ${availabilityCoverage}% availability index, this squad is primed for high execution speed.`;

  return {
    skillCoverage,
    skillGaps,
    coveredSkills,
    roleDiversity,
    availabilityCoverage,
    experienceBalance,
    duplicateRolePenalty,
    readiness,
    synergyBaseScore,
    synergySummary,
    keyStrengths,
    recommendation,
  };
}
