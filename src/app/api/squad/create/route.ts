import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';
import { validateSquadCreation } from '@/lib/squadRules';
import { Squad } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectId, memberIds = [], customName } = body;

    const validation = validateSquadCreation({
      projectId,
      memberIds,
      candidateExists: (id) => Boolean(serverState.getCandidateById(id)),
    });

    if (!validation.ok) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: validation.status }
      );
    }

    const newSquad: Squad = {
      id: `squad-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      projectId,
      memberIds: validation.uniqueMemberIds,
      status: validation.uniqueMemberIds.length >= 4 ? 'active' : 'pending',
      createdAt: new Date().toISOString(),
      customName: typeof customName === 'string' && customName.trim()
        ? customName.trim()
        : 'Squad ' + Math.floor(Math.random() * 900 + 100),
    };

    serverState.createSquad(newSquad);

    serverState.addNotification({
      id: `notif-${Date.now()}`,
      userId: 'user-self',
      type: 'system',
      title: 'New Squad Initialized',
      body: `Squad "${newSquad.customName}" was created. Start inviting candidates!`,
      read: false,
      createdAt: new Date().toISOString(),
      data: { squadId: newSquad.id, projectId },
    });

    return NextResponse.json({
      success: true,
      data: newSquad,
    });
  } catch (error) {
    console.error('Create Squad API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create squad' },
      { status: 500 }
    );
  }
}
