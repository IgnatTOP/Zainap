import SiteLayout from '@/Layouts/SiteLayout';
import { money } from '@/shared/lib';
import { Product } from '@/shared/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { ShoppingBag, Minus, Plus } from 'lucide-react';
import ScrollReveal from '@/Components/ScrollReveal';
import StaggerGroup from '@/Components/StaggerGroup';

export default function ShopShow({ product, recommended }: { product: Product; recommended: Product[] }) {
    const form = useForm({
        product_id: product.id,
        quantity: 1,
    });

    return (
        <SiteLayout>
            <Head title={product.title} />
            <div className="mx-auto max-w-[1400px] px-8 pb-16 pt-4 md:px-16">
                <ScrollReveal animation="fade-up">
                <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
                    <div className="overflow-hidden rounded-2xl">
                        {product.images?.[0]?.path ? (
                            <img
                                src={product.images[0].path}
                                alt={product.title}
                                className="h-[640px] w-full object-cover object-top"
                            />
                        ) : (
                            <div className="flex h-[640px] w-full items-center justify-center bg-white/[0.04] text-white/30">
                                Изображение товара появится после загрузки
                            </div>
                        )}
                    </div>
                    <div className="rounded-2xl border border-white/[0.08] bg-surface-raised p-8">
                        <span className="mono-label-brand">Авторский мерч</span>
                        <h1 className="mt-4 text-display">{product.title}</h1>
                        <p className="mt-5 text-lg text-white/60">{product.description}</p>
                        <p className="mt-8 text-4xl text-brand">{money(product.price)}</p>

                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                form.post(route('shop.cart.items.store'));
                            }}
                            className="mt-8 flex flex-wrap items-center gap-3"
                        >
                            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04]">
                                <button
                                    type="button"
                                    onClick={() => form.setData('quantity', Math.max(1, form.data.quantity - 1))}
                                    className="px-4 py-3 text-white/50 transition hover:text-white"
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="w-8 text-center font-mono text-sm">{form.data.quantity}</span>
                                <button
                                    type="button"
                                    onClick={() => form.setData('quantity', Math.min(10, form.data.quantity + 1))}
                                    className="px-4 py-3 text-white/50 transition hover:text-white"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                            <Button type="submit">В корзину</Button>
                            <Link href={route('shop.cart')}>
                                <Button variant="secondary">
                                    <ShoppingBag size={16} className="mr-2" /> Корзина
                                </Button>
                            </Link>
                        </form>
                    </div>
                </section>
                </ScrollReveal>

                {recommended.length > 0 && (
                    <StaggerGroup as="section" className="mt-16 grid gap-6 md:grid-cols-3">
                        {recommended.map((item) => (
                            <Link
                                key={item.id}
                                href={route('shop.show', item.slug)}
                                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-raised transition hover:border-white/15"
                            >
                                <div className="overflow-hidden">
                                    {item.images?.[0]?.path ? (
                                        <img src={item.images[0].path} alt={item.title} className="h-52 w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                                    ) : (
                                        <div className="flex h-52 w-full items-center justify-center bg-white/[0.04] text-sm text-white/30">
                                            Нет изображения
                                        </div>
                                    )}
                                </div>
                                <div className="p-5">
                                    <h3 className="text-xl">{item.title}</h3>
                                    <p className="mt-2 text-brand">{money(item.price)}</p>
                                </div>
                            </Link>
                        ))}
                    </StaggerGroup>
                )}
            </div>
        </SiteLayout>
    );
}
