import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/shared/cn';

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap font-serif text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand/50 disabled:pointer-events-none disabled:opacity-40',
    {
        variants: {
            variant: {
                default: 'rounded-full bg-brand text-white hover:bg-brand-light hover:shadow-[0_0_24px_rgba(68,134,148,0.35)]',
                secondary: 'rounded-full border border-white/15 text-white/80 hover:border-white/30 hover:text-white',
                ghost: 'text-white/60 hover:text-white hover:bg-white/5 rounded-xl',
                danger: 'rounded-full bg-red-600/80 text-white hover:bg-red-600',
                link: 'text-brand underline-offset-4 hover:underline',
            },
            size: {
                default: 'px-7 py-3',
                sm: 'px-5 py-2 text-sm',
                lg: 'px-9 py-4 text-lg',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
