import PanelLayout from '@/Layouts/PanelLayout';
import { SiteUser } from '@/shared/types';
import { getAdminLinks } from '@/shared/admin-links';
import { money, storageUrl } from '@/shared/lib';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import ViewToggle, { ViewMode } from '@/Components/ViewToggle';
import { Search, User, ShoppingBag, Camera, Crown, Mail, Phone } from 'lucide-react';
import { useState } from 'react';

interface UserWithStats extends SiteUser {
    bookings_count: number;
    shop_orders_count: number;
    total_spent: number;
}

export default function AdminUsersIndex({ users }: { users: UserWithStats[] }) {
    const [search, setSearch] = useState('');
    const [viewMode, setViewMode] = useState<ViewMode>('grid');

    const filtered = users.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <PanelLayout title="Пользователи" links={getAdminLinks('users')}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="relative w-full sm:max-w-xs">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/20" />
                    <Input
                        className="pl-11 rounded-xl border-white/[0.06] bg-surface-raised w-full"
                        placeholder="Поиск по имени или email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <ViewToggle view={viewMode} onChange={setViewMode} className="hidden sm:flex" />
            </div>

            {filtered.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.06] bg-surface-raised py-16 text-center">
                    <User size={32} className="mx-auto mb-3 text-white/15" />
                    <p className="text-sm text-white/30">Пользователи не найдены</p>
                </div>
            ) : (
                <div className={viewMode === 'grid' ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
                    {filtered.map((user, i) => (
                        viewMode === 'grid' ? (
                            <UserGridCard key={user.id} user={user} index={i} />
                        ) : (
                            <UserListCard key={user.id} user={user} index={i} />
                        )
                    ))}
                </div>
            )}
        </PanelLayout>
    );
}

function UserGridCard({ user, index }: { user: UserWithStats; index: number }) {
    const isAdmin = user.role === 'admin';

    return (
        <div
            className="stagger-item glow-hover rounded-2xl border border-white/[0.06] bg-surface-raised p-5 transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-full ${
                    isAdmin
                        ? 'bg-gradient-to-br from-amber-500/25 to-amber-500/5'
                        : 'bg-gradient-to-br from-brand/25 to-brand/5'
                }`}>
                    {isAdmin ? (
                        <Crown size={17} className="text-amber-400/80" />
                    ) : (
                        <User size={17} className="text-brand-light/70" />
                    )}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[15px] font-semibold text-white/90 truncate">{user.name}</h3>
                        <Badge variant={isAdmin ? 'default' : 'muted'} className="text-[10px] px-2 py-0 border-transparent">
                            {isAdmin ? 'Админ' : 'Клиент'}
                        </Badge>
                    </div>
                    <p className="flex items-center gap-1.5 mt-0.5 text-[11px] text-white/30 truncate">
                        <Mail size={10} /> {user.email}
                    </p>
                    {user.phone && (
                        <p className="flex items-center gap-1.5 mt-0.5 text-[11px] text-white/20 truncate">
                            <Phone size={10} /> {user.phone}
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.04] pt-4">
                <div className="flex gap-4">
                    <div className="group flex items-center gap-1.5 text-[12px] transition hover:text-white">
                        <Camera size={12} className="text-white/25 group-hover:text-brand-light transition" />
                        <span className="text-white/50 group-hover:text-white transition">{user.bookings_count}</span>
                    </div>
                    <div className="group flex items-center gap-1.5 text-[12px] transition hover:text-white">
                        <ShoppingBag size={12} className="text-white/25 group-hover:text-emerald-400 transition" />
                        <span className="text-white/50 group-hover:text-white transition">{user.shop_orders_count}</span>
                    </div>
                </div>
                {user.total_spent > 0 && (
                    <span className="text-[13px] font-bold text-brand-light/90">
                        {money(user.total_spent)}
                    </span>
                )}
            </div>
        </div>
    );
}

function UserListCard({ user, index }: { user: UserWithStats; index: number }) {
    const isAdmin = user.role === 'admin';

    return (
        <div
            className="stagger-item glow-hover flex items-center gap-4 rounded-xl border border-white/[0.04] bg-surface-raised p-3 transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 30}ms` }}
        >
            <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                isAdmin
                    ? 'bg-gradient-to-br from-amber-500/15 to-amber-500/5'
                    : 'bg-white/[0.02]'
            }`}>
                {isAdmin ? <Crown size={16} className="text-amber-400/60" /> : <User size={16} className="text-white/20" />}
            </div>
            
            <div className="flex-1 min-w-0 grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                <div className="col-span-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <h3 className="text-[14px] font-medium text-white/90 truncate">{user.name}</h3>
                        {isAdmin && <Crown size={10} className="text-amber-400" />}
                    </div>
                </div>
                <div className="col-span-1 min-w-0">
                    <p className="text-[12px] text-white/40 flex flex-col gap-0.5">
                        <span className="truncate">{user.email}</span>
                        {user.phone && <span className="truncate opacity-50">{user.phone}</span>}
                    </p>
                </div>
                <div className="col-span-1 hidden md:flex min-w-0 justify-center gap-6">
                    <div className="flex flex-col items-center">
                        <Camera size={12} className="text-white/20 mb-1" />
                        <span className="text-[12px] text-white/40">{user.bookings_count}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <ShoppingBag size={12} className="text-white/20 mb-1" />
                        <span className="text-[12px] text-white/40">{user.shop_orders_count}</span>
                    </div>
                </div>
                <div className="col-span-1 hidden md:flex min-w-0 justify-end">
                    {user.total_spent > 0 ? (
                        <span className="text-[13px] font-semibold text-white/70">
                            {money(user.total_spent)}
                        </span>
                    ) : (
                        <span className="text-[12px] text-white/20">—</span>
                    )}
                </div>
            </div>
        </div>
    );
}
