import Groq from 'groq-sdk';
import mistral from '../mistral';
import genAI from '../gemini';
import { AI_MODELS } from '../models';

const EXTRACTION_SYSTEM_PROMPT =
  'You are a goal extraction assistant. Analyze the user message and determine if the user is asking to create, add, or set a new goal. ' +
  'If they are, extract a concise goal title and generate/extract detailed description/ideas for the goal (if requested or helpful). ' +
  'Return ONLY a valid JSON object in this exact format: {"createGoal": true, "title": "...", "content": "..."} or {"createGoal": false}. No markdown code blocks.';

export async function extractGoalFromMessage(
  userMessage: string,
): Promise<{ createGoal: boolean; title?: string; content?: string }> {
  // 1. Try Groq
  try {
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      const groq = new Groq({ apiKey: groqKey });
      const completion = await groq.chat.completions.create({
        model: AI_MODELS.GROQ.ID,
        messages: [
          { role: 'system', content: EXTRACTION_SYSTEM_PROMPT },
          { role: 'user', content: userMessage },
        ],
        temperature: 0.1,
        response_format: { type: 'json_object' },
      });

      const responseText = completion.choices[0]?.message?.content;
      if (responseText) {
        const parsed = JSON.parse(responseText);
        if (parsed.createGoal && parsed.title) {
          return {
            createGoal: true,
            title: parsed.title,
            content: parsed.content || '',
          };
        }
        return { createGoal: false };
      }
    }
  } catch (groqError) {
    console.error('Groq goal extraction failed, trying Mistral...', groqError);
  }

  // 2. Fallback 1: Mistral
  try {
    const mistralKey = process.env.MISTRAL_API_KEY;
    if (mistralKey) {
      const response = await mistral.chat.complete({
        model: AI_MODELS.MISTRAL.ID,
        messages: [
          { role: 'system', content: EXTRACTION_SYSTEM_PROMPT },
          { role: 'user', content: userMessage },
        ],
        responseFormat: { type: 'json_object' },
      });

      const responseText = response.choices?.[0]?.message?.content;
      if (responseText) {
        const parsed = JSON.parse(
          typeof responseText === 'string'
            ? responseText
            : JSON.stringify(responseText),
        );
        if (parsed.createGoal && parsed.title) {
          return {
            createGoal: true,
            title: parsed.title,
            content: parsed.content || '',
          };
        }
        return { createGoal: false };
      }
    }
  } catch (mistralError) {
    console.error(
      'Mistral goal extraction failed, trying Gemini...',
      mistralError,
    );
  }

  // 3. Fallback 2: Gemini
  try {
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const model = genAI.getGenerativeModel({
        model: AI_MODELS.GEMINI.ID,
        systemInstruction: EXTRACTION_SYSTEM_PROMPT,
        generationConfig: { responseMimeType: 'application/json' },
      });

      const result = await model.generateContent(userMessage);
      const responseText = result.response.text();
      if (responseText) {
        const parsed = JSON.parse(responseText);
        if (parsed.createGoal && parsed.title) {
          return {
            createGoal: true,
            title: parsed.title,
            content: parsed.content || '',
          };
        }
        return { createGoal: false };
      }
    }
  } catch (geminiError) {
    console.error('Gemini goal extraction failed:', geminiError);
  }

  return { createGoal: false };
}
