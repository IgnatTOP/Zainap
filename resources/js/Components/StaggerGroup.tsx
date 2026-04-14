import { Children, cloneElement, isValidElement, ReactNode, CSSProperties } from 'react';
import useScrollReveal from '@/hooks/useScrollReveal';

interface StaggerGroupProps {
    children: ReactNode;
    staggerDelay?: number;
    duration?: number;
    className?: string;
    as?: keyof JSX.IntrinsicElements;
    threshold?: number;
    rootMargin?: string;
}

export default function StaggerGroup({
    children,
    staggerDelay = 80,
    duration = 600,
    className = '',
    as: Tag = 'div',
    threshold = 0.1,
    rootMargin,
}: StaggerGroupProps) {
    const { ref, isVisible } = useScrollReveal({ threshold, rootMargin });

    const styledChildren = Children.map(children, (child, i) => {
        if (!isValidElement(child)) return child;

        const style: CSSProperties = {
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'none' : 'translateY(24px)',
            transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${i * staggerDelay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${i * staggerDelay}ms`,
        };

        return cloneElement(child as React.ReactElement<{ style?: CSSProperties }>, {
            style: { ...(child.props as { style?: CSSProperties }).style, ...style },
        });
    });

    return (
        // @ts-expect-error dynamic tag
        <Tag ref={ref} className={className}>
            {styledChildren}
        </Tag>
    );
}
