import { createElement, ReactNode, CSSProperties } from 'react';
import useScrollReveal from '@/hooks/useScrollReveal';

type Animation = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-in';

interface ScrollRevealProps {
    children: ReactNode;
    animation?: Animation;
    delay?: number;
    duration?: number;
    className?: string;
    as?: keyof JSX.IntrinsicElements;
    threshold?: number;
    rootMargin?: string;
}

const hiddenTransforms: Record<Animation, string> = {
    'fade-up': 'translateY(32px)',
    'fade-in': 'none',
    'slide-left': 'translateX(-40px)',
    'slide-right': 'translateX(40px)',
    'scale-in': 'scale(0.92)',
};

export default function ScrollReveal({
    children,
    animation = 'fade-up',
    delay = 0,
    duration = 700,
    className = '',
    as = 'div',
    threshold,
    rootMargin,
}: ScrollRevealProps) {
    const { ref, isVisible } = useScrollReveal({ threshold, rootMargin });

    const style: CSSProperties = {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : hiddenTransforms[animation],
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
    };

    return createElement(as, { ref, style, className }, children);
}
