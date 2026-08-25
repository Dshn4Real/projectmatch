import { CandidateProfile, InvitationStatus, Squad, SquadInvitation } from '@/types';

/** Product constraint: a ProjectMatch squad is a 4-person unit. */
export const MAX_SQUAD_MEMBERS = 4;

export type ValidationFailure = {
  ok: false;
  error: string;
  status: number;
};

export type SquadCreateSuccess = {
  ok: true;
  uniqueMemberIds: string[];
};

/**
 * Normalize and validate member IDs for squad creation.
 * Preserves existing API error messages and the "user-self" auto-include rule.
 */
export function validateSquadCreation(input: {
  projectId: unknown;
  memberIds: unknown;
  candidateExists: (id: string) => boolean;
}): ValidationFailure | SquadCreateSuccess {
  const { projectId, memberIds } = input;

  if (!projectId || typeof projectId !== 'string') {
    return { ok: false, error: 'Project ID is required', status: 400 };
  }

  const rawMemberIds = Array.isArray(memberIds)
    ? memberIds.filter((id): id is string => typeof id === 'string')
    : [];
  const uniqueMemberIds = Array.from(new Set(rawMemberIds));

  if (rawMemberIds.length !== uniqueMemberIds.length) {
    return { ok: false, error: 'Duplicate member IDs are not allowed', status: 400 };
  }

  if (uniqueMemberIds.length > MAX_SQUAD_MEMBERS) {
    return { ok: false, error: 'A squad cannot exceed 4 members', status: 400 };
  }

  const missingId = uniqueMemberIds.find((id) => !input.candidateExists(id));
  if (missingId) {
    return { ok: false, error: `Candidate ID does not exist: ${missingId}`, status: 404 };
  }

  if (!uniqueMemberIds.includes('user-self')) {
    uniqueMemberIds.unshift('user-self');
  }

  if (uniqueMemberIds.length > MAX_SQUAD_MEMBERS) {
    return { ok: false, error: 'A squad cannot exceed 4 members', status: 400 };
  }

  return { ok: true, uniqueMemberIds };
}

export type InviteEvaluation =
  | ValidationFailure
  | { ok: true; kind: 'duplicate'; invitation: SquadInvitation }
  | { ok: true; kind: 'create' };

/**
 * Invitation workflow rules: required fields, capacity, membership, uniqueness of pending invites.
 */
export function evaluateInvitation(input: {
  squadId: unknown;
  candidateId: unknown;
  squad: Squad | undefined;
  candidate: CandidateProfile | undefined;
  pendingForCandidate: SquadInvitation | undefined;
}): InviteEvaluation {
  const { squadId, candidateId, squad, candidate, pendingForCandidate } = input;

  if (!squadId || !candidateId || typeof squadId !== 'string' || typeof candidateId !== 'string') {
    return { ok: false, error: 'squadId and candidateId are required', status: 400 };
  }

  if (!squad) {
    return { ok: false, error: 'Squad not found', status: 404 };
  }

  if (squad.memberIds.length >= MAX_SQUAD_MEMBERS) {
    return { ok: false, error: 'Squad is already full (maximum 4 members)', status: 400 };
  }

  if (squad.memberIds.includes(candidateId)) {
    return { ok: false, error: 'Candidate is already in the squad', status: 400 };
  }

  if (!candidate) {
    return { ok: false, error: 'Candidate does not exist', status: 404 };
  }

  if (pendingForCandidate) {
    return { ok: true, kind: 'duplicate', invitation: pendingForCandidate };
  }

  return { ok: true, kind: 'create' };
}

export type InviteResponseEvaluation =
  | ValidationFailure
  | { ok: true; action: Extract<InvitationStatus, 'accepted' | 'declined'> };

export function evaluateInvitationResponse(input: {
  invitationId: unknown;
  response: unknown;
  invitation: SquadInvitation | undefined;
  squad: Squad | undefined;
}): InviteResponseEvaluation {
  const { invitationId, response, invitation, squad } = input;

  if (
    !invitationId ||
    typeof invitationId !== 'string' ||
    !response ||
    (response !== 'accepted' && response !== 'declined')
  ) {
    return {
      ok: false,
      error: 'Valid invitationId and response (accepted/declined) are required',
      status: 400,
    };
  }

  if (!invitation) {
    return { ok: false, error: 'Invitation not found', status: 404 };
  }

  if (invitation.status !== 'pending') {
    return { ok: false, error: `Invitation is already ${invitation.status}`, status: 400 };
  }

  if (
    response === 'accepted' &&
    squad &&
    !squad.memberIds.includes(invitation.candidateId) &&
    squad.memberIds.length >= MAX_SQUAD_MEMBERS
  ) {
    return { ok: false, error: 'Squad is already full (maximum 4 members)', status: 400 };
  }

  return { ok: true, action: response };
}

export function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
}
