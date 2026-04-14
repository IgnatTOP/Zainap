import SiteLayout from '@/Layouts/SiteLayout';
import { money } from '@/shared/lib';
import { Product } from '@/shared/types';
import { Head, Link } from '@inertiajs/react';
import { SectionLabel } from '@/Components/ui/section-label';
import { Button } from '@/Components/ui/button';
import { ShoppingBag } from 'lucide-react';
import ScrollReveal from '@/Components/ScrollReveal';
import StaggerGroup from '@/Components/StaggerGroup';

export default function ShopIndex({ products }: { products: Product[] }) {
    return (
        <SiteLayout>
            <Head title="Магазин" />
            <div className="mx-auto max-w-[1400px] space-y-12 px-8 pb-16 pt-4 md:px-16">
                <ScrollReveal animation="fade-up">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-3xl">
                        <SectionLabel number={1} label="магазин" />
                        <h1 className="mt-6 text-display">
                            Мерч и предметы, которые продолжают визуальный язык съёмок.
                        </h1>
                    </div>
                    <Link href={route('shop.cart')}>
                        <Button variant="secondary">
                            <ShoppingBag size={16} className="mr-2" /> Корзина
                        </Button>
                    </Link>
                </div>
                </ScrollReveal>

                <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={route('shop.show', product.slug)}
                            className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-raised transition-all duration-300 hover:border-white/15"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={product.images?.[0]?.path}
                                    alt={product.title}
                                    className="h-80 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <h2 className="text-2xl">{product.title}</h2>
                                <p className="mt-2 text-white/50">{product.short_description}</p>
                                <p className="mt-4 text-xl text-brand">{money(product.price)}</p>
                            </div>
                        </Link>
                    ))}
                </StaggerGroup>
            </div>
        </SiteLayout>
    );
}
