import { goalsIndex } from '@/lib/db/pinecone';
import prisma from '@/lib/db/prisma';
import { getEmbedding } from '@/lib/gemini';
import { Goal } from '@prisma/client';

export interface CreateGoalParams {
  title: string;
  content?: string;
  userId: string;
}

export async function createGoal({ title, content, userId }: CreateGoalParams) {
  const trimmedTitle = title.trim();
  const trimmedUserId = userId.trim();

  if (!trimmedTitle) {
    throw new Error('Title is required to create a goal.');
  }

  if (!trimmedUserId) {
    throw new Error('UserId is required to create a goal.');
  }

  const trimmedContent = content?.trim();
  const textToEmbed = trimmedContent
    ? `${trimmedTitle}\n\n${trimmedContent}`
    : trimmedTitle;

  const embedding = await getEmbedding(textToEmbed);

  const goal = await prisma.$transaction(async (tx) => {
    const createdGoal = await tx.goal.create({
      data: {
        title: trimmedTitle,
        content: trimmedContent || undefined,
        userId: trimmedUserId,
      },
    });

    await goalsIndex.upsert([
      {
        id: createdGoal.id,
        values: embedding,
        metadata: { userId: trimmedUserId },
      },
    ]);

    return createdGoal;
  });

  return goal;
}

export async function handleGoalCreationInChat(
  lastUserMessage: string,
  userId: string,
): Promise<{ goalCreated: boolean; goal?: Goal; systemNote?: string }> {
  if (!lastUserMessage || !userId) {
    return { goalCreated: false };
  }

  const text = lastUserMessage.trim();

  const goalIntentRegex =
    /(?:add|create|set|make|new|save)\s+(?:a\s+|me\s+a\s+|a\s+new\s+)?goal|(?:додай|створи|встанови|запиши|додати|створити)\s+(?:мені\s+)?(?:нову\s+)?ціль/i;

  if (!goalIntentRegex.test(text)) {
    return { goalCreated: false };
  }

  let goalText = text
    .replace(
      /^(?:please\s+)?(?:can\s+you\s+)?(?:add|create|set|make|save)\s+(?:a\s+|me\s+a\s+|a\s+new\s+)?goal(?:\s+for\s+me)?(?:\s*:\s*|\s+to\s+|\s+that\s+|\s+called\s+|\s+)/i,
      '',
    )
    .replace(
      /^(?:будь\s*ласка\s+)?(?:додай|створи|встанови|запиши|додати|створити)\s+(?:мені\s+)?(?:нову\s+)?ціль(?:\s*:\s*|\s+названу\s+|\s+про\s+|\s+)/i,
      '',
    )
    .trim();

  if (!goalText) {
    return { goalCreated: false };
  }

  let title = goalText;
  let content: string | undefined = undefined;

  const contentMatch = goalText.match(
    /(.*?)(?:\s*(?:content|details|description|опис|зміст)\s*:\s*)(.*)/i,
  );
  if (contentMatch) {
    title = contentMatch[1].trim();
    content = contentMatch[2].trim();
  } else if (goalText.includes('\n')) {
    const parts = goalText.split('\n');
    title = parts[0].trim();
    content = parts.slice(1).join('\n').trim();
  }

  title = title.replace(/^["':\s]+|["':\s]+$/g, '');

  if (!title) {
    return { goalCreated: false };
  }

  try {
    const createdGoal = await createGoal({ title, content, userId });
    return {
      goalCreated: true,
      goal: createdGoal,
      systemNote: `\n\n[SYSTEM NOTICE: A new goal "${createdGoal.title}" has just been created and saved for the user in the database. Confirm its creation to the user warmly in your response.]`,
    };
  } catch (err) {
    console.error('Failed to create goal in chat:', err);
    return { goalCreated: false };
  }
}
