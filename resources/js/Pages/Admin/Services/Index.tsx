import PanelLayout from '@/Layouts/PanelLayout';
import { Service } from '@/shared/types';
import { money } from '@/shared/lib';
import { getAdminLinks } from '@/shared/admin-links';
import { useForm, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Label } from '@/Components/ui/label';
import Checkbox from '@/Components/Checkbox';
import Modal from '@/Components/Modal';
import { Trash2, Plus, Layers, Edit2, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function AdminServicesIndex({ services }: { services: Service[] }) {
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [isCreating, setIsCreating] = useState(false);

    const closeModal = () => {
        setEditingService(null);
        setIsCreating(false);
    };

    return (
        <PanelLayout title="Тарифы и услуги" links={getAdminLinks('services')}>
            <div className="flex items-center justify-between mb-6">
                <Button onClick={() => setIsCreating(true)} className="gap-2">
                    <Plus size={16} /> Добавить тариф
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, i) => (
                    <ServiceCard key={service.id} service={service} index={i} onEdit={() => setEditingService(service)} />
                ))}
            </div>

            <Modal show={isCreating || !!editingService} onClose={closeModal} maxWidth="2xl">
                <ServiceFormModal 
                    service={editingService || undefined}
                    onClose={closeModal}
                />
            </Modal>
        </PanelLayout>
    );
}

function ServiceCard({ service, index, onEdit }: { service: Service; index: number; onEdit: () => void }) {
    return (
        <div
            className="stagger-item glow-hover flex flex-col rounded-2xl border border-white/[0.06] bg-surface-raised cursor-pointer transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={onEdit}
        >
            <div className="h-1 rounded-t-2xl bg-gradient-to-r from-violet-500/40 via-brand/30 to-transparent" />
            
            <div className="flex flex-col flex-1 p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-violet-500/5">
                        <Layers size={18} className="text-violet-400/70" />
                    </div>
                    <div className="flex items-center gap-2">
                        {!service.is_active && (
                            <span className="rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-white/50 border border-white/5 backdrop-blur-md flex items-center gap-1">
                                <EyeOff size={10} /> Скрыт
                            </span>
                        )}
                        <button
                            type="button"
                            className="flex items-center justify-center h-8 w-8 rounded-lg text-white/30 hover:bg-white/[0.04] hover:text-white/80 transition"
                            onClick={(e) => { e.stopPropagation(); onEdit(); }}
                        >
                            <Edit2 size={14} />
                        </button>
                    </div>
                </div>

                <div className="flex-1">
                    <h2 className="text-[17px] font-semibold text-white/90">
                        {service.title}
                    </h2>
                    <p className="mt-1 text-sm text-white/40 line-clamp-3">
                        {service.short_description || service.description || 'Без описания'}
                    </p>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-white/[0.06] pt-4">
                    <div>
                        <p className="text-[11px] text-white/30 uppercase tracking-wider mb-1">Стоимость</p>
                        <span className="text-lg font-bold text-white/90">{money(service.price)}</span>
                    </div>
                    <div className="text-right">
                        <p className="text-[11px] text-white/30 uppercase tracking-wider mb-1">Длительность</p>
                        <span className="text-sm font-medium text-white/70">{service.duration_minutes} мин</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ServiceFormModal({ service, onClose }: { service?: Service; onClose: () => void }) {
    const form = useForm({
        title: service?.title ?? '',
        price: service?.price ?? 0,
        duration_minutes: service?.duration_minutes ?? 120,
        short_description: service?.short_description ?? '',
        description: service?.description ?? '',
        includes_text: service?.includes?.join('\n') ?? '',
        sort_order: 0,
        is_active: service?.is_active ?? true,
    });

    const submit = (e: React.FormEvent | React.MouseEvent) => {
        e.preventDefault();
        if (service) {
            form.patch(route('admin.services.update', service.id), { onSuccess: onClose });
            return;
        }
        form.post(route('admin.services.store'), { onSuccess: onClose });
    };

    return (
        <div className="flex max-h-[85vh] flex-col overflow-hidden">
            <div className="border-b border-white/[0.06] bg-surface-raised p-6">
                <h2 className="text-lg font-semibold text-white">
                    {service ? 'Редактировать тариф' : 'Новый тариф'}
                </h2>
            </div>
            
            <form onSubmit={submit} className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Название публикации</Label>
                        <Input placeholder="Название тарифа" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1 space-y-2">
                            <Label>Цена</Label>
                            <Input type="number" placeholder="0" value={form.data.price} onChange={(e) => form.setData('price', Number(e.target.value))} />
                        </div>
                        <div className="w-24 space-y-2">
                            <Label>Минуты</Label>
                            <Input type="number" placeholder="120" value={form.data.duration_minutes} onChange={(e) => form.setData('duration_minutes', Number(e.target.value))} />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Короткое описание (в карточке)</Label>
                    <Input placeholder="До 100 символов..." value={form.data.short_description} onChange={(e) => form.setData('short_description', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label>Подробное описание (на странице)</Label>
                    <Textarea placeholder="Что входит в съемку, особенности..." rows={4} value={form.data.description} onChange={(e) => form.setData('description', e.target.value)} />
                </div>
                
                <div className="space-y-2 rounded-xl bg-white/[0.02] border border-white/[0.04] p-5">
                    <Label>Что входит в съемку (список)</Label>
                    <p className="text-[11px] text-white/40 mb-3">Введите каждый пункт с новой строки.</p>
                    <Textarea placeholder={`Креативная концепция\nMoodboard\nРетушь 10 кадров`} rows={5} value={form.data.includes_text} onChange={(e) => form.setData('includes_text', e.target.value)} className="bg-transparent" />
                </div>

                <label className="flex items-center gap-3 text-sm text-white/80 border-t border-white/[0.06] pt-6">
                    <Checkbox checked={form.data.is_active} onChange={(e) => form.setData('is_active', e.target.checked)} />
                    Отображать тариф для клиентов
                </label>
            </form>
            
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-surface-raised px-6 py-4">
                {service ? (
                    <Button
                        type="button"
                        variant="danger"
                        onClick={() => {
                            if (confirm('Удалить этот тариф? Это приведет к ошибкам в существующих бронированиях!')) {
                                router.delete(route('admin.services.destroy', service.id), { onSuccess: onClose });
                            }
                        }}
                    >
                        <Trash2 size={16} className="mr-2" /> Удалить
                    </Button>
                ) : <div />}
                
                <div className="flex gap-3">
                    <Button type="button" variant="secondary" onClick={onClose}>Отмена</Button>
                    <Button onClick={submit} disabled={form.processing}>
                        Сохранить
                    </Button>
                </div>
            </div>
        </div>
    );
}
