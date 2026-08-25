import { NextResponse } from 'next/server';
import { rankCandidatesForProject } from '@/lib/matchEngine';
import { parseMatchRequirement } from '@/lib/matchPayload';
import { serverState } from '@/lib/serverState';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = parseMatchRequirement(body);

    if (!parsed.ok) {
      return NextResponse.json(
        { success: false, error: parsed.error },
        { status: 400 }
      );
    }

    const candidates = serverState.getCandidates();
    const ranked = rankCandidatesForProject(candidates, parsed.requirement);

    return NextResponse.json({
      success: true,
      count: ranked.length,
      data: ranked,
    });
  } catch (error) {
    console.error('Match API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process matching engine' },
      { status: 500 }
    );
  }
}
