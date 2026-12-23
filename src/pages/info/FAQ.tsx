import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { SearchBar } from '../../components/common/SearchBar';
import { EmptyState } from '../../components/common/EmptyState';
import { FAQ_CATEGORIES, FAQS } from '../../data/faq';

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('All');
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return FAQS.filter((f) => {
      const catMatch = category === 'All' || f.category === category;
      if (!catMatch) return false;
      if (terms.length === 0) return true;
      const searchable = `${f.question} ${f.answer} ${f.category}`.toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
  }, [query, category]);

  return (
    <SecondaryLayout title="FAQ" subtitle="Answers from 2Shady Tinting">
      <div className="space-y-4 px-4 pt-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search questions..."
          ariaLabel="Search FAQs"
        />

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {FAQ_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold transition ${
                  active
                    ? 'bg-brand-red text-white'
                    : 'border border-brand-border bg-brand-surface text-brand-charcoal'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-2.5">
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red">
                        {faq.category}
                      </span>
                      <p className="mt-0.5 text-[14px] font-bold text-brand-black">
                        {faq.question}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-brand-muted transition ${
                        isOpen ? 'rotate-180 text-brand-red' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-brand-border/70 px-4 pb-4 pt-3 text-[13px] leading-relaxed text-brand-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No questions found"
            description="Try a different search term or browse all categories."
          />
        )}
      </div>
    </SecondaryLayout>
  );
}
