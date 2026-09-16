export const AI_MODELS = {
  GROQ: {
    ID: 'qwen/qwen3.8-27b',
    LABEL: 'Groq: Qwen 27B',
  },
  MISTRAL: {
    ID: 'mistral-small-latest',
    LABEL: 'Mistral Small',
  },
  GEMINI: {
    ID: 'gemini-3.8-flash',
    LABEL: 'Gemini 3.8 Flash',
    EMBEDDING: 'gemini-embedding-001',
  },
} as const;
