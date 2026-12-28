'use client';

import { Goal as GoalModel } from '@prisma/client';
import { useState } from 'react';
import AddEditGoalDialog from './AddEditGoalDialog';
import { useLanguage } from '@/lib/useLanguage';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';

interface GoalProps {
  goal: GoalModel;
}

export default function Goal({ goal }: GoalProps) {
  const [showEditDialog, setShowEditDialog] = useState(false);
  const { t } = useLanguage();

  const wasUpdated = goal.updatedAt > goal.createdAt;

  const createdUpdatedAtTimestamp = (
    wasUpdated ? goal.updatedAt : goal.createdAt
  ).toDateString();

  // Clean up markdown formatting (e.g. bold **text**) for clean card UI display
  const cleanContent = goal.content
    ? goal.content.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1')
    : '';

  return (
    <>
      <Card
        className="cursor-pointer transition-shadow hover:shadow-lg"
        onClick={() => setShowEditDialog(true)}
      >
        <CardHeader>
          <CardTitle>{goal.title}</CardTitle>
          <CardDescription>
            {createdUpdatedAtTimestamp}
            {wasUpdated && ` (${t.goalCard.updated})`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-line">{cleanContent}</p>
        </CardContent>
      </Card>
      <AddEditGoalDialog
        open={showEditDialog}
        setOpen={setShowEditDialog}
        goalToEdit={goal}
      />
    </>
  );
}
