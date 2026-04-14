import { Head, Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { PageProps } from '@/types';
import CheckoutCredentialsBanner from '@/Components/CheckoutCredentialsBanner';
import { Menu, X, LogOut, User, ChevronRight, ArrowLeft, Sparkles, ShoppingBag } from 'lucide-react';
import CommandPalette from '@/Components/CommandPalette';

type Props = PropsWithChildren<{
    title: string;
    links: Array<{ href: string; label: string; active: boolean; icon?: React.ReactNode; description?: string }>;
}>;

const siteNavLinks = [
    { href: 'portfolio.index', label: 'Портфолио' },
    { href: 'services.index', label: 'Услуги' },
    { href: 'shop.index', label: 'Мерч' },
];

export default function PanelLayout({ title, links, children }: Props) {
    const { auth, site, shop } = usePage<PageProps>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="admin-panel noise-overlay min-h-screen bg-black text-white">
            <Head title={title} />

            {/* ── Mobile top bar ───────────────────────────── */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3 lg:hidden">
                <Link
                    href={route('home')}
                    className="flex items-center gap-2 text-xs text-white/50 transition hover:text-white"
                >
                    <ArrowLeft size={14} className="text-brand" />
                    <span>На сайт</span>
                </Link>
                <div className="flex items-center gap-3">
                    <CommandPalette />
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="rounded-lg p-1.5 text-white/50 transition hover:bg-white/[0.05] hover:text-white"
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            <div className="relative z-10 mx-auto grid max-w-[1480px] lg:grid-cols-[280px_1fr]">
                {/* ── Sidebar ──────────────────────────────── */}
                <aside
                    className={`${
                        sidebarOpen ? 'block' : 'hidden'
                    } border-r border-white/[0.04] lg:block`}
                >
                    <div className="sticky top-0 flex h-screen flex-col overflow-y-auto px-5 py-6">
                        {/* Brand / back link */}
                        <Link
                            href={route('home')}
                            className="group mb-2 hidden items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/[0.03] lg:flex"
                        >
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand/30 to-brand/5">
                                <Sparkles size={16} className="text-brand-light" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold leading-tight text-white/90">
                                    {(site as any)?.title ?? 'ZAYNAP YAMAN'}
                                </p>
                                <p className="text-[11px] text-white/30">
                                    {auth.user?.role === 'admin' ? 'Админ-панель' : 'Личный кабинет'}
                                </p>
                            </div>
                        </Link>

                        {/* User card */}
                        <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand/25 to-brand-light/10 text-brand-light">
                                    <User size={17} />
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-white/90">{auth.user?.name}</p>
                                    <p className="truncate text-[11px] text-white/30">{auth.user?.email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className="mt-6 flex-1 space-y-1">
                            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/20">
                                Навигация
                            </p>
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`admin-nav-item ${link.active ? 'active text-white' : 'text-white/45 hover:text-white/80'}`}
                                >
                                    <span className={link.active ? 'text-brand-light' : 'text-white/25'}>
                                        {link.icon}
                                    </span>
                                    <span className="flex-1 text-[13px]">{link.label}</span>
                                    {link.active && (
                                        <ChevronRight size={13} className="text-brand/60" />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        {/* Quick site links */}
                        <div className="mt-auto space-y-1 border-t border-white/[0.04] pt-4">
                            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/20">
                                Быстрый доступ
                            </p>
                            {siteNavLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={route(link.href)}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/30 transition hover:bg-white/[0.03] hover:text-white/60"
                                >
                                    <ArrowLeft size={11} />
                                    {link.label}
                                </Link>
                            ))}

                            <div className="mt-3 flex items-center gap-2 border-t border-white/[0.04] pt-3">
                                <Link
                                    href={route('client.profile')}
                                    className="flex flex-1 items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/30 transition hover:text-white/60"
                                >
                                    <User size={12} /> Личные данные
                                </Link>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/30 transition hover:text-red-400"
                                >
                                    <LogOut size={12} /> Выйти
                                </Link>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* ── Main content area ────────────────────── */}
                <main className="min-w-0">
                    {/* Toolbar */}
                    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/[0.04] bg-black/80 px-8 py-4 backdrop-blur-xl">
                        <div className="flex items-center gap-3">
                            <div className="hidden h-2 w-2 rounded-full bg-brand shadow-[0_0_8px_rgba(68,134,148,0.6)] lg:block" />
                            <h1 className="text-lg font-semibold text-white/90">{title}</h1>
                        </div>
                        <div className="hidden lg:block">
                            <CommandPalette />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 lg:p-8">
                        <div className="mx-auto max-w-[1100px] space-y-6">
                            <CheckoutCredentialsBanner />
                            {children}
                        </div>
                    </div>
                </main>
            </div>

            {auth.user?.role === 'client' && shop.cartItemCount > 0 && (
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
        </div>
    );
}
