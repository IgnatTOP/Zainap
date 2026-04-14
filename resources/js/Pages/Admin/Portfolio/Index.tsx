import PanelLayout from '@/Layouts/PanelLayout';
import { PortfolioProject } from '@/shared/types';
import { getAdminLinks } from '@/shared/admin-links';
import { storageUrl } from '@/shared/lib';
import { useForm, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Select } from '@/Components/ui/select';
import { Label } from '@/Components/ui/label';
import { SingleFileUpload, FileUpload } from '@/Components/ui/file-upload';
import ViewToggle, { ViewMode } from '@/Components/ViewToggle';
import Checkbox from '@/Components/Checkbox';
import Modal from '@/Components/Modal';
import FocalPointPicker from '@/Components/admin/FocalPointPicker';
import SortableImageGrid from '@/Components/admin/SortableImageGrid';
import PortfolioPreview from '@/Components/admin/PortfolioPreview';
import * as Tabs from '@radix-ui/react-tabs';
import { Trash2, Plus, Image, Eye, EyeOff, LayoutTemplate, Crosshair, FileText, Images, Monitor } from 'lucide-react';
import { useState } from 'react';

export default function AdminPortfolioIndex({ projects }: { projects: PortfolioProject[] }) {
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
    const [isCreating, setIsCreating] = useState(false);

    const closeModal = () => {
        setEditingProject(null);
        setIsCreating(false);
    };

    return (
        <PanelLayout title="Портфолио" links={getAdminLinks('portfolio')}>
            <div className="flex items-center justify-between mb-6">
                <Button onClick={() => setIsCreating(true)} className="gap-2">
                    <Plus size={16} /> Новый кейс
                </Button>
                <ViewToggle view={viewMode} onChange={setViewMode} />
            </div>

            <div className={viewMode === 'grid' ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
                {projects.map((project, i) => (
                    viewMode === 'grid' ? (
                        <ProjectGridCard key={project.id} project={project} index={i} onEdit={() => setEditingProject(project)} />
                    ) : (
                        <ProjectListCard key={project.id} project={project} index={i} onEdit={() => setEditingProject(project)} />
                    )
                ))}
                {projects.length === 0 && (
                    <div className="col-span-full py-12 text-center text-white/40">
                        <LayoutTemplate size={32} className="mx-auto mb-3 opacity-20" />
                        <p>Нет проектов в портфолио</p>
                    </div>
                )}
            </div>

            <Modal show={isCreating || !!editingProject} onClose={closeModal} maxWidth={editingProject ? '5xl' : '2xl'}>
                <ProjectFormModal 
                    project={editingProject || undefined}
                    onClose={closeModal}
                />
            </Modal>
        </PanelLayout>
    );
}

function ProjectGridCard({ project, index, onEdit }: { project: PortfolioProject; index: number; onEdit: () => void }) {
    return (
        <div
            className="stagger-item glow-hover group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-surface-raised cursor-pointer transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={onEdit}
        >
            <div className="relative h-48 overflow-hidden bg-white/[0.02]">
                {project.cover_image ? (
                    <img
                        src={storageUrl(project.cover_image)}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <Image size={32} className="text-white/10" />
                    </div>
                )}
                {/* Status badges */}
                <div className="absolute left-3 top-3 flex gap-2">
                    {!project.is_published && (
                        <span className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium text-white/70 backdrop-blur-md">
                            <EyeOff size={12} /> Скрыт
                        </span>
                    )}
                </div>
                {/* Color preview row overlay */}
                <div className="absolute right-3 bottom-3 flex gap-1 rounded-full bg-black/40 p-1 backdrop-blur-md">
                    <div className="h-2 w-2 rounded-full" style={{ background: project.theme_background }} />
                    <div className="h-2 w-2 rounded-full" style={{ background: project.theme_accent }} />
                </div>
            </div>
            
            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white/90 line-clamp-1">{project.title}</h3>
                <p className="mt-1 flex-1 text-sm text-white/40 line-clamp-2">
                    {project.excerpt || project.subtitle || 'Без описания'}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[12px] text-white/30">
                    <span className="flex items-center gap-1.5">
                        <LayoutTemplate size={14} /> 
                        {project.layout_template.replace('-grid', '').replace('-', ' ')}
                    </span>
                    <span>{project.images_count || 0} фото</span>
                </div>
            </div>
        </div>
    );
}

function ProjectListCard({ project, index, onEdit }: { project: PortfolioProject; index: number; onEdit: () => void }) {
    return (
        <div
            className="stagger-item glow-hover group flex items-center gap-4 rounded-xl border border-white/[0.04] bg-surface-raised p-3 cursor-pointer transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 30}ms` }}
            onClick={onEdit}
        >
            <div className="h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-white/[0.02]">
                {project.cover_image ? (
                    <img
                        src={storageUrl(project.cover_image)}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center"><Image size={20} className="text-white/10" /></div>
                )}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h3 className="text-[15px] font-medium text-white/90 truncate">{project.title}</h3>
                    {!project.is_published && <EyeOff size={12} className="text-white/30" />}
                </div>
                <p className="text-[12px] text-white/40 truncate mt-0.5">
                    {project.excerpt || project.subtitle || 'Без описания'}
                </p>
            </div>
            <div className="hidden sm:flex items-center gap-6 px-4">
                <div className="flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2 py-1">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: project.theme_background }} />
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: project.theme_accent }} />
                </div>
                <div className="text-right">
                    <p className="text-[12px] text-white/60">{project.images_count || 0} фото</p>
                    <p className="text-[10px] text-white/30 uppercase tracking-wider">{project.layout_template}</p>
                </div>
            </div>
        </div>
    );
}

interface GalleryImageData {
    path: string;
    focal_x: number;
    focal_y: number;
}

function ProjectFormModal({ project, onClose }: { project?: PortfolioProject; onClose: () => void }) {
    const [coverFocalOpen, setCoverFocalOpen] = useState(false);

    const form = useForm({
        title: project?.title ?? '',
        excerpt: project?.excerpt ?? '',
        subtitle: project?.subtitle ?? '',
        description: project?.description ?? '',
        cover_image: project?.cover_image ?? '',
        cover_focal_x: project?.cover_focal_x ?? 50,
        cover_focal_y: project?.cover_focal_y ?? 30,
        layout_template: project?.layout_template ?? 'editorial-grid',
        theme_background: project?.theme_background ?? '#1B1C1D',
        theme_text: project?.theme_text ?? '#ffffff',
        theme_accent: project?.theme_accent ?? '#448694',
        seo_title: project?.title ?? '',
        seo_description: project?.excerpt ?? '',
        gallery_images: (project?.images?.map((img) => ({
            path: img.path,
            focal_x: img.focal_x ?? 50,
            focal_y: img.focal_y ?? 50,
        })) ?? []) as GalleryImageData[],
        is_published: project?.is_published ?? true,
    });

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (project) {
            form.patch(route('admin.portfolio.update', project.id), { onSuccess: onClose });
            return;
        }
        form.post(route('admin.portfolio.store'), { onSuccess: onClose });
    };

    return (
        <div className="flex max-h-[85vh] flex-col overflow-hidden">
            <div className="border-b border-white/[0.06] bg-surface-raised p-6">
                <h2 className="text-lg font-semibold text-white">
                    {project ? 'Редактировать кейс' : 'Новый кейс портфолио'}
                </h2>
            </div>

            <Tabs.Root defaultValue="details" className="flex flex-1 flex-col overflow-hidden">
                <Tabs.List className="flex shrink-0 border-b border-white/[0.06] bg-white/[0.02] px-6">
                    <Tabs.Trigger
                        value="details"
                        className="flex items-center gap-2 border-b-2 border-transparent px-4 py-3 text-sm text-white/50 transition data-[state=active]:border-brand data-[state=active]:text-white"
                    >
                        <FileText size={14} /> Детали
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="gallery"
                        className="flex items-center gap-2 border-b-2 border-transparent px-4 py-3 text-sm text-white/50 transition data-[state=active]:border-brand data-[state=active]:text-white"
                    >
                        <Images size={14} /> Галерея
                        {form.data.gallery_images.length > 0 && (
                            <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px]">
                                {form.data.gallery_images.length}
                            </span>
                        )}
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="preview"
                        className="flex items-center gap-2 border-b-2 border-transparent px-4 py-3 text-sm text-white/50 transition data-[state=active]:border-brand data-[state=active]:text-white"
                    >
                        <Monitor size={14} /> Превью
                    </Tabs.Trigger>
                </Tabs.List>

                {/* ===== TAB: DETAILS ===== */}
                <Tabs.Content value="details" className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Название</Label>
                            <Input placeholder="Название альбома" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label>Подзаголовок</Label>
                            <Input placeholder="Theme или концепт" value={form.data.subtitle} onChange={(e) => form.setData('subtitle', e.target.value)} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Обложка проекта</Label>
                        <SingleFileUpload
                            folder="covers"
                            value={form.data.cover_image}
                            onChange={(path) => form.setData('cover_image', path)}
                            label="Загрузите обложку проекта (горизонтальная, до 2MB)"
                            hint="Превью для главной страницы"
                        />
                        {form.data.cover_image && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => setCoverFocalOpen(!coverFocalOpen)}
                                    className="flex items-center gap-1.5 text-xs text-brand hover:text-brand-light transition"
                                >
                                    <Crosshair size={12} />
                                    Настроить фокус обложки ({form.data.cover_focal_x}%, {form.data.cover_focal_y}%)
                                </button>
                                {coverFocalOpen && (
                                    <FocalPointPicker
                                        imagePath={form.data.cover_image}
                                        focalX={form.data.cover_focal_x}
                                        focalY={form.data.cover_focal_y}
                                        onChange={(x, y) => {
                                            form.setData('cover_focal_x', x);
                                            form.setData('cover_focal_y', y);
                                        }}
                                    />
                                )}
                            </>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label>Краткое описание (для списков)</Label>
                        <Input placeholder="До 100 символов" value={form.data.excerpt} onChange={(e) => form.setData('excerpt', e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Основной текст (на странице проекта)</Label>
                        <Textarea placeholder="Полное описание съёмки..." rows={4} value={form.data.description} onChange={(e) => form.setData('description', e.target.value)} />
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Шаблон галереи</Label>
                            <Select value={form.data.layout_template} onChange={(e) => form.setData('layout_template', e.target.value)}>
                                <option value="editorial-grid">Редакционная сетка (Editorial)</option>
                                <option value="three-by-three">Равномерная сетка 3x3</option>
                                <option value="vertical-story">Вертикальная лента (Story)</option>
                            </Select>
                        </div>
                    </div>

                    {/* Theme setup */}
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                        <Label className="mb-4 block">Цветовая тема проекта</Label>
                        <div
                            className="mb-5 h-10 w-full rounded-lg border border-white/[0.08]"
                            style={{
                                background: `linear-gradient(90deg, ${form.data.theme_background}, ${form.data.theme_accent})`,
                                color: form.data.theme_text,
                            }}
                        >
                            <div className="flex h-full items-center justify-center text-[11px] font-bold tracking-widest drop-shadow-md">
                                PREVIEW
                            </div>
                        </div>
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="space-y-2">
                                <Label className="text-xs">Фон (Background)</Label>
                                <div className="flex items-center gap-2">
                                    <input type="color" value={form.data.theme_background} onChange={(e) => form.setData('theme_background', e.target.value)} className="h-8 w-8 cursor-pointer rounded-md border-0 bg-transparent p-0" />
                                    <Input value={form.data.theme_background} onChange={(e) => form.setData('theme_background', e.target.value)} className="h-8 text-xs" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs">Текст (Text)</Label>
                                <div className="flex items-center gap-2">
                                    <input type="color" value={form.data.theme_text} onChange={(e) => form.setData('theme_text', e.target.value)} className="h-8 w-8 cursor-pointer rounded-md border-0 bg-transparent p-0" />
                                    <Input value={form.data.theme_text} onChange={(e) => form.setData('theme_text', e.target.value)} className="h-8 text-xs" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs">Акцент (Accent)</Label>
                                <div className="flex items-center gap-2">
                                    <input type="color" value={form.data.theme_accent} onChange={(e) => form.setData('theme_accent', e.target.value)} className="h-8 w-8 cursor-pointer rounded-md border-0 bg-transparent p-0" />
                                    <Input value={form.data.theme_accent} onChange={(e) => form.setData('theme_accent', e.target.value)} className="h-8 text-xs" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 rounded-xl bg-white/[0.04] p-4">
                        <h4 className="text-sm font-medium mb-3">SEO параметры</h4>
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <Label className="text-xs">Title</Label>
                                <Input size={1} className="h-8" value={form.data.seo_title} onChange={(e) => form.setData('seo_title', e.target.value)} />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-xs">Description</Label>
                                <Input size={1} className="h-8" value={form.data.seo_description} onChange={(e) => form.setData('seo_description', e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <label className="flex items-center gap-3 text-sm text-white/80 border-t border-white/[0.06] pt-6">
                        <Checkbox checked={form.data.is_published} onChange={(e) => form.setData('is_published', e.target.checked)} />
                        Опубликовать на сайте
                    </label>
                </Tabs.Content>

                {/* ===== TAB: GALLERY ===== */}
                <Tabs.Content value="gallery" className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="space-y-3">
                        <Label>Загрузить фотографии</Label>
                        <FileUpload
                            folder="portfolio"
                            multiple
                            value={form.data.gallery_images.map((img) => img.path)}
                            onChange={(paths) => {
                                const existing = new Map(form.data.gallery_images.map((img) => [img.path, img]));
                                form.setData(
                                    'gallery_images',
                                    paths.map((path) => existing.get(path) ?? { path, focal_x: 50, focal_y: 50 }),
                                );
                            }}
                            label="Загрузите фотографии для галереи"
                        />
                    </div>

                    {form.data.gallery_images.length > 0 && (
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <Label>Порядок и фокус ({form.data.gallery_images.length} фото)</Label>
                                <p className="text-xs text-white/30">Перетаскивайте для изменения порядка</p>
                            </div>
                            <SortableImageGrid
                                images={form.data.gallery_images}
                                onChange={(images) => form.setData('gallery_images', images)}
                            />
                        </div>
                    )}
                </Tabs.Content>

                {/* ===== TAB: PREVIEW ===== */}
                <Tabs.Content value="preview" className="flex-1 overflow-y-auto p-6">
                    <PortfolioPreview
                        title={form.data.title}
                        subtitle={form.data.subtitle}
                        excerpt={form.data.excerpt}
                        description={form.data.description}
                        coverImage={form.data.cover_image}
                        coverFocalX={form.data.cover_focal_x}
                        coverFocalY={form.data.cover_focal_y}
                        layoutTemplate={form.data.layout_template}
                        themeBackground={form.data.theme_background}
                        themeText={form.data.theme_text}
                        themeAccent={form.data.theme_accent}
                        galleryImages={form.data.gallery_images}
                    />
                </Tabs.Content>
            </Tabs.Root>

            <div className="flex items-center justify-between border-t border-white/[0.06] bg-surface-raised px-6 py-4">
                {project ? (
                    <Button
                        type="button"
                        variant="danger"
                        onClick={() => {
                            if (confirm('Удалить этот кейс? Это необратимо.')) {
                                router.delete(route('admin.portfolio.destroy', project.id), { onSuccess: onClose });
                            }
                        }}
                    >
                        <Trash2 size={16} className="mr-2" /> Удалить
                    </Button>
                ) : <div />}

                <div className="flex gap-3">
                    <Button type="button" variant="secondary" onClick={onClose}>Отмена</Button>
                    <Button onClick={() => submit()} disabled={form.processing}>
                        Сохранить
                    </Button>
                </div>
            </div>
        </div>
    );
}
