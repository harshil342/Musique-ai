import { NextRequest, NextResponse } from 'next/server';
import { generateLyricsFromScratch } from '@/lib/api';
import { LYRICS_GENERATION_PROMPT } from '@/lib/prompts/lyricsSystemPrompt';

export async function POST(request: NextRequest) {
  try {
    const { prompt, provider = 'openRouter' } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const result = await generateLyricsFromScratch(prompt, LYRICS_GENERATION_PROMPT);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Lyrics generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate lyrics' },
      { status: 500 }
    );
  }
}
