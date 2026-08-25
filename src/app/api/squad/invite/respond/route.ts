import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { invitationId, response: userAction } = body;

    if (!invitationId || !userAction || !['accepted', 'declined'].includes(userAction)) {
      return NextResponse.json(
        { success: false, error: 'Valid invitationId and response (accepted/declined) are required' },
        { status: 400 }
      );
    }

    const invitation = serverState.getInvitationById(invitationId);
    if (!invitation) {
      return NextResponse.json(
        { success: false, error: 'Invitation not found' },
        { status: 404 }
      );
    }

    if (invitation.status !== 'pending') {
      return NextResponse.json(
        { success: false, error: `Invitation is already ${invitation.status}` },
        { status: 400 }
      );
    }

    invitation.status = userAction;
    serverState.updateInvitation(invitation);

    const squad = serverState.getSquadById(invitation.squadId);
    const candidate = serverState.getCandidateById(invitation.candidateId);

    if (squad && userAction === 'accepted') {
      if (!squad.memberIds.includes(invitation.candidateId)) {
        squad.memberIds.push(invitation.candidateId);
      }

      // Check if squad is now full or all pending invitations accepted
      const squadInvs = serverState.getInvitationsBySquad(squad.id);
      const pendingCount = squadInvs.filter((i) => i.status === 'pending').length;

      if (squad.memberIds.length >= 4 || (squad.memberIds.length >= 2 && pendingCount === 0)) {
        squad.status = 'active';
      }
      serverState.updateSquad(squad);

      // Create notification
      serverState.addNotification({
        id: `notif-${Date.now()}`,
        userId: 'user-self',
        type: 'accepted',
        title: `${candidate?.name || 'Candidate'} joined the squad!`,
        body: `${candidate?.name || 'Candidate'} accepted your invite. Total members: ${squad.memberIds.length}/4.`,
        read: false,
        createdAt: new Date().toISOString(),
        data: { squadId: squad.id, candidateId: invitation.candidateId },
      });

      // If active now, send celebration message
      if (squad.status === 'active') {
        serverState.addMessage({
          id: `msg-sys-${Date.now()}`,
          squadId: squad.id,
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
          body: `All positions locked for "${squad.customName || 'Your Squad'}". Ready to build.`,
          read: false,
          createdAt: new Date().toISOString(),
          data: { squadId: squad.id },
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        invitation,
        squad,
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
