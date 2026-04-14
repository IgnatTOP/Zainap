import { LabelHTMLAttributes } from 'react';
import { cn } from '@/shared/cn';

export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}: LabelHTMLAttributes<HTMLLabelElement> & { value?: string }) {
    return (
        <label
            {...props}
            className={cn(
                'block font-mono text-xs uppercase tracking-[0.2em] text-white/50',
                className
            )}
        >
            {value ? value : children}
        </label>
    );
}
