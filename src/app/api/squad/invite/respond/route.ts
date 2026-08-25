import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';
import { evaluateInvitationResponse } from '@/lib/squadRules';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { invitationId, response: userAction } = body;

    const invitation =
      typeof invitationId === 'string' ? serverState.getInvitationById(invitationId) : undefined;
    const squad = invitation ? serverState.getSquadById(invitation.squadId) : undefined;

    const evaluation = evaluateInvitationResponse({
      invitationId,
      response: userAction,
      invitation,
      squad,
    });

    if (!evaluation.ok) {
      return NextResponse.json(
        { success: false, error: evaluation.error },
        { status: evaluation.status }
      );
    }

    if (!invitation) {
      return NextResponse.json(
        { success: false, error: 'Invitation not found' },
        { status: 404 }
      );
    }

    invitation.status = evaluation.action;
    serverState.updateInvitation(invitation);

    const currentSquad = serverState.getSquadById(invitation.squadId);
    const candidate = serverState.getCandidateById(invitation.candidateId);

    if (currentSquad && evaluation.action === 'accepted') {
      if (!currentSquad.memberIds.includes(invitation.candidateId)) {
        currentSquad.memberIds.push(invitation.candidateId);
      }

      // Check if squad is now full or all pending invitations accepted
      const squadInvs = serverState.getInvitationsBySquad(currentSquad.id);
      const pendingCount = squadInvs.filter((i) => i.status === 'pending').length;

      if (currentSquad.memberIds.length >= 4 || (currentSquad.memberIds.length >= 2 && pendingCount === 0)) {
        currentSquad.status = 'active';
      }
      serverState.updateSquad(currentSquad);

      // Create notification
      serverState.addNotification({
        id: `notif-${Date.now()}`,
        userId: 'user-self',
        type: 'accepted',
        title: `${candidate?.name || 'Candidate'} joined the squad!`,
        body: `${candidate?.name || 'Candidate'} accepted your invite. Total members: ${currentSquad.memberIds.length}/4.`,
        read: false,
        createdAt: new Date().toISOString(),
        data: { squadId: currentSquad.id, candidateId: invitation.candidateId },
      });

      // If active now, send celebration message
      if (currentSquad.status === 'active') {
        serverState.addMessage({
          id: `msg-sys-${Date.now()}`,
          squadId: currentSquad.id,
          senderId: 'system',
          message: '🎉 Squad formed. Start building.',
          createdAt: new Date().toISOString(),
          isSystem: true,
        });

        serverState.addNotification({
          id: `notif-active-${Date.now()}`,
          userId: 'user-self',
          type: 'squad_formed',
          title: '🎉 Squad Active!',
          body: `All positions locked for "${currentSquad.customName || 'Your Squad'}". Ready to build.`,
          read: false,
          createdAt: new Date().toISOString(),
          data: { squadId: currentSquad.id },
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        invitation,
        squad: currentSquad,
      },
    });
  } catch (error) {
    console.error('Invite Respond API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process invitation response' },
      { status: 500 }
    );
  }
}
