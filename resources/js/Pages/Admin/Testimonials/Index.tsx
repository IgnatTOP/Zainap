import PanelLayout from '@/Layouts/PanelLayout';
import { Testimonial } from '@/shared/types';
import { storageUrl } from '@/shared/lib';
import { getAdminLinks } from '@/shared/admin-links';
import { useForm, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Label } from '@/Components/ui/label';
import { SingleFileUpload } from '@/Components/ui/file-upload';
import ViewToggle, { ViewMode } from '@/Components/ViewToggle';
import Checkbox from '@/Components/Checkbox';
import Modal from '@/Components/Modal';
import { Trash2, Plus, Quote, EyeOff, User, Edit2 } from 'lucide-react';
import { useState } from 'react';

export default function AdminTestimonialsIndex({ testimonials }: { testimonials: Testimonial[] }) {
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
    const [isCreating, setIsCreating] = useState(false);

    const closeModal = () => {
        setEditingTestimonial(null);
        setIsCreating(false);
    };

    return (
        <PanelLayout title="Отзывы" links={getAdminLinks('testimonials')}>
            <div className="flex items-center justify-between mb-6">
                <Button onClick={() => setIsCreating(true)} className="gap-2">
                    <Plus size={16} /> Добавить отзыв
                </Button>
                <ViewToggle view={viewMode} onChange={setViewMode} />
            </div>

            <div className={viewMode === 'grid' ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
                {testimonials.map((testimonial, i) => (
                    viewMode === 'grid' ? (
                        <TestimonialGridCard key={testimonial.id} testimonial={testimonial} index={i} onEdit={() => setEditingTestimonial(testimonial)} />
                    ) : (
                        <TestimonialListCard key={testimonial.id} testimonial={testimonial} index={i} onEdit={() => setEditingTestimonial(testimonial)} />
                    )
                ))}
                {testimonials.length === 0 && (
                    <div className="col-span-full py-12 text-center text-white/40">
                        <Quote size={32} className="mx-auto mb-3 opacity-20" />
                        <p>Отзывов пока нет</p>
                    </div>
                )}
            </div>

            <Modal show={isCreating || !!editingTestimonial} onClose={closeModal} maxWidth="2xl">
                <TestimonialFormModal 
                    testimonial={editingTestimonial || undefined}
                    onClose={closeModal}
                />
            </Modal>
        </PanelLayout>
    );
}

function TestimonialGridCard({ testimonial, index, onEdit }: { testimonial: Testimonial; index: number; onEdit: () => void }) {
    return (
        <div
            className="stagger-item glow-hover relative flex flex-col rounded-2xl border border-white/[0.06] bg-surface-raised p-6 transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="quote-decoration" />

            <div className="relative z-10 flex items-center gap-3 mb-4">
                {testimonial.author_avatar ? (
                    <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-white/[0.08]">
                        <img
                            src={storageUrl(testimonial.author_avatar)}
                            alt={testimonial.author_name}
                            className="h-full w-full object-cover"
                        />
                    </div>
                ) : (
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500/20 to-pink-500/5">
                        <User size={16} className="text-pink-400/60" />
                    </div>
                )}
                <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold text-white/90 truncate flex items-center gap-2">
                        {testimonial.author_name}
                        {!testimonial.is_published && <EyeOff size={12} className="text-white/30" />}
                    </p>
                    {testimonial.review_date && (
                        <p className="text-[11px] text-white/30 truncate mt-0.5">{testimonial.review_date}</p>
                    )}
                </div>
                <Button variant="ghost" size="icon" onClick={onEdit} className="h-8 w-8 text-white/30 hover:text-white">
                    <Edit2 size={14} />
                </Button>
            </div>

            <p className="relative z-10 flex-1 text-[13px] leading-relaxed text-white/50 line-clamp-4">
                {testimonial.content}
            </p>
        </div>
    );
}

function TestimonialListCard({ testimonial, index, onEdit }: { testimonial: Testimonial; index: number; onEdit: () => void }) {
    return (
        <div
            className="stagger-item glow-hover group flex items-center gap-4 rounded-xl border border-white/[0.04] bg-surface-raised p-3 transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 30}ms` }}
        >
            {testimonial.author_avatar ? (
                <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-white/[0.02]">
                    <img
                        src={storageUrl(testimonial.author_avatar)}
                        alt={testimonial.author_name}
                        className="h-full w-full object-cover"
                    />
                </div>
            ) : (
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500/10 to-transparent">
                    <User size={16} className="text-pink-400/40" />
                </div>
            )}
            <div className="min-w-0 w-40 flex-shrink-0 border-r border-white/[0.04] pr-4">
                <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white/90 truncate">{testimonial.author_name}</p>
                    {!testimonial.is_published && <EyeOff size={10} className="text-white/30" />}
                </div>
                <p className="text-[11px] text-white/30 truncate mt-0.5">{testimonial.review_date || 'Без даты'}</p>
            </div>
            <p className="flex-1 text-[12px] text-white/40 truncate italic pr-4">
                "{testimonial.content}"
            </p>
            <Button variant="ghost" size="sm" onClick={onEdit} className="text-white/40 hover:text-white gap-1.5 px-3">
                <Edit2 size={12} /> <span className="hidden md:inline">Редактировать</span>
            </Button>
        </div>
    );
}

function TestimonialFormModal({ testimonial, onClose }: { testimonial?: Testimonial; onClose: () => void }) {
    const form = useForm({
        author_name: testimonial?.author_name ?? '',
        content: testimonial?.content ?? '',
        author_avatar: testimonial?.author_avatar ?? '',
        review_date: testimonial?.review_date ?? '',
        sort_order: 0,
        is_published: testimonial?.is_published ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (testimonial) {
            form.patch(route('admin.testimonials.update', testimonial.id), { onSuccess: onClose });
            return;
        }
        form.post(route('admin.testimonials.store'), { onSuccess: onClose });
    };

    return (
        <div className="flex max-h-[85vh] flex-col overflow-hidden">
            <div className="border-b border-white/[0.06] bg-surface-raised p-6">
                <h2 className="text-lg font-semibold text-white">
                    {testimonial ? 'Редактировать отзыв' : 'Новый отзыв'}
                </h2>
            </div>
            
            <form onSubmit={submit} className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Имя автора</Label>
                        <Input placeholder="Имя Фамилия" value={form.data.author_name} onChange={(e) => form.setData('author_name', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Дата отзыва</Label>
                        <Input type="date" value={form.data.review_date} onChange={(e) => form.setData('review_date', e.target.value)} />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Аватар автора</Label>
                    <SingleFileUpload
                        folder="avatars"
                        value={form.data.author_avatar}
                        onChange={(path) => form.setData('author_avatar', path)}
                        label="Загрузите фото профиля"
                        hint="Квадратное фото (мин. 200x200 px). Если нет, будет буква имени."
                        previewHeight="h-28"
                        className="max-w-[200px]"
                    />
                </div>
                
                <div className="space-y-2">
                    <Label>Контент отзыва</Label>
                    <Textarea placeholder="Что написал клиент..." rows={5} value={form.data.content} onChange={(e) => form.setData('content', e.target.value)} />
                </div>

                <label className="flex items-center gap-3 text-sm text-white/80 border-t border-white/[0.06] pt-6">
                    <Checkbox checked={form.data.is_published} onChange={(e) => form.setData('is_published', e.target.checked)} />
                    Показывать на сайте
                </label>
            </form>
            
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-surface-raised px-6 py-4">
                {testimonial ? (
                    <Button
                        type="button"
                        variant="danger"
                        onClick={() => {
                            if (confirm('Удалить этот отзыв?')) {
                                router.delete(route('admin.testimonials.destroy', testimonial.id), { onSuccess: onClose });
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
