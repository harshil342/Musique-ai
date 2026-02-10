import axios from 'axios';

const SONAUTO_API_KEY = 'sksonauto_EKJ7TT8Dp_VpZihjvsDGYpT_xvXvbvatdRX8Iz88uPVYW5HB';
const BASE_URL = 'https://api.sonauto.ai/v1';

interface Track {
  id: string;
  title: string;
  genre: string;
  duration: string;
  audioUrl: string;
  coverUrl: string;
  lyrics?: string;
  createdAt: number;
}

const prompts = [
  {
    prompt: 'A relaxing lo-fi jazz track with smooth piano and soft drums',
    title: 'Midnight Jazz Session',
    genre: 'Lo-fi Jazz',
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZEB4nBPgCBS0p2rbmH2h27dJlSMhAJLygMugJJ0YQ0JtsDFnnRexCBJqpFUC8KQjxQgd8LinXgPXjVtAtDSQoboEN2cOt43-TtaBYJW_GfTHoU9zMJ1VENewsPQDr_GYvtCz9UEOnFJgtMm2dN6bghtwCiTBA70BNRJH8XxSMf4DJZPWTC8ID_tQMycu-1DC3EpQILAKSER4JvCjFaQyKQl7KniVAm0SDrcWaa-e-gKDpUV_EMs3dd6YF0BdveO8trqve7jIarYM'
  },
  {
    prompt: 'An energetic synthwave track with heavy bass and retro futuristic vibes',
    title: 'Neon Pulse',
    genre: 'Synthwave',
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxjgES5EczDQO2F0521T1fJioEPbP8N6O8gPsN79EHz0x0bEu5KKCPAxLv1QTXQI5ZqqqNk7KJ6IA4KIjlskeubRGM7ThqKfsDQGkP_UMCp2cGuNDbv_t6sQhgBK4_UDcaTKJjv7ZTy-quAEwwp04BwvYI0TxjfDKV9PjkO4gFbplVg9v8JTjEv18iJ2ncuPTFbv2quIe4hzP5xByzHl4jQxFexIWI7tZgkuGVmBKPlCsl03DtFigUiRLvsPoJneLaDFYrqOuIkRU'
  },
  {
    prompt: 'A peaceful ambient electronic track with ethereal pads and gentle melodies',
    title: 'Electric Ocean Drifting',
    genre: 'Ambient',
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWpfzc1X4tT80zmDKsyEQEuoK0qQ-RBNshpOqMxLv8Ivc_wSkAVfWfUy90RuR_F_LSF-AwGGmMYQ4D6kPAjiqnQRTxPnrru47ptwElrIX5LvUpbSnwWf_2jmmzL8EuKA7jloQwwyIHAAA8WIWxCshREuBgseTf17N20D8UJQOIlccJGjRncGwy2STvEn-lIlUzlWUwjGai_Bkj-QuIA_weOMud9BvEvlf4vwN6Z9D0JkxdtdBMDPSL0_YNPaT3-0sZ2TSSLp9VHiQ'
  }
];

async function generateTrack(prompt: string): Promise<string> {
  console.log(`\n📝 Generating: "${prompt}"`);
  
  const generateResponse = await axios.post(
    `${BASE_URL}/generations/v2`,
    {
      prompt: prompt.trim(),
      output_format: 'mp3',
      output_bit_rate: 192,
      instrumental: false
    },
    {
      headers: {
        'Authorization': `Bearer ${SONAUTO_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );

  const taskId = generateResponse.data.task_id;
  console.log(`✅ Task created: ${taskId}`);

  let attempts = 0;
  const maxAttempts = 90;

  while (attempts < maxAttempts) {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const statusResponse = await axios.get(
      `${BASE_URL}/generations/${taskId}`,
      {
        headers: {
          'Authorization': `Bearer ${SONAUTO_API_KEY}`,
        },
      }
    );

    const status = statusResponse.data.status;
    
    if (attempts % 5 === 0) {
      console.log(`⏳ Status check ${attempts + 1}/${maxAttempts}: ${status}`);
    }

    if (status === 'SUCCESS') {
      const audioUrl = statusResponse.data.song_paths[0];
      console.log(`🎵 Generation complete! Audio URL: ${audioUrl}`);
      return audioUrl;
    }

    if (status === 'FAILURE') {
      throw new Error(statusResponse.data.error_message || 'Generation failed');
    }

    attempts++;
  }

  throw new Error('Timeout');
}

async function main() {
  console.log('🎵 Starting track generation...\n');
  console.log('This will take about 1-2 minutes...\n');

  const tracks: Track[] = [];

  for (let i = 0; i < prompts.length; i++) {
    const item = prompts[i];
    console.log(`\n${'='.repeat(50)}`);
    console.log(`Track ${i + 1}/3: ${item.title}`);
    console.log('='.repeat(50));

    try {
      const audioUrl = await generateTrack(item.prompt);
      
      const track: Track = {
        id: `pre_generated_${Date.now()}_${i}`,
        title: item.title,
        genre: item.genre,
        duration: '1:35',
        audioUrl,
        coverUrl: item.cover,
        createdAt: Date.now(),
      };

      tracks.push(track);
      console.log(`✅ Track ${i + 1} complete!\n`);
      
      if (i < prompts.length - 1) {
        console.log('⏸️  Waiting 5 seconds before next generation...');
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    } catch (error: any) {
      console.error(`❌ Failed to generate track ${i + 1}:`, error.message);
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('🎉 All tracks generated!');
  console.log('='.repeat(50));
  console.log('\nTracks data:');
  console.log(JSON.stringify(tracks, null, 2));

  return tracks;
}

main().catch(console.error);
