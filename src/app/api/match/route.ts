import { NextResponse } from 'next/server';
import { rankCandidatesForProject } from '@/lib/matchEngine';
import { serverState } from '@/lib/serverState';
import { ProjectRequirement } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const requirement: ProjectRequirement = body;

    if (!requirement || !requirement.title) {
      return NextResponse.json(
        { success: false, error: 'Invalid project requirement payload' },
        { status: 400 }
      );
    }

    const candidates = serverState.getCandidates();
    const ranked = rankCandidatesForProject(candidates, requirement);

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
