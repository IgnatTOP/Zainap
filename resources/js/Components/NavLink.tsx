import { InertiaLinkProps, Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}: InertiaLinkProps & { active: boolean }) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium leading-5 transition duration-200 focus:outline-none ' +
                (active
                    ? 'border-brand text-white'
                    : 'border-transparent text-white/50 hover:border-white/20 hover:text-white') +
                ' ' + className
            }
        >
            {children}
        </Link>
    );
}
