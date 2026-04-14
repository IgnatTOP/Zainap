import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/cn';

export default function DangerButton({
    className = '',
    disabled,
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={cn(
                'inline-flex items-center justify-center rounded-full bg-red-600/80 px-6 py-3 font-serif text-base text-white transition-all duration-300 hover:bg-red-600 focus:outline-none focus:ring-1 focus:ring-red-500/50',
                disabled && 'pointer-events-none opacity-40',
                className
            )}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
