import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border-ink bg-white text-ink',
        primary: 'border-cobalt bg-cobalt text-white',
        secondary: 'border-ink bg-citron text-ink',
        outline: 'border-ink bg-transparent text-ink',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
