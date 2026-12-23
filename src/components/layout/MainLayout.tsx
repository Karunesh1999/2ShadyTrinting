import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AppHeader } from '../common/AppHeader';
import { BottomNavigation } from '../common/BottomNavigation';

interface MainLayoutProps {
  children: ReactNode;
  headerVariant?: 'home' | 'secondary';
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: ReactNode;
}

export function MainLayout({
  children,
  headerVariant = 'home',
  title,
  subtitle,
  showBack = false,
  rightAction,
}: MainLayoutProps) {
  return (
    <div className="app-shell flex flex-col">
      <AppHeader
        variant={headerVariant}
        title={title}
        subtitle={subtitle}
        showBack={showBack}
        rightAction={rightAction}
      />
      <motion.main
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="flex-1 pb-24"
      >
        {children}
      </motion.main>
      <BottomNavigation />
    </div>
  );
}
