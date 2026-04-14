import { InertiaLinkProps, Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}: InertiaLinkProps & { active?: boolean }) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-2 py-2 pe-4 ps-3 ${
                active
                    ? 'border-brand bg-brand/10 text-white'
                    : 'border-transparent text-white/50 hover:border-white/20 hover:bg-white/[0.03] hover:text-white'
            } text-base transition duration-200 focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
