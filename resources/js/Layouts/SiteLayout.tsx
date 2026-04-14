import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { PageProps } from '@/types';
import CheckoutCredentialsBanner from '@/Components/CheckoutCredentialsBanner';
import { Button } from '@/Components/ui/button';
import { Menu, ShoppingBag, X } from 'lucide-react';

export default function SiteLayout({ children }: PropsWithChildren) {
    const { auth, site, shop } = usePage<PageProps>().props;
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { href: route('portfolio.index'), label: 'Портфолио' },
        { href: route('services.index'), label: 'Услуги' },
        { href: route('shop.index'), label: 'Мерч' },
    ];

    return (
        <div className="min-h-screen bg-black font-serif text-white">
            {/* Header */}
            <header className="relative z-50">
                <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-8 md:px-16 lg:py-10">
                    <Link href={route('home')} className="font-mono text-sm uppercase tracking-[0.35em] text-white/90 transition hover:text-white">
                        {site.title ?? 'ZAYNAP YAMAN'}
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden items-center gap-2 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2 text-lg text-white/60 transition-colors duration-200 hover:text-white"
                            >
                                {link.label}
                            </Link>
                        ))}

                        {auth.user ? (
                            <>
                                <Link href={route('client.dashboard')} className="px-4 py-2 text-lg text-white/60 transition hover:text-white">
                                    Кабинет
                                </Link>
                                {auth.user.role === 'admin' && (
                                    <Link href={route('admin.dashboard')} className="px-4 py-2 text-lg text-white/60 transition hover:text-white">
                                        Админка
                                    </Link>
                                )}
                            </>
                        ) : (
                            <Link href={route('login')} className="ml-2 flex items-center gap-2 px-4 py-2 text-lg text-white/60 transition hover:text-white">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                                Войти в профиль
                            </Link>
                        )}

                        <Link href={route('booking.create')}>
                            <Button size="default" className="ml-4">
                                Записаться на съёмку
                            </Button>
                        </Link>
                    </nav>

                    {/* Mobile menu button */}
                    <button
                        className="text-white md:hidden"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile nav */}
                {mobileOpen && (
                    <div className="absolute inset-x-0 top-full z-50 border-b border-white/[0.08] bg-black/95 px-8 py-6 backdrop-blur-xl md:hidden">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-xl text-white/70 transition hover:text-white"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {auth.user ? (
                                <Link href={route('client.dashboard')} className="text-xl text-white/70 transition hover:text-white">
                                    Кабинет
                                </Link>
                            ) : (
                                <Link href={route('login')} className="text-xl text-white/70 transition hover:text-white">
                                    Войти
                                </Link>
                            )}
                            <Link href={route('booking.create')}>
                                <Button className="mt-2 w-full">Записаться на съёмку</Button>
                            </Link>
                        </nav>
                    </div>
                )}
            </header>

            {/* Main content */}
            <main>
                <div className="mx-auto max-w-[1400px] px-8 pt-2 md:px-16">
                    <CheckoutCredentialsBanner />
                </div>

                {children}
            </main>

            {shop.cartItemCount > 0 && (
                <Link
                    href={route('shop.cart')}
                    className="fixed bottom-6 right-6 z-[70] flex h-14 min-w-14 items-center justify-center rounded-full border border-brand/30 bg-black/80 px-4 text-white shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-brand hover:bg-black"
                >
                    <span className="relative flex items-center justify-center">
                        <ShoppingBag size={18} className="text-brand-light" />
                        <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 font-mono text-[10px] text-white">
                            {shop.cartItemCount}
                        </span>
                    </span>
                </Link>
            )}

            {/* Footer */}
            <footer id="footer" className="mt-20 border-t border-white/[0.08] bg-surface-raised">
                <div className="mx-auto max-w-[1400px] px-8 py-12 md:px-16">
                    {/* Navigation */}
                    <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
                        <Link href={route('portfolio.index')} className="text-lg text-white/60 transition hover:text-white">Портфолио</Link>
                        <Link href={route('services.index')} className="text-lg text-white/60 transition hover:text-white">Услуги</Link>
                        <Link href={route('shop.index')} className="text-lg text-white/60 transition hover:text-white">Мерч</Link>
                        <Link href={route('booking.create')} className="text-lg text-white/60 transition hover:text-white">Бронирование</Link>
                    </nav>

                    {/* Contacts */}
                    <div className="mt-10 flex flex-col items-center justify-between gap-6 md:flex-row">
                        <div className="flex flex-col gap-2 text-center md:text-left">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs uppercase tracking-wider text-white/40">Телефон:</span>
                                <a href={`tel:${site.phone ?? '+79966065620'}`} className="text-white/70 transition hover:text-white">
                                    {site.phone ?? '+7 996 606 56 20'}
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs uppercase tracking-wider text-white/40">Почта:</span>
                                <a href={`mailto:${site.email ?? 'zaynapyam@gmail.com'}`} className="text-white/70 transition hover:text-white">
                                    {site.email ?? 'zaynapyam@gmail.com'}
                                </a>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="flex gap-4">
                            {site.vk && (
                                <a href={site.vk} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-brand hover:text-brand">
                                    VK
                                </a>
                            )}
                            {site.telegram && (
                                <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-brand hover:text-brand">
                                    TG
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="mt-10 border-t border-white/[0.06] pt-6 text-center">
                        <p className="font-mono text-xs text-white/30">
                            &copy; {new Date().getFullYear()} {site.title ?? 'ZAYNAP YAMAN'}. Все права защищены.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
