import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/cn';

const badgeVariants = cva(
    'inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors',
    {
        variants: {
            variant: {
                default: 'bg-brand/15 text-brand-light',
                success: 'bg-emerald-500/15 text-emerald-400',
                warning: 'bg-amber-500/15 text-amber-400',
                danger: 'bg-red-500/15 text-red-400',
                info: 'bg-sky-500/15 text-sky-400',
                muted: 'bg-white/[0.06] text-white/50',
                outline: 'border border-white/15 text-white/60',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
