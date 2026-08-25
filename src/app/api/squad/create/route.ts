import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';
import { Squad } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { projectId, memberIds = [], customName } = body;

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'Project ID is required' },
        { status: 400 }
      );
    }

    const rawMemberIds = Array.isArray(memberIds) ? (memberIds as string[]) : [];
    const uniqueMemberIds = Array.from(new Set(rawMemberIds));

    if (rawMemberIds.length !== uniqueMemberIds.length) {
      return NextResponse.json(
        { success: false, error: 'Duplicate member IDs are not allowed' },
        { status: 400 }
      );
    }

    if (uniqueMemberIds.length > 4) {
      return NextResponse.json(
        { success: false, error: 'A squad cannot exceed 4 members' },
        { status: 400 }
      );
    }

    const missingId = uniqueMemberIds.find((id) => !serverState.getCandidateById(id));
    if (missingId) {
      return NextResponse.json(
        { success: false, error: `Candidate ID does not exist: ${missingId}` },
        { status: 404 }
      );
    }

    // Ensure self is in members without exceeding capacity
    if (!uniqueMemberIds.includes('user-self')) {
      uniqueMemberIds.unshift('user-self');
    }

    if (uniqueMemberIds.length > 4) {
      return NextResponse.json(
        { success: false, error: 'A squad cannot exceed 4 members' },
        { status: 400 }
      );
    }

    const newSquad: Squad = {
      id: `squad-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      projectId,
      memberIds: uniqueMemberIds,
      status: uniqueMemberIds.length >= 4 ? 'active' : 'pending',
      createdAt: new Date().toISOString(),
      customName: customName || 'Squad ' + Math.floor(Math.random() * 900 + 100),
    };

    serverState.createSquad(newSquad);

    // Add notification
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
