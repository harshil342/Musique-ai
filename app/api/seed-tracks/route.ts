import { NextRequest, NextResponse } from 'next/server';
import { generateMusic } from '@/lib/api';

const SEED_TRACKS = [
  {
    prompt: 'A relaxing lo-fi jazz track with smooth piano and soft drums',
    title: 'Midnight Jazz Session',
    genre: 'Lo-fi Jazz',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZEB4nBPgCBS0p2rbmH2h27dJlSMhAJLygMugJJ0YQ0JtsDFnnRexCBJqpFUC8KQjxQgd8LinXgPXjVtAtDSQoboEN2cOt43-TtaBYJW_GfTHoU9zMJ1VENewsPQDr_GYvtCz9UEOnFJgtMm2dN6bghtwCiTBA70BNRJH8XxSMf4DJZPWTC8ID_tQMycu-1DC3EpQILAKSER4JvCjFaQyKQl7KniVAm0SDrcWaa-e-gKDpUV_EMs3dd6YF0BdveO8trqve7jIarYM'
  },
  {
    prompt: 'An energetic synthwave track with heavy bass and retro futuristic vibes',
    title: 'Neon Pulse',
    genre: 'Synthwave',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxjgES5EczDQO2F0521T1fJioEPbP8N6O8gPsN79EHz0x0bEu5KKCPAxLv1QTXQI5ZqqqNk7KJ6IA4KIjlskeubRGM7ThqKfsDQGkP_UMCp2cGuNDbv_t6sQhgBK4_UDcaTKJjv7ZTy-quAEwwp04BwvYI0TxjfDKV9PjkO4gFbplVg9v8JTjEv18iJ2ncuPTFbv2quIe4hzP5xByzHl4jQxFexIWI7tZgkuGVmBKPlCsl03DtFigUiRLvsPoJneLaDFYrqOuIkRU'
  },
  {
    prompt: 'A peaceful ambient electronic track with ethereal pads and gentle melodies',
    title: 'Electric Ocean Drifting',
    genre: 'Ambient',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWpfzc1X4tT80zmDKsyEQEuoK0qQ-RBNshpOqMxLv8Ivc_wSkAVfWfUy90RuR_F_LSF-AwGGmMYQ4D6kPAjiqnQRTxPnrru47ptwElrIX5LvUpbSnwWf_2jmmzL8EuKA7jloQwwyIHAAA8WIWxCshREuBgseTf17N20D8UJQOIlccJGjRncGwy2STvEn-lIlUzlWUwjGai_Bkj-QuIA_weOMud9BvEvlf4vwN6Z9D0JkxdtdBMDPSL0_YNPaT3-0sZ2TSSLp9VHiQ'
  }
];

export async function POST(request: NextRequest) {
  try {
    const tracks = [];

    for (let i = 0; i < SEED_TRACKS.length; i++) {
      const seedTrack = SEED_TRACKS[i];
      
      console.log(`\nGenerating track ${i + 1}/3: ${seedTrack.title}`);
      
      const { audioUrl } = await generateMusic(seedTrack.prompt);
      
      const track = {
        id: `seed_track_${Date.now()}_${i}`,
        title: seedTrack.title,
        genre: seedTrack.genre,
        duration: '1:35',
        audioUrl,
        coverUrl: seedTrack.coverUrl,
        createdAt: Date.now(),
      };
      
      tracks.push(track);
      console.log(`✅ Track ${i + 1} generated successfully!`);
      
      if (i < SEED_TRACKS.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    return NextResponse.json({ 
      success: true, 
      tracks,
      message: `Successfully generated ${tracks.length} tracks` 
    });
  } catch (error: any) {
    console.error('Seed tracks error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate seed tracks' },
      { status: 500 }
    );
  }
}
