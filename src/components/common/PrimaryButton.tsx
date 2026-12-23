import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface PrimaryButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function PrimaryButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...rest
}: PrimaryButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-btn transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 disabled:opacity-50 disabled:pointer-events-none select-none';

  const variants: Record<NonNullable<PrimaryButtonProps['variant']>, string> = {
    primary: 'bg-brand-red text-white hover:bg-brand-red-dark shadow-button',
    secondary: 'bg-brand-black text-white hover:bg-brand-charcoal',
    outline:
      'bg-brand-surface text-brand-black border border-brand-border hover:bg-neutral-50',
    ghost: 'bg-transparent text-brand-black hover:bg-neutral-100',
  };

  const sizes: Record<NonNullable<PrimaryButtonProps['size']>, string> = {
    sm: 'text-xs px-3.5 py-2',
    md: 'text-sm px-4 py-3',
    lg: 'text-[15px] px-5 py-3.5',
  };

  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.98 }}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...rest}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      <span>{children}</span>
    </motion.button>
  );
}
