import SiteLayout from '@/Layouts/SiteLayout';
import InputError from '@/Components/InputError';
import { money } from '@/shared/lib';
import { formatRuPhoneInput } from '@/shared/phone';
import { Cart } from '@/shared/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Select } from '@/Components/ui/select';
import { Label } from '@/Components/ui/label';
import { Card, CardContent } from '@/Components/ui/card';
import { SectionLabel } from '@/Components/ui/section-label';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { PageProps } from '@/types';

export default function CartPage({ cart }: { cart: Cart }) {
    const { auth } = usePage<PageProps>().props;
    const orderForm = useForm({
        customer_name: auth.user?.name ?? '',
        customer_phone: auth.user?.phone ? formatRuPhoneInput(auth.user.phone) : '',
        customer_email: auth.user?.email ?? '',
        delivery_method: 'courier',
        payment_method: 'card_online',
        delivery_address: '',
        comment: '',
    });

    const total = cart.items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);

    return (
        <SiteLayout>
            <Head title="Корзина" />
            <div className="mx-auto max-w-[1400px] px-8 pb-16 pt-4 md:px-16">
                <div className="mb-10">
                    <SectionLabel number={1} label="корзина" />
                    <h1 className="mt-6 text-heading">Корзина</h1>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
                    {/* Cart items */}
                    <div className="space-y-4">
                        {cart.items.length === 0 && (
                            <Card>
                                <CardContent className="py-12 text-center text-white/40">
                                    Корзина пуста
                                </CardContent>
                            </Card>
                        )}
                        {cart.items.map((item) => (
                            <Card key={item.id}>
                                <CardContent className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={item.product.images?.[0]?.path}
                                            alt={item.product.title}
                                            className="h-24 w-20 rounded-xl object-cover object-top"
                                        />
                                        <div>
                                            <h2 className="text-xl">{item.product.title}</h2>
                                            <p className="font-mono text-sm text-brand">{money(item.unit_price)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04]">
                                            <button
                                                className="px-3 py-2 text-white/40 transition hover:text-white"
                                                onClick={() =>
                                                    router.patch(route('shop.cart.items.update', item.id), {
                                                        quantity: Math.max(1, item.quantity - 1),
                                                    })
                                                }
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
                                            <button
                                                className="px-3 py-2 text-white/40 transition hover:text-white"
                                                onClick={() =>
                                                    router.patch(route('shop.cart.items.update', item.id), {
                                                        quantity: Math.min(10, item.quantity + 1),
                                                    })
                                                }
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button
                                            className="rounded-xl p-2.5 text-red-400/60 transition hover:bg-red-400/10 hover:text-red-400"
                                            onClick={() => router.delete(route('shop.cart.items.destroy', item.id))}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Order form */}
                    <Card>
                        <CardContent>
                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();
                                    orderForm.post(route('shop.orders.store'));
                                }}
                                className="space-y-5"
                            >
                                <h2 className="text-2xl">Оформление заказа</h2>

                                <div className="space-y-2">
                                    <Label>Имя</Label>
                                    <Input placeholder="Ваше имя" value={orderForm.data.customer_name} onChange={(e) => orderForm.setData('customer_name', e.target.value)} />
                                    <InputError message={orderForm.errors.customer_name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Телефон</Label>
                                    <Input
                                        type="tel"
                                        placeholder="+7 (999) 111-22-33"
                                        value={orderForm.data.customer_phone}
                                        onChange={(e) => orderForm.setData('customer_phone', formatRuPhoneInput(e.target.value))}
                                    />
                                    <InputError message={orderForm.errors.customer_phone} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input type="email" placeholder="email@example.com" value={orderForm.data.customer_email} onChange={(e) => orderForm.setData('customer_email', e.target.value)} />
                                    <InputError message={orderForm.errors.customer_email} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Способ доставки</Label>
                                    <Select value={orderForm.data.delivery_method} onChange={(e) => orderForm.setData('delivery_method', e.target.value)}>
                                        <option value="courier">Курьер</option>
                                        <option value="pickup">Самовывоз</option>
                                    </Select>
                                    <InputError message={orderForm.errors.delivery_method} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Способ оплаты</Label>
                                    <Select
                                        value={orderForm.data.payment_method}
                                        onChange={(e) => orderForm.setData('payment_method', e.target.value)}
                                    >
                                        <option value="card_online">Банковская карта</option>
                                        <option value="cash_on_delivery">Наличными при получении</option>
                                        <option value="bank_transfer">Безналичный расчёт (счёт для юрлица / ИП)</option>
                                    </Select>
                                    <InputError message={orderForm.errors.payment_method} />
                                </div>
                                <div className="space-y-2">
                                    <Label>
                                        Адрес доставки
                                        {orderForm.data.delivery_method === 'courier' ? (
                                            <span className="text-red-400/80"> *</span>
                                        ) : (
                                            <span className="font-normal text-white/35"> (необязательно при самовывозе)</span>
                                        )}
                                    </Label>
                                    <Textarea
                                        placeholder={
                                            orderForm.data.delivery_method === 'courier'
                                                ? 'Город, улица, дом, квартира, подъезд'
                                                : 'Можно указать удобный пункт выдачи или оставить пустым'
                                        }
                                        value={orderForm.data.delivery_address}
                                        onChange={(e) => orderForm.setData('delivery_address', e.target.value)}
                                    />
                                    <InputError message={orderForm.errors.delivery_address} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Комментарий</Label>
                                    <Textarea placeholder="Комментарий к заказу" value={orderForm.data.comment} onChange={(e) => orderForm.setData('comment', e.target.value)} />
                                    <InputError message={orderForm.errors.comment} />
                                </div>

                                <div className="flex items-center justify-between border-t border-white/[0.06] pt-5">
                                    <span className="text-white/50">Итого</span>
                                    <span className="text-3xl text-brand">{money(total)}</span>
                                </div>

                                <Button type="submit" className="w-full" disabled={cart.items.length === 0}>
                                    Подтвердить заказ
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </SiteLayout>
    );
}
