import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/cn';

export default function SecondaryButton({
    type = 'button',
    className = '',
    disabled,
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            type={type}
            className={cn(
                'inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 font-serif text-base text-white/80 transition-all duration-300 hover:border-white/30 hover:text-white focus:outline-none focus:ring-1 focus:ring-brand/30',
                disabled && 'pointer-events-none opacity-40',
                className
            )}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
