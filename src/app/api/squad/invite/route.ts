import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';
import { SquadInvitation } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { squadId, candidateId, roleOffered } = body;

    if (!squadId || !candidateId) {
      return NextResponse.json(
        { success: false, error: 'squadId and candidateId are required' },
        { status: 400 }
      );
    }

    const squad = serverState.getSquadById(squadId);
    if (!squad) {
      return NextResponse.json(
        { success: false, error: 'Squad not found' },
        { status: 404 }
      );
    }

    if (squad.memberIds.length >= 4) {
      return NextResponse.json(
        { success: false, error: 'Squad is already full (maximum 4 members)' },
        { status: 400 }
      );
    }

    if (squad.memberIds.includes(candidateId)) {
      return NextResponse.json(
        { success: false, error: 'Candidate is already in the squad' },
        { status: 400 }
      );
    }

    const candidate = serverState.getCandidateById(candidateId);
    if (!candidate) {
      return NextResponse.json(
        { success: false, error: 'Candidate does not exist' },
        { status: 404 }
      );
    }

    // Check existing pending invitation
    const existingInvitations = serverState.getInvitationsBySquad(squadId);
    const existing = existingInvitations.find(
      (inv) => inv.candidateId === candidateId && inv.status === 'pending'
    );
    if (existing) {
      return NextResponse.json({
        success: true,
        message: 'Invitation already pending',
        data: existing,
      });
    }

    const newInvitation: SquadInvitation = {
      id: `inv-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      squadId,
      candidateId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      roleOffered: roleOffered || candidate.primaryRole,
    };

    serverState.addInvitation(newInvitation);

    // Create notification
    serverState.addNotification({
      id: `notif-${Date.now()}`,
      userId: 'user-self',
      type: 'invitation',
      title: `Invited ${candidate.name} to Squad`,
      body: `Invitation sent to ${candidate.name} for ${newInvitation.roleOffered} role.`,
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
