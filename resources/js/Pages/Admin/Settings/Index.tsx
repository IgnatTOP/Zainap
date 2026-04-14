import PanelLayout from '@/Layouts/PanelLayout';
import { getAdminLinks } from '@/shared/admin-links';
import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Settings, Globe, ToggleLeft, Save, ShoppingBag, Heart, ThumbsUp } from 'lucide-react';

export default function AdminSettingsIndex({
    site,
    modules,
}: {
    site: Record<string, string>;
    modules: Record<string, boolean>;
}) {
    const form = useForm({
        title: site.title ?? '',
        subtitle: site.subtitle ?? '',
        phone: site.phone ?? '',
        email: site.email ?? '',
        instagram: site.instagram ?? '',
        vk: site.vk ?? '',
        telegram: site.telegram ?? '',
        shop_enabled: modules.shop_enabled ?? true,
        bonus_enabled: modules.bonus_enabled ?? false,
        likes_enabled: modules.likes_enabled ?? false,
    });

    return (
        <PanelLayout title="Настройки сайта" links={getAdminLinks('settings')}>
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    form.put(route('admin.settings.update'));
                }}
                className="space-y-6"
            >
                {/* Basic info */}
                <div className="rounded-2xl border border-white/[0.06] bg-surface-raised overflow-hidden stagger-item" style={{ animationDelay: '0ms' }}>
                    <div className="h-0.5 bg-gradient-to-r from-brand/40 to-transparent" />
                    <div className="p-6 space-y-5">
                        <div className="admin-section-header">
                            <div className="icon-box">
                                <Settings size={18} />
                            </div>
                            <div>
                                <h2 className="text-[15px] font-semibold text-white/90">Основная информация</h2>
                                <p className="text-[12px] text-white/30">Название и описание вашего сайта</p>
                            </div>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Название сайта</Label>
                                <Input placeholder="ZAYNAP YAMAN" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Подзаголовок</Label>
                                <Input placeholder="Fashion photographer" value={form.data.subtitle} onChange={(e) => form.setData('subtitle', e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contacts */}
                <div className="rounded-2xl border border-white/[0.06] bg-surface-raised overflow-hidden stagger-item" style={{ animationDelay: '80ms' }}>
                    <div className="h-0.5 bg-gradient-to-r from-violet-500/40 to-transparent" />
                    <div className="p-6 space-y-5">
                        <div className="admin-section-header">
                            <div className="icon-box" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(139,92,246,0.05))' }}>
                                <Globe size={18} className="text-violet-400" />
                            </div>
                            <div>
                                <h2 className="text-[15px] font-semibold text-white/90">Контакты и соцсети</h2>
                                <p className="text-[12px] text-white/30">Как с вами связаться</p>
                            </div>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Телефон</Label>
                                <Input placeholder="+7 996 606 56 20" value={form.data.phone} onChange={(e) => form.setData('phone', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input placeholder="zaynapyam@gmail.com" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Instagram</Label>
                            <Input placeholder="https://instagram.com/..." value={form.data.instagram} onChange={(e) => form.setData('instagram', e.target.value)} />
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label>VK</Label>
                                <Input placeholder="https://vk.com/..." value={form.data.vk} onChange={(e) => form.setData('vk', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Telegram</Label>
                                <Input placeholder="https://t.me/..." value={form.data.telegram} onChange={(e) => form.setData('telegram', e.target.value)} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Modules */}
                <div className="rounded-2xl border border-white/[0.06] bg-surface-raised overflow-hidden stagger-item" style={{ animationDelay: '160ms' }}>
                    <div className="h-0.5 bg-gradient-to-r from-emerald-500/40 to-transparent" />
                    <div className="p-6 space-y-5">
                        <div className="admin-section-header">
                            <div className="icon-box" style={{ background: 'linear-gradient(135deg, rgba(52,211,153,0.2), rgba(52,211,153,0.05))' }}>
                                <ToggleLeft size={18} className="text-emerald-400" />
                            </div>
                            <div>
                                <h2 className="text-[15px] font-semibold text-white/90">Модули</h2>
                                <p className="text-[12px] text-white/30">Включите или отключите функции сайта</p>
                            </div>
                        </div>
                        <div className="grid gap-3 md:grid-cols-3">
                            <ToggleModule
                                label="Магазин"
                                description="Продажа товаров"
                                icon={<ShoppingBag size={16} />}
                                checked={form.data.shop_enabled}
                                onChange={(val) => form.setData('shop_enabled', val)}
                                color="emerald"
                            />
                            <ToggleModule
                                label="Бонусы"
                                description="Система лояльности"
                                icon={<Heart size={16} />}
                                checked={form.data.bonus_enabled}
                                onChange={(val) => form.setData('bonus_enabled', val)}
                                color="pink"
                            />
                            <ToggleModule
                                label="Лайки"
                                description="Рейтинг проектов"
                                icon={<ThumbsUp size={16} />}
                                checked={form.data.likes_enabled}
                                onChange={(val) => form.setData('likes_enabled', val)}
                                color="blue"
                            />
                        </div>
                    </div>
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Save size={16} className="mr-2" />
                    Сохранить настройки
                </Button>
            </form>
        </PanelLayout>
    );
}

function ToggleModule({
    label,
    description,
    icon,
    checked,
    onChange,
    color,
}: {
    label: string;
    description: string;
    icon: React.ReactNode;
    checked: boolean;
    onChange: (val: boolean) => void;
    color: string;
}) {
    const colorClasses: Record<string, { bg: string; active: string; icon: string }> = {
        emerald: { bg: 'border-emerald-500/20 bg-emerald-500/[0.04]', active: 'bg-emerald-500', icon: 'text-emerald-400' },
        pink: { bg: 'border-pink-500/20 bg-pink-500/[0.04]', active: 'bg-pink-500', icon: 'text-pink-400' },
        blue: { bg: 'border-blue-500/20 bg-blue-500/[0.04]', active: 'bg-blue-500', icon: 'text-blue-400' },
    };

    const c = colorClasses[color] ?? colorClasses.emerald;

    return (
        <button
            type="button"
            onClick={() => onChange(!checked)}
            className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                checked
                    ? `${c.bg} hover:opacity-90`
                    : 'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] opacity-60'
            }`}
        >
            <span className={checked ? c.icon : 'text-white/25'}>
                {icon}
            </span>
            <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${checked ? 'text-white/90' : 'text-white/50'}`}>{label}</p>
                <p className="text-[11px] text-white/25 truncate">{description}</p>
            </div>
            <div className={`toggle-switch ${checked ? 'on' : ''}`}>
                <div className="toggle-knob" />
            </div>
        </button>
    );
}
