import * as React from 'react';
import { cn } from '@/shared/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, ...props }, ref) => (
        <textarea
            className={cn(
                'w-full rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 font-mono text-sm text-white placeholder-white/30 transition-all duration-200 resize-none',
                'focus:border-brand/50 focus:bg-white/[0.06] focus:outline-none focus:ring-1 focus:ring-brand/30',
                'disabled:cursor-not-allowed disabled:opacity-40',
                className
            )}
            ref={ref}
            {...props}
        />
    )
);
Textarea.displayName = 'Textarea';

export { Textarea };
