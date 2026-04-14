import PanelLayout from '@/Layouts/PanelLayout';
import { date } from '@/shared/lib';
import { Booking } from '@/shared/types';
import { getAdminLinks } from '@/shared/admin-links';
import { Link } from '@inertiajs/react';
import AnimatedCounter from '@/Components/AnimatedCounter';
import StatusDot, { getStatusVariant } from '@/Components/StatusDot';
import {
    Users, CalendarCheck, Layers, Image,
    ShoppingBag, Package, MessageSquareQuote, TrendingUp, Clock,
} from 'lucide-react';

const statMeta: Record<string, { label: string; icon: React.ElementType; color: string }> = {
    users:             { label: 'Пользователи',       icon: Users,              color: 'from-blue-500/20 to-blue-500/5' },
    bookings:          { label: 'Бронирования',        icon: CalendarCheck,      color: 'from-emerald-500/20 to-emerald-500/5' },
    services:          { label: 'Тарифы',              icon: Layers,             color: 'from-violet-500/20 to-violet-500/5' },
    portfolioProjects: { label: 'Проекты портфолио',   icon: Image,              color: 'from-amber-500/20 to-amber-500/5' },
    products:          { label: 'Товары',              icon: ShoppingBag,        color: 'from-rose-500/20 to-rose-500/5' },
    orders:            { label: 'Заказы',              icon: Package,            color: 'from-cyan-500/20 to-cyan-500/5' },
    testimonials:      { label: 'Отзывы',              icon: MessageSquareQuote, color: 'from-pink-500/20 to-pink-500/5' },
};

export default function AdminDashboard({
    stats,
    recentBookings,
}: {
    stats: Record<string, number>;
    recentBookings: Booking[];
}) {
    const entries = Object.entries(stats);

    return (
        <PanelLayout title="Обзор" links={getAdminLinks('dashboard')}>
            {/* ── Bento stat grid ─────────────────────────── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {entries.map(([key, value], i) => {
                    const meta = statMeta[key];
                    const Icon = meta?.icon ?? TrendingUp;
                    const gradient = meta?.color ?? 'from-brand/20 to-brand/5';

                    return (
                        <div
                            key={key}
                            className={`admin-stat-card glow-hover stagger-item ${
                                i < 2 ? 'sm:col-span-1 lg:col-span-2' : ''
                            }`}
                            style={{ animationDelay: `${i * 80}ms` }}
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wider text-white/35">
                                        {meta?.label ?? key}
                                    </p>
                                    <AnimatedCounter
                                        value={value}
                                        className="mt-3 block text-4xl font-bold tracking-tight text-white"
                                    />
                                </div>
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient}`}>
                                    <Icon size={20} className="text-white/60" />
                                </div>
                            </div>
                            {/* subtle gradient strip at bottom */}
                            <div className={`mt-4 h-0.5 rounded-full bg-gradient-to-r ${gradient} opacity-60`} />
                        </div>
                    );
                })}
            </div>

            {/* ── Recent bookings timeline ─────────────────── */}
            <div className="rounded-2xl border border-white/[0.06] bg-surface-raised p-6">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand/20 to-brand/5">
                        <Clock size={16} className="text-brand-light" />
                    </div>
                    <h2 className="text-lg font-semibold">Последние заявки</h2>
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-white/40">
                        {recentBookings.length}
                    </span>
                </div>

                {recentBookings.length === 0 ? (
                    <p className="py-8 text-center text-sm text-white/25">Заявок пока нет</p>
                ) : (
                    <div className="timeline-line space-y-0">
                        {recentBookings.map((booking, i) => (
                            <Link
                                key={booking.id}
                                href={`${route('admin.bookings.index')}#booking-${booking.id}`}
                                className="stagger-item glow-hover relative flex items-center gap-5 py-4 transition-all hover:bg-white/[0.02] rounded-xl px-3 -mx-3"
                                style={{ animationDelay: `${(entries.length + i) * 80 + 200}ms` }}
                            >
                                {/* Timeline line */}
                                {i !== recentBookings.length - 1 && (
                                    <div className="absolute left-[29px] top-12 bottom-0 w-[1px] bg-white/[0.06] -mb-4" />
                                )}

                                {/* Timeline dot */}
                                <div className="relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-surface-raised">
                                    <StatusDot variant={getStatusVariant(booking.status)} />
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-white/90">{booking.customer_name}</p>
                                    <p className="mt-0.5 text-[12px] text-white/35">{booking.service.title}</p>
                                </div>

                                {/* Date */}
                                <span className="flex-shrink-0 text-[11px] text-white/25">
                                    {date(booking.shoot_date)}
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </PanelLayout>
    );
}
