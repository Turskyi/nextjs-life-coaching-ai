"use client";

import { cn } from '@/lib/utils';
import { Message } from 'ai';
import { useChat } from 'ai/react';
import { Bot, Trash, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

import { usePathname } from 'next/navigation';

interface AnonymousAIChatBoxProps {
  open: boolean;
  onClose: () => void;
}

const placeholders = [
  'Share your thoughts...',
  "What's on your mind?",
  'How can I assist you today?',
  'What are you thinking about?',
  'Need some guidance?',
  "Let's explore your goals...",
  "What's your next big idea?",
  'How can I help you today?',
  "What's your current challenge?",
  'Tell me your thoughts...',
  "What's on your agenda?",
  'What would you like to discuss?',
  'Ready to unlock your potential?',
];

function getRandomPlaceholder() {
  return placeholders[Math.floor(Math.random() * placeholders.length)];
}

const emptyStateMessages = [
  'What would you like to achieve today?',
  'Share your goals with the Life-Coach AI.',
  "Let's start your journey. Ask me anything!",
  'How can I help you reach your potential?',
  'Tell me about your aspirations.',
  "Ready to set some goals? Let's chat!",
  "What's your next big step?",
  "Need some guidance? I'm here to help.",
  "What's on your mind today?",
  "Let's explore your dreams together.",
];

function getRandomEmptyStateMessage() {
  return emptyStateMessages[
    Math.floor(Math.random() * emptyStateMessages.length)
  ];
}

import { translations } from '@/lib/translations';

export default function AnonymousAIChatBox({ open, onClose }: AnonymousAIChatBoxProps) {
  const pathname = usePathname();
  const [lang, setLang] = useState<'en' | 'ua'>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('preferred_language');
      if (stored === 'ua' || stored === 'en') return stored as 'en' | 'ua';
    }
    if (pathname?.startsWith('/uk')) return 'ua';
    return 'en';
  });

  useEffect(() => {
    const handleLangChange = () => {
      const stored = typeof window !== 'undefined' ? localStorage.getItem('preferred_language') : null;
      if (stored === 'ua' || stored === 'en') {
        setLang(stored as 'en' | 'ua');
      } else if (pathname?.startsWith('/uk')) {
        setLang('ua');
      } else {
        setLang('en');
      }
    };
    handleLangChange();
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, [pathname]);

  const t = translations[lang] || translations.en;
  const apiEndpoint = lang === 'ua' ? '/api/anonymous-chat-web-ua' : '/api/anonymous-chat-web-en';

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    setMessages,
    isLoading,
    error,
  } = useChat({ api: apiEndpoint });

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [placeholder, setPlaceholder] = useState(getRandomPlaceholder());
  const [emptyStateMessage, setEmptyStateMessage] = useState(
    'Ask the Life-Coach AI a question about your goals.',
  );

  useEffect(() => {
    setEmptyStateMessage(getRandomEmptyStateMessage());
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const lastMessageIsUser = messages[messages.length - 1]?.role === 'user';

  return (
    <div
      className={cn(
        // Positioning of the chat-box.
        'bottom-0 right-0 z-10 w-full max-w-[500px] p-1 xl:right-36',
        open ? 'fixed' : 'hidden',
      )}
    >
      <button onClick={onClose} className="mb-1 ms-auto block">
        <XCircle size={30} />
      </button>
      <div className="flex h-[600px] flex-col rounded border bg-background shadow-xl">
        <div className="mt-3 h-full overflow-y-auto px-3" ref={scrollRef}>
          {messages.map((message) => (
            <ChatMessage message={message} key={message.id} />
          ))}
          {isLoading && lastMessageIsUser && (
            <ChatMessage
              message={{
                role: 'assistant',
                content: t.aiChat.thinking,
              }}
            />
          )}
          {error && (
            <ChatMessage
              message={{
                role: 'assistant',
                content: t.aiChat.error,
              }}
            />
          )}
          {!error && messages.length === 0 && (
            <div className="flex h-full items-center justify-center gap-3">
              <Bot />
              {t.aiChat.emptyState}
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="m-3 flex gap-1">
          <Button
            title={t.aiChat.clear}
            variant="outline"
            size="icon"
            className="shrink-0"
            type="button"
            onClick={() => setMessages([])}
          >
            <Trash />
          </Button>
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder={placeholder}
            ref={inputRef}
            onFocus={() => setPlaceholder(getRandomPlaceholder())}
          />
          <Button type="submit">{t.aiChat.send}</Button>
        </form>
      </div>
    </div>
  );
}

function ChatMessage({
  message: { role, content },
}: {
  message: Pick<Message, 'role' | 'content'>;
}) {
  const isAiMessage = role === 'assistant';

  return (
    <div
      className={cn(
        'mb-3 flex items-center',
        isAiMessage ? 'me-5 justify-start' : 'ms-5 justify-end',
      )}
    >
      {isAiMessage && <Bot className="mr-2 shrink-0" />}
      <p
        className={cn(
          'whitespace-pre-line rounded-md border px-3 py-2',
          isAiMessage ? 'bg-background' : 'bg-primary text-primary-foreground',
        )}
      >
        {content}
      </p>
    </div>
  );
}
