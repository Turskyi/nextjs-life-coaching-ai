import { goalsIndex } from '@/lib/db/pinecone';
import prisma from '@/lib/db/prisma';
import { generateChatResponse } from '@/lib/ai';
import { getEmbedding } from '@/lib/gemini';
import { getChatPrompt, getNoGoalsContent } from '@/lib/prompts';
import { auth } from '@clerk/nextjs/server';
import { Message } from 'ai';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const messages: Message[] = body.messages;

    // Take into consideration only last 6 messages of the conversation.
    const messagesTruncated = messages.slice(-6);

    const embedding = await getEmbedding(
      messagesTruncated.map((message: Message) => message.content).join('\n'),
    );

    const { userId } = auth();

    const vectorQueryResponse = await goalsIndex.query({
      vector: embedding,
      // How many goals to return.
      topK: 4,
      filter: { userId: userId || undefined },
    });

    const relevantGoals = await prisma.goal.findMany({
      where: {
        id: {
          in: vectorQueryResponse.matches.map((match) => match.id),
        },
      },
    });

    const lang = body.language === 'ua' || body.lang === 'ua' ? 'ua' : 'en';

    let goalsContent = relevantGoals
      .map((goal) => {
        let goalText = lang === 'ua' ? `Заголовок: ${goal.title}` : `Title: ${goal.title}`;
        if (goal.content) {
          goalText += lang === 'ua' ? `\n\nЗміст:\n${goal.content}` : `\n\nContent:\n${goal.content}`;
        }
        return goalText;
      })
      .join('\n\n');

    if (!goalsContent) {
      goalsContent = getNoGoalsContent(lang);
    }

    const systemMessage = {
      role: 'system',
      content: getChatPrompt(lang, 'web', goalsContent),
    };

    return await generateChatResponse(
      [systemMessage, ...messagesTruncated],
      userId || undefined,
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: '( ⚆ _ ⚆ ) Internal server error' },
      { status: 500 },
    );
  }
}
