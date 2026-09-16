import Groq from 'groq-sdk';
import { AI_MODELS } from './models';

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw Error('GROQ_API_KEY is not set');
}

const groq = new Groq({ apiKey });

export default groq;

export async function getGroqChatStream(messages: any[]) {
  return groq.chat.completions.create({
    model: AI_MODELS.GROQ.ID,
    stream: true,
    messages,
  });
}
