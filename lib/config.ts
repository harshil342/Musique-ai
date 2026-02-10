export const config = {
  sonauto: {
    apiKeys: [
      process.env.SONAUTO_API_KEY,
      process.env.SONAUTO_API_KEY_FALLBACK_1,
      process.env.SONAUTO_API_KEY_FALLBACK_2,
    ].filter(Boolean) as string[],
    baseUrl: 'https://api.sonauto.ai/v1',
  },
  openRouter: {
    apiKeys: [
      process.env.OPENROUTER_API_KEY,
      process.env.OPENROUTER_API_KEY_FALLBACK_1,
    ].filter(Boolean) as string[],
    baseUrl: 'https://openrouter.ai/api/v1',
  },
  groq: {
    apiKeys: [
      process.env.GROQ_API_KEY,
      process.env.GROQ_API_KEY_FALLBACK_1,
    ].filter(Boolean) as string[],
    baseUrl: 'https://api.groq.com/openai/v1',
  },
};
