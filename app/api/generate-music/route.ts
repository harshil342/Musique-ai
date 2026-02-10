import { NextRequest, NextResponse } from 'next/server';
import { generateMusic } from '@/lib/api';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const result = await generateMusic(prompt);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Music generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate music' },
      { status: 500 }
    );
  }
}
