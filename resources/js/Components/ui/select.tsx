import * as React from 'react';
import { cn } from '@/shared/cn';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, children, ...props }, ref) => (
        <select
            className={cn(
                'w-full rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 font-mono text-sm text-white transition-all duration-200',
                'focus:border-brand/50 focus:bg-white/[0.06] focus:outline-none focus:ring-1 focus:ring-brand/30',
                'disabled:cursor-not-allowed disabled:opacity-40',
                '[&>option]:bg-surface-raised [&>option]:text-white',
                className
            )}
            ref={ref}
            {...props}
        >
            {children}
        </select>
    )
);
Select.displayName = 'Select';

export { Select };
