import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';
import { evaluateInvitation } from '@/lib/squadRules';
import { SquadInvitation } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { squadId, candidateId, roleOffered } = body;

    const squad = typeof squadId === 'string' ? serverState.getSquadById(squadId) : undefined;
    const candidate = typeof candidateId === 'string' ? serverState.getCandidateById(candidateId) : undefined;
    const existingInvitations = squad ? serverState.getInvitationsBySquad(squad.id) : [];
    const pendingForCandidate =
      typeof candidateId === 'string'
        ? existingInvitations.find((inv) => inv.candidateId === candidateId && inv.status === 'pending')
        : undefined;

    const evaluation = evaluateInvitation({
      squadId,
      candidateId,
      squad,
      candidate,
      pendingForCandidate,
    });

    if (!evaluation.ok) {
      return NextResponse.json(
        { success: false, error: evaluation.error },
        { status: evaluation.status }
      );
    }

    if (evaluation.kind === 'duplicate') {
      return NextResponse.json({
        success: true,
        message: 'Invitation already pending',
        data: evaluation.invitation,
      });
    }

    const newInvitation: SquadInvitation = {
      id: `inv-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      squadId,
      candidateId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      roleOffered: typeof roleOffered === 'string' && roleOffered.trim()
        ? roleOffered.trim()
        : candidate?.primaryRole,
    };

    serverState.addInvitation(newInvitation);

    serverState.addNotification({
      id: `notif-${Date.now()}`,
      userId: 'user-self',
      type: 'invitation',
      title: `Invited ${candidate?.name} to Squad`,
      body: `Invitation sent to ${candidate?.name} for ${newInvitation.roleOffered} role.`,
      read: false,
      createdAt: new Date().toISOString(),
      data: { squadId, candidateId },
    });

    return NextResponse.json({
      success: true,
      data: newInvitation,
    });
  } catch (error) {
    console.error('Invite API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send invitation' },
      { status: 500 }
    );
  }
}
