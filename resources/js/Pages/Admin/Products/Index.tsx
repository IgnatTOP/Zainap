import PanelLayout from '@/Layouts/PanelLayout';
import { Product } from '@/shared/types';
import { money, storageUrl } from '@/shared/lib';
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
import { Trash2, Plus, Package, EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function AdminProductsIndex({ products }: { products: Product[] }) {
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isCreating, setIsCreating] = useState(false);

    const closeModal = () => {
        setEditingProduct(null);
        setIsCreating(false);
    };

    return (
        <PanelLayout title="Товары магазина" links={getAdminLinks('products')}>
            <div className="flex items-center justify-between mb-6">
                <Button onClick={() => setIsCreating(true)} className="gap-2">
                    <Plus size={16} /> Добавить товар
                </Button>
                <ViewToggle view={viewMode} onChange={setViewMode} />
            </div>

            <div className={viewMode === 'grid' ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
                {products.map((product, i) => (
                    viewMode === 'grid' ? (
                        <ProductGridCard key={product.id} product={product} index={i} onEdit={() => setEditingProduct(product)} />
                    ) : (
                        <ProductListCard key={product.id} product={product} index={i} onEdit={() => setEditingProduct(product)} />
                    )
                ))}
                {products.length === 0 && (
                    <div className="col-span-full py-12 text-center text-white/40">
                        <Package size={32} className="mx-auto mb-3 opacity-20" />
                        <p>Товаров пока нет</p>
                    </div>
                )}
            </div>

            <Modal show={isCreating || !!editingProduct} onClose={closeModal} maxWidth="2xl">
                <ProductFormModal 
                    product={editingProduct || undefined}
                    onClose={closeModal}
                />
            </Modal>
        </PanelLayout>
    );
}

function ProductGridCard({ product, index, onEdit }: { product: Product; index: number; onEdit: () => void }) {
    const stockColor =
        product.stock > 10 ? 'text-emerald-400 bg-emerald-500/10' :
        product.stock > 0 ? 'text-amber-400 bg-amber-500/10' :
        'text-red-400 bg-red-500/10';

    return (
        <div
            className="stagger-item glow-hover group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-surface-raised cursor-pointer transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={onEdit}
        >
            <div className="relative h-48 overflow-hidden bg-white/[0.02]">
                {product.images?.[0]?.path ? (
                    <img
                        src={storageUrl(product.images[0].path)}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <Package size={32} className="text-white/10" />
                    </div>
                )}
                {/* Status overlays */}
                <div className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-medium backdrop-blur-md ${stockColor}`}>
                    {product.stock > 0 ? `${product.stock} в наличии` : 'Нет в наличии'}
                </div>
                {!product.is_active && (
                    <div className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium text-white/70 backdrop-blur-md flex items-center gap-1.5">
                        <EyeOff size={12} /> Скрыт
                    </div>
                )}
            </div>
            
            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[15px] font-semibold text-white/90 line-clamp-1">{product.title}</h3>
                <p className="mt-1 flex-1 text-sm text-white/40 line-clamp-2">
                    {product.short_description || 'Нет описания'}
                </p>
                <div className="mt-4 flex items-end justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-lg font-bold text-brand-light">{money(product.price)}</span>
                </div>
            </div>
        </div>
    );
}

function ProductListCard({ product, index, onEdit }: { product: Product; index: number; onEdit: () => void }) {
    const stockColor =
        product.stock > 10 ? 'text-emerald-400' :
        product.stock > 0 ? 'text-amber-400' :
        'text-red-400';

    return (
        <div
            className="stagger-item glow-hover group flex items-center gap-4 rounded-xl border border-white/[0.04] bg-surface-raised p-3 cursor-pointer transition-all hover:border-white/10"
            style={{ animationDelay: `${index * 30}ms` }}
            onClick={onEdit}
        >
            <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-white/[0.02]">
                {product.images?.[0]?.path ? (
                    <img
                        src={storageUrl(product.images[0].path)}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center"><Package size={16} className="text-white/10" /></div>
                )}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-medium text-white/90 truncate">{product.title}</h3>
                    {!product.is_active && <EyeOff size={12} className="text-white/30" />}
                </div>
                <p className="text-[12px] text-white/40 truncate mt-0.5">
                    {product.short_description || 'Нет описания'}
                </p>
            </div>
            <div className="hidden sm:flex items-center gap-6 px-4">
                <div className="text-right">
                    <p className={`text-[12px] font-medium ${stockColor}`}>
                        {product.stock > 0 ? `${product.stock} шт` : 'Раскуплено'}
                    </p>
                    <p className="text-[13px] font-bold text-white/90 mt-0.5">{money(product.price)}</p>
                </div>
            </div>
        </div>
    );
}

function ProductFormModal({ product, onClose }: { product?: Product; onClose: () => void }) {
    const form = useForm({
        title: product?.title ?? '',
        price: product?.price ?? 0,
        short_description: product?.short_description ?? '',
        description: product?.description ?? '',
        stock: product?.stock ?? 0,
        image_url: product?.images?.[0]?.path ?? '',
        is_active: product?.is_active ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (product) {
            form.patch(route('admin.products.update', product.id), { onSuccess: onClose });
            return;
        }
        form.post(route('admin.products.store'), { onSuccess: onClose });
    };

    return (
        <div className="flex max-h-[85vh] flex-col overflow-hidden">
            <div className="border-b border-white/[0.06] bg-surface-raised p-6">
                <h2 className="text-lg font-semibold text-white">
                    {product ? 'Редактировать товар' : 'Новый товар'}
                </h2>
            </div>
            
            <form onSubmit={submit} className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Название</Label>
                        <Input placeholder="Название товара" value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Цена</Label>
                            <Input type="number" placeholder="0" value={form.data.price} onChange={(e) => form.setData('price', Number(e.target.value))} />
                        </div>
                        <div className="space-y-2">
                            <Label>Остаток (шт)</Label>
                            <Input type="number" placeholder="0" value={form.data.stock} onChange={(e) => form.setData('stock', Number(e.target.value))} />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Изображение товара</Label>
                    <SingleFileUpload
                        folder="products"
                        value={form.data.image_url}
                        onChange={(path) => form.setData('image_url', path)}
                        label="Загрузите основное фото товара"
                        hint="Рекомендуемый размер: 800x1000 px"
                    />
                </div>
                
                <div className="space-y-2">
                    <Label>Краткое описание (в карточке)</Label>
                    <Input placeholder="До 100 символов" value={form.data.short_description} onChange={(e) => form.setData('short_description', e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label>Подробное описание</Label>
                    <Textarea placeholder="Материалы, доставка, особенности..." rows={4} value={form.data.description} onChange={(e) => form.setData('description', e.target.value)} />
                </div>

                <label className="flex items-center gap-3 text-sm text-white/80 border-t border-white/[0.06] pt-6">
                    <Checkbox checked={form.data.is_active} onChange={(e) => form.setData('is_active', e.target.checked)} />
                    Показывать в магазине
                </label>
            </form>
            
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-surface-raised px-6 py-4">
                {product ? (
                    <Button
                        type="button"
                        variant="danger"
                        onClick={() => {
                            if (confirm('Удалить этот товар? Это необратимо.')) {
                                router.delete(route('admin.products.destroy', product.id), { onSuccess: onClose });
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
