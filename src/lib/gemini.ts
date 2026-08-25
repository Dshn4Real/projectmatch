import { CandidateProfile, ProjectRequirement } from '@/types';

export interface AISynergyResult {
  synergySummary: string;
  keyStrengths: string[];
  recommendation: string;
  source: 'gemini' | 'deterministic-fallback';
}

export async function generateSquadAISynergy(
  members: CandidateProfile[],
  project?: ProjectRequirement | null
): Promise<AISynergyResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  // Fallback template builder
  const buildFallback = (_reason?: string): AISynergyResult => {
    const roles = members.map((m) => m.primaryRole);
    const uniqueRoles = Array.from(new Set(roles));
    const projectTitle = project?.title || 'Selected Initiative';
    const domain = project?.domain || 'Hackathon';

    const strengths: string[] = [];
    if (uniqueRoles.length >= 2) {
      strengths.push(`Strong interdisciplinary coverage across ${uniqueRoles.join(', ')}.`);
    }
    const highExp = members.filter((m) => m.experienceYears >= 5);
    if (highExp.length > 0) {
      strengths.push(`${highExp.length} senior engineer(s) with seasoned production intuition.`);
    }
    const hasHackathonWin = members.some((m) =>
      m.achievements.some((a) => a.toLowerCase().includes('hackathon') || a.toLowerCase().includes('winner'))
    );
    if (hasHackathonWin) {
      strengths.push('High-pressure rapid hackathon sprint credentials.');
    }
    if (strengths.length === 0) {
      strengths.push('Cohesive core stack foundation with complementary builder skill sets.');
    }

    const recommendation =
      members.length < 4
        ? `Recruit ${4 - members.length} more specialist(s) to hit maximum ${domain} sprint capacity.`
        : 'Team is fully staffed and ready for initial sprint kick-off!';

    return {
      synergySummary: `High-velocity ${domain} unit curated for "${projectTitle}". Bringing together ${members.length} builders across ${uniqueRoles.join(' + ')} with aligned availability.`,
      keyStrengths: strengths,
      recommendation,
      source: 'deterministic-fallback',
    };
  };

  // If no key or empty members, use instant deterministic fallback
  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE' || members.length === 0) {
    return buildFallback('No API key provided');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2500);

  try {
    const prompt = `
You are the AI Team Formation Engine for ProjectMatch.
Analyze this squad of builders for project "${project?.title || 'Tech Sprint'}":

Project Domain: ${project?.domain || 'Hackathon'}
Project Description: ${project?.description || 'Rapid prototype development'}
Required Skills: ${project?.requiredSkills?.join(', ') || 'Full stack development'}

Squad Members (${members.length}):
${members
  .map(
    (m, i) =>
      `${i + 1}. ${m.name} (${m.primaryRole}) - Experience: ${m.experienceYears} yrs, Availability: ${m.availabilityHrs}h/wk. Top Skills: ${m.skills.map((s) => s.name).join(', ')}. Key Achievements: ${m.achievements.join('; ')}`
  )
  .join('\n')}

Task: Provide a concise AI synergy analysis.
Return strictly valid JSON with this exact schema:
{
  "synergySummary": "2-3 sentences analyzing team execution velocity and cross-functional dynamic.",
  "keyStrengths": ["Strength 1 (specific to this team)", "Strength 2", "Strength 3"],
  "recommendation": "1-2 actionable sentences on maximizing team impact or key focus."
}
Do NOT include markdown backticks or any other text. Output only pure JSON.
`;

    // Try Gemini API endpoint with abort signal
    // Keep the API key in a header (not the URL) so it is not written to request logs.
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return buildFallback(`Gemini API returned status ${response.status}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return buildFallback('Empty Gemini response');
    }

    // Parse JSON
    const parsed = JSON.parse(rawText.replace(/```json/g, '').replace(/```/g, '').trim());

    if (
      typeof parsed.synergySummary === 'string' &&
      Array.isArray(parsed.keyStrengths) &&
      typeof parsed.recommendation === 'string'
    ) {
      return {
        synergySummary: parsed.synergySummary,
        keyStrengths: parsed.keyStrengths,
        recommendation: parsed.recommendation,
        source: 'gemini',
      };
    }

    return buildFallback('Malformed AI structure');
  } catch {
    clearTimeout(timeoutId);
    return buildFallback('Timeout or network error');
  }
}
