import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send, ArrowRight, Bot } from 'lucide-react';
import { processAiQuery, type AiAction } from '../../services/aiAssistant';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  actions?: AiAction[];
}

const QUICK_PROMPTS = [
  'Book an appointment',
  'Get a quote',
  'Window tinting',
  'PPF & Ceramic',
  'Auto detailing',
  'Reviews',
  'Location & hours',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'ai',
  text: "Hi! I'm 2Shady AI. Ask me anything or tap a shortcut to jump directly to any feature in the app.",
  actions: [
    { label: 'Book Appointment', route: '/appointment', variant: 'primary' },
    { label: 'Get Quote', route: '/quote', variant: 'secondary' },
    { label: 'Services', route: '/services', variant: 'secondary' },
  ],
};

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Hide on Splash and Onboarding screens
  if (pathname === '/' || pathname === '/onboarding') {
    return null;
  }

  const handleActionClick = (route: string) => {
    setIsOpen(false);
    navigate(route);
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const aiResult = processAiQuery(trimmed);
    const aiMsg: ChatMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: 'ai',
      text: aiResult.text,
      actions: aiResult.actions,
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput('');

    if (aiResult.autoNavigate) {
      setTimeout(() => {
        setIsOpen(false);
        navigate(aiResult.autoNavigate!);
      }, 650);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating AI Trigger Button */}
      <div className="pointer-events-none fixed bottom-24 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 px-4 md:max-w-[460px] xl:max-w-[440px]">
        <div className="flex justify-end">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open 2Shady AI Assistant"
            className="pointer-events-auto flex items-center gap-2 rounded-full bg-brand-red px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition-colors hover:bg-brand-red/90"
          >
            <Bot className="h-4 w-4" />
            <span>2Shady AI</span>
          </motion.button>
        </div>
      </div>

      {/* AI Assistant Drawer / Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex h-[82vh] w-full max-w-[480px] flex-col overflow-hidden rounded-t-3xl border border-brand-border bg-brand-surface shadow-2xl sm:h-[620px] sm:rounded-3xl md:max-w-[460px] xl:max-w-[440px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-brand-border bg-brand-surface px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-brand-ink">2Shady AI Concierge</h2>
                    <p className="text-[11px] text-brand-muted">
                      Instant answers & direct app actions
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Assistant"
                  className="rounded-full p-1.5 text-brand-muted transition-colors hover:bg-brand-border/40 hover:text-brand-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Quick Prompts */}
              <div className="flex gap-1.5 overflow-x-auto border-b border-brand-border/60 bg-brand-bg/50 px-4 py-2.5 no-scrollbar">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="shrink-0 rounded-full border border-brand-border bg-brand-surface px-3 py-1 text-xs font-medium text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-3 overflow-y-auto p-4 no-scrollbar">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'rounded-br-sm bg-brand-red text-white'
                          : 'rounded-bl-sm border border-brand-border bg-brand-bg text-brand-ink'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.actions.map((action) => (
                          <button
                            key={`${msg.id}-${action.route}-${action.label}`}
                            type="button"
                            onClick={() => handleActionClick(action.route)}
                            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                              action.variant === 'primary'
                                ? 'bg-brand-red text-white hover:bg-brand-red/90'
                                : 'border border-brand-border bg-brand-surface text-brand-ink hover:border-brand-red hover:text-brand-red'
                            }`}
                          >
                            <span>{action.label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-brand-border bg-brand-surface p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask or say 'open booking', 'tint quote'..."
                  className="flex-1 rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-red focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white transition-opacity hover:bg-brand-red/90 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
