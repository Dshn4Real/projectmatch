import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';
import { ChatMessage } from '@/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const squadId = searchParams.get('squadId');

    if (!squadId) {
      return NextResponse.json(
        { success: false, error: 'squadId query parameter is required' },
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

    const messages = serverState.getMessages(squadId);

    return NextResponse.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error('Chat GET Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { squadId, senderId = 'user-self', message } = body;

    if (!squadId || typeof squadId !== 'string' || !message || typeof message !== 'string') {
      return NextResponse.json(
        { success: false, error: 'squadId and message are required' },
        { status: 400 }
      );
    }

    const trimmed = message.trim();
    if (trimmed.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Message cannot be empty' },
        { status: 400 }
      );
    }

    if (trimmed.length > 2000) {
      return NextResponse.json(
        { success: false, error: 'Message exceeds 2000 characters limit' },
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

    if (squad.status !== 'active') {
      return NextResponse.json(
        { success: false, error: 'Chat is available only for active squads' },
        { status: 400 }
      );
    }

    if (typeof senderId !== 'string' || !squad.memberIds.includes(senderId)) {
      return NextResponse.json(
        { success: false, error: 'Sender does not belong to this squad' },
        { status: 403 }
      );
    }

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      squadId,
      senderId,
      message: trimmed,
      createdAt: new Date().toISOString(),
    };

    serverState.addMessage(newMessage);

    return NextResponse.json({
      success: true,
      data: newMessage,
    });
  } catch (error) {
    console.error('Chat POST Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
