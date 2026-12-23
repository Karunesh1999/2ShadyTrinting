import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AppHeader } from '../common/AppHeader';

interface SecondaryLayoutProps {
  title: string;
  subtitle?: string;
  backTo?: string;
  rightAction?: ReactNode;
  bottomBar?: ReactNode;
  children: ReactNode;
}

export function SecondaryLayout({
  title,
  subtitle,
  backTo,
  rightAction,
  bottomBar,
  children,
}: SecondaryLayoutProps) {
  return (
    <div className="app-shell flex flex-col">
      <AppHeader
        variant="secondary"
        title={title}
        subtitle={subtitle}
        backTo={backTo}
        rightAction={rightAction}
        showBack
      />
      <motion.main
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className={`flex-1 ${bottomBar ? 'pb-24' : 'pb-10'}`}
      >
        {children}
      </motion.main>
      {bottomBar && (
        <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-brand-border bg-brand-surface/95 px-4 pt-3 shadow-nav backdrop-blur-md safe-pb md:max-w-[460px] xl:max-w-[440px]">
          {bottomBar}
        </div>
      )}
    </div>
  );
}
