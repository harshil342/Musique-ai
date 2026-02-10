import { NextRequest, NextResponse } from 'next/server';
import { refineLyrics } from '@/lib/api';
import { LYRICS_REFINEMENT_PROMPT } from '@/lib/prompts/lyricsSystemPrompt';

export async function POST(request: NextRequest) {
  try {
    const { lyrics, provider = 'openRouter' } = await request.json();

    if (!lyrics) {
      return NextResponse.json(
        { error: 'Lyrics are required' },
        { status: 400 }
      );
    }

    console.log('[API] Refining lyrics, length:', lyrics.length);
    const result = await refineLyrics(lyrics, LYRICS_REFINEMENT_PROMPT);
    console.log('[API] Refinement successful');
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[API] Lyrics refinement error:', error);
    console.error('[API] Error stack:', error.stack);
    return NextResponse.json(
      { error: error.message || 'Failed to refine lyrics' },
      { status: 500 }
    );
  }
}
