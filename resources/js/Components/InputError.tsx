import { HTMLAttributes } from 'react';
import { cn } from '@/shared/cn';

export default function InputError({
    message,
    className = '',
    ...props
}: HTMLAttributes<HTMLParagraphElement> & { message?: string }) {
    return message ? (
        <p
            {...props}
            className={cn('font-mono text-xs text-red-400', className)}
        >
            {message}
        </p>
    ) : null;
}
