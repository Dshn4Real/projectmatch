import { NextResponse } from 'next/server';
import { generateSquadAISynergy } from '@/lib/gemini';
import { serverState } from '@/lib/serverState';
import { analyzeSquadSynergy } from '@/lib/squadEngine';
import { CandidateProfile } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { memberIds = [], projectId } = body;

    const safeMemberIds = Array.isArray(memberIds)
      ? memberIds.filter((id): id is string => typeof id === 'string')
      : [];

    const members: CandidateProfile[] = safeMemberIds
      .map((id) => serverState.getCandidateById(id))
      .filter((c): c is CandidateProfile => !!c);

    const project = typeof projectId === 'string' ? serverState.getProjectById(projectId) : null;

    // 1. Calculate deterministic metrics
    const deterministicAnalysis = analyzeSquadSynergy(members, project);

    // 2. Call Gemini for qualitative synergy, strengths, and recommendations (with fallback)
    const aiResult = await generateSquadAISynergy(members, project);

    return NextResponse.json({
      success: true,
      data: {
        ...deterministicAnalysis,
        synergySummary: aiResult.synergySummary || deterministicAnalysis.synergySummary,
        keyStrengths: aiResult.keyStrengths?.length ? aiResult.keyStrengths : deterministicAnalysis.keyStrengths,
        recommendation: aiResult.recommendation || deterministicAnalysis.recommendation,
        aiSource: aiResult.source,
      },
    });
  } catch (error) {
    console.error('Squad Synergy API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to calculate squad synergy' },
      { status: 500 }
    );
  }
}
