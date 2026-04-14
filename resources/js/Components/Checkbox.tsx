import { InputHTMLAttributes } from 'react';
import { cn } from '@/shared/cn';

export default function Checkbox({
    className = '',
    ...props
}: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            type="checkbox"
            className={cn(
                'rounded border-white/20 bg-white/[0.04] text-brand shadow-sm focus:ring-brand/30 focus:ring-offset-0',
                className
            )}
        />
    );
}
