import { Bot } from 'lucide-react';
import { useState } from 'react';
import AIChatBox from './AIChatBox';
import { Button } from './ui/button';
import { useLanguage } from '@/lib/useLanguage';

export default function AIChatButton() {
  const [chatBoxOpen, setChatBoxOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      <Button onClick={() => setChatBoxOpen(true)}>
        <Bot size={20} className="mr-2" />
        {t.nav.aiCoach}
      </Button>
      <AIChatBox open={chatBoxOpen} onClose={() => setChatBoxOpen(false)} />
    </>
  );
}
