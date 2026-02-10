import axios, { AxiosError } from 'axios';
import { config } from './config';

interface ApiKeyRotation {
  currentIndex: number;
  keys: string[];
}

const apiKeyState: Record<string, ApiKeyRotation> = {
  sonauto: { currentIndex: 0, keys: config.sonauto.apiKeys },
  openRouter: { currentIndex: 0, keys: config.openRouter.apiKeys },
  groq: { currentIndex: 0, keys: config.groq.apiKeys },
};

function shouldRotateKey(error: AxiosError): boolean {
  const status = error.response?.status;
  const data = error.response?.data as any;
  const errorString = typeof data?.error === 'string' ? data.error : JSON.stringify(data?.error || '');
  
  return (
    status === 401 ||
    status === 403 ||
    status === 429 ||
    errorString.includes('quota') ||
    errorString.includes('rate limit')
  );
}

async function makeRequestWithFallback<T>(
  service: keyof typeof apiKeyState,
  requestFn: (apiKey: string) => Promise<T>,
  maxRetries?: number
): Promise<T> {
  const state = apiKeyState[service];
  
  if (state.keys.length === 0) {
    throw new Error(`No API keys configured for ${service}. Please add keys to .env.local`);
  }
  
  const retries = maxRetries ?? state.keys.length;
  const startIndex = state.currentIndex;
  
  for (let i = 0; i < retries; i++) {
    const currentKey = state.keys[state.currentIndex];
    
    if (!currentKey) {
      state.currentIndex = (state.currentIndex + 1) % state.keys.length;
      continue;
    }
    
    try {
      const result = await requestFn(currentKey);
      state.currentIndex = startIndex;
      return result;
    } catch (error: any) {
      console.error(`[${service}] Request error:`, error);
      const axiosError = error as AxiosError;
      
      // Handle network errors specifically
      if (axiosError.code === 'ECONNRESET' || axiosError.code === 'ETIMEDOUT' || axiosError.code === 'ECONNABORTED') {
        console.error(`[${service}] Network error: ${axiosError.code} - ${axiosError.message}`);
        if (i < retries - 1) {
          console.log(`[${service}] Retrying request...`);
          await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second before retry
          continue;
        }
        throw new Error(`Network error: Unable to connect to ${service} API. Please check your internet connection.`);
      }
      
      if (shouldRotateKey(axiosError) && i < retries - 1) {
        if (process.env.NODE_ENV === 'development') {
          console.log(`[${service}] Key ${state.currentIndex + 1} failed, rotating to next key`);
        }
        state.currentIndex = (state.currentIndex + 1) % state.keys.length;
        continue;
      }
      
      if (i === retries - 1) {
        const errorData = axiosError.response?.data;
        const errorMessage = typeof errorData === 'object' 
          ? JSON.stringify(errorData) 
          : (errorData || axiosError.message || 'Unknown error');
        console.error(`[${service}] Final error after all retries:`, errorMessage);
        throw new Error(`${service} API error: ${errorMessage}`);
      }
      
      throw error;
    }
  }
  
  throw new Error(`All API keys exhausted for ${service}`);
}

export async function generateMusic(prompt: string): Promise<{ audioUrl: string }> {
  if (!prompt || prompt.trim().length === 0) {
    throw new Error('Prompt is required and cannot be empty');
  }

  return makeRequestWithFallback('sonauto', async (apiKey) => {
    try {
      console.log(`[Sonauto] Generating music with prompt: "${prompt.slice(0, 50)}..."`);
      
      const generateResponse = await axios.post(
        `${config.sonauto.baseUrl}/generations/v2`,
        { 
          prompt: prompt.trim(),
          output_format: 'mp3',
          output_bit_rate: 192,
          instrumental: false
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000, // 30 second timeout for initial request
        }
      );
      
      if (!generateResponse.data || !generateResponse.data.task_id) {
        throw new Error('Invalid response from Sonauto API - no task_id received');
      }
      
      const taskId = generateResponse.data.task_id;
      console.log(`[Sonauto] Task created: ${taskId}`);
      
      let attempts = 0;
      const maxAttempts = 90;
      
      while (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        try {
          const statusResponse = await axios.get(
            `${config.sonauto.baseUrl}/generations/${taskId}`,
            {
              headers: {
                'Authorization': `Bearer ${apiKey}`,
              },
              timeout: 15000, // 15 second timeout for status checks
            }
          );
          
          const status = statusResponse.data.status;
          console.log(`[Sonauto] Status check ${attempts + 1}/${maxAttempts}: ${status}`);
          
          if (status === 'SUCCESS') {
            if (!statusResponse.data.song_paths || statusResponse.data.song_paths.length === 0) {
              throw new Error('Generation succeeded but no audio URL was returned');
            }
            const audioUrl = statusResponse.data.song_paths[0];
            console.log(`[Sonauto] Generation complete! Audio URL: ${audioUrl}`);
            return { audioUrl };
          }
          
          if (status === 'FAILURE') {
            const errorMsg = statusResponse.data.error_message || 'Music generation failed';
            console.error(`[Sonauto] Generation failed: ${errorMsg}`);
            throw new Error(errorMsg);
          }
        } catch (statusError: any) {
          // If status check fails, log and retry
          console.error(`[Sonauto] Status check error: ${statusError.message}`);
          if (attempts >= maxAttempts - 1) {
            throw statusError;
          }
        }
        
        attempts++;
      }
      
      throw new Error('Music generation timeout after 3 minutes');
    } catch (error: any) {
      console.error(`[Sonauto] Error in generateMusic:`, error);
      throw error;
    }
  });
}

export async function refineLyrics(
  lyrics: string,
  systemPrompt: string
): Promise<{ refinedLyrics: string }> {
  return makeRequestWithFallback('groq', async (apiKey) => {
    try {
      console.log('[Groq] Refining lyrics...');
      const response = await axios.post(
        `${config.groq.baseUrl}/chat/completions`,
        {
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: lyrics },
          ],
          temperature: 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000, // 30 second timeout
        }
      );
      
      console.log('[Groq] Response received:', response.data);
      
      if (!response.data?.choices?.[0]?.message?.content) {
        throw new Error('Invalid response from Groq API - no content in response');
      }
      
      return { refinedLyrics: response.data.choices[0].message.content };
    } catch (error: any) {
      console.error('[Groq] Error in refineLyrics:', error.response?.data || error.message);
      throw error;
    }
  });
}

export async function generateLyricsFromScratch(
  prompt: string,
  systemPrompt: string
): Promise<{ lyrics: string }> {
  return makeRequestWithFallback('groq', async (apiKey) => {
    const response = await axios.post(
      `${config.groq.baseUrl}/chat/completions`,
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt },
        ],
        temperature: 0.8,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    return { lyrics: response.data.choices[0].message.content };
  });
}
