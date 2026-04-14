import {
    forwardRef,
    InputHTMLAttributes,
    useEffect,
    useImperativeHandle,
    useRef,
} from 'react';
import { cn } from '@/shared/cn';

export default forwardRef(function TextInput(
    {
        type = 'text',
        className = '',
        isFocused = false,
        ...props
    }: InputHTMLAttributes<HTMLInputElement> & { isFocused?: boolean },
    ref,
) {
    const localRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={cn(
                'w-full rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 font-mono text-sm text-white placeholder-white/30 transition-all duration-200',
                'focus:border-brand/50 focus:bg-white/[0.06] focus:outline-none focus:ring-1 focus:ring-brand/30',
                className
            )}
            ref={localRef}
        />
    );
});
