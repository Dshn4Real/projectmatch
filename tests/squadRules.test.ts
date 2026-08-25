import { describe, expect, it } from 'vitest';
import {
  evaluateInvitation,
  evaluateInvitationResponse,
  MAX_SQUAD_MEMBERS,
  validateSquadCreation,
} from '@/lib/squadRules';
import { makeCandidate, makeInvitation, makeSquad } from './helpers';

const knownIds = new Set(['user-self', 'cand-1', 'cand-2', 'cand-3', 'cand-4']);
const exists = (id: string) => knownIds.has(id);

describe('squad creation validation', () => {
  it('requires a project id', () => {
    const result = validateSquadCreation({ projectId: '', memberIds: [], candidateExists: exists });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.status).toBe(400);
  });

  it('rejects a squad that would exceed max members', () => {
    const result = validateSquadCreation({
      projectId: 'proj-1',
      memberIds: ['user-self', 'cand-1', 'cand-2', 'cand-3', 'cand-4'],
      candidateExists: exists,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toMatch(/cannot exceed 4 members/i);
    }
  });

  it('rejects duplicate member IDs', () => {
    const result = validateSquadCreation({
      projectId: 'proj-1',
      memberIds: ['cand-1', 'cand-1'],
      candidateExists: exists,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/duplicate/i);
  });

  it('auto-includes the current user without exceeding capacity', () => {
    const result = validateSquadCreation({
      projectId: 'proj-1',
      memberIds: ['cand-1', 'cand-2'],
      candidateExists: exists,
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.uniqueMemberIds[0]).toBe('user-self');
      expect(result.uniqueMemberIds).toHaveLength(3);
      expect(result.uniqueMemberIds.length).toBeLessThanOrEqual(MAX_SQUAD_MEMBERS);
    }
  });
});

describe('invitation workflow', () => {
  it('prevents duplicate pending invitations', () => {
    const existing = makeInvitation({ candidateId: 'cand-1', status: 'pending' });
    const result = evaluateInvitation({
      squadId: 'squad-test',
      candidateId: 'cand-1',
      squad: makeSquad(),
      candidate: makeCandidate({ id: 'cand-1' }),
      pendingForCandidate: existing,
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.kind).toBe('duplicate');
      if (result.kind === 'duplicate') {
        expect(result.invitation.id).toBe(existing.id);
      }
    }
  });

  it('blocks invites once the squad is full', () => {
    const result = evaluateInvitation({
      squadId: 'squad-test',
      candidateId: 'cand-1',
      squad: makeSquad({ memberIds: ['user-self', 'a', 'b', 'c'] }),
      candidate: makeCandidate({ id: 'cand-1' }),
      pendingForCandidate: undefined,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/already full/i);
  });

  it('allows a first invite for an eligible candidate', () => {
    const result = evaluateInvitation({
      squadId: 'squad-test',
      candidateId: 'cand-1',
      squad: makeSquad(),
      candidate: makeCandidate({ id: 'cand-1' }),
      pendingForCandidate: undefined,
    });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.kind).toBe('create');
  });

  it('rejects a second accept when the squad is already at capacity', () => {
    const result = evaluateInvitationResponse({
      invitationId: 'inv-test',
      response: 'accepted',
      invitation: makeInvitation({ candidateId: 'cand-99' }),
      squad: makeSquad({ memberIds: ['user-self', 'a', 'b', 'c'] }),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/already full/i);
  });

  it('rejects responding to an invitation that is no longer pending', () => {
    const result = evaluateInvitationResponse({
      invitationId: 'inv-test',
      response: 'accepted',
      invitation: makeInvitation({ status: 'declined' }),
      squad: makeSquad(),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/already declined/i);
  });
});
