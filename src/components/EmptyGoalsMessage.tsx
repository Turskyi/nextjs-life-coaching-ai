'use client';

import { useLanguage } from '@/lib/useLanguage';

export default function EmptyGoalsMessage() {
  const { t } = useLanguage();

  return (
    <div className="col-span-full text-center text-muted-foreground">
      {t.goalsPage.emptyState}
    </div>
  );
}
