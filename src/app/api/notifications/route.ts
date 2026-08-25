import { NextResponse } from 'next/server';
import { serverState } from '@/lib/serverState';

export async function GET() {
  try {
    const notifications = serverState.getNotifications();
    return NextResponse.json({
      success: true,
      data: notifications,
    });
  } catch (error) {
    console.error('Notifications GET Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { notificationId, markAll } = body;

    if (markAll) {
      serverState.getNotifications().forEach((n) => (n.read = true));
      return NextResponse.json({ success: true, message: 'All marked as read' });
    }

    if (typeof notificationId === 'string' && notificationId.trim()) {
      serverState.markNotificationRead(notificationId);
      return NextResponse.json({ success: true, message: 'Notification marked as read' });
    }

    return NextResponse.json({ success: false, error: 'Invalid parameters' }, { status: 400 });
  } catch (error) {
    console.error('Notifications POST Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update notifications' },
      { status: 500 }
    );
  }
}
