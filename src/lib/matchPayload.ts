import { ProjectDomain, ProjectRequirement } from '@/types';

const DOMAINS: ProjectDomain[] = ['Hackathon', 'Startup', 'Research', 'Open Source'];

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

/**
 * Validates match API payloads without changing the ranking algorithm.
 * Title remains the only required field (existing contract).
 */
export function parseMatchRequirement(
  body: unknown
): { ok: true; requirement: ProjectRequirement } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid project requirement payload' };
  }

  const raw = body as Record<string, unknown>;
  const title = asString(raw.title).trim();

  if (!title) {
    return { ok: false, error: 'Invalid project requirement payload' };
  }

  if (raw.requiredSkills !== undefined && !Array.isArray(raw.requiredSkills)) {
    return { ok: false, error: 'Invalid project requirement payload' };
  }

  const domain = DOMAINS.includes(raw.domain as ProjectDomain)
    ? (raw.domain as ProjectDomain)
    : 'Hackathon';

  const requirement: ProjectRequirement = {
    id: asString(raw.id, `req-${Date.now()}`),
    title,
    domain,
    description: asString(raw.description),
    requiredSkills: Array.isArray(raw.requiredSkills)
      ? raw.requiredSkills.filter((s): s is string => typeof s === 'string')
      : [],
    requiredAvailabilityHrs: asNumber(raw.requiredAvailabilityHrs, 0),
    minExperienceYears: asNumber(raw.minExperienceYears, 0),
    minPastProjects: asNumber(raw.minPastProjects, 0),
    preferredInterests: Array.isArray(raw.preferredInterests)
      ? raw.preferredInterests.filter((s): s is string => typeof s === 'string')
      : [],
    requiredCertifications: Array.isArray(raw.requiredCertifications)
      ? raw.requiredCertifications.filter((s): s is string => typeof s === 'string')
      : [],
  };

  return { ok: true, requirement };
}
