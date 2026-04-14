import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/cn';

export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={cn(
                'inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 font-serif text-base font-medium text-white transition-all duration-300 hover:bg-brand-light hover:shadow-[0_0_24px_rgba(68,134,148,0.35)] focus:outline-none focus:ring-1 focus:ring-brand/50',
                disabled && 'pointer-events-none opacity-40',
                className
            )}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
