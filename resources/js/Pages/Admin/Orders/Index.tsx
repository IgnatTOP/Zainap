import PanelLayout from '@/Layouts/PanelLayout';
import { ShopOrder } from '@/shared/types';
import { getAdminLinks } from '@/shared/admin-links';
import { money, shopOrderPaymentMethodLabel, shopOrderStatusLabel, storageUrl } from '@/shared/lib';
import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Select } from '@/Components/ui/select';
import { Badge } from '@/Components/ui/badge';
import StatusDot, { getStatusVariant } from '@/Components/StatusDot';
import { Save, Package, MapPin, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const orderStatuses = ['new', 'confirmed', 'processing', 'ready_or_shipped', 'completed', 'cancelled'];

export default function AdminOrdersIndex({ orders }: { orders: ShopOrder[] }) {
    return (
        <PanelLayout title="Заказы магазина" links={getAdminLinks('orders')}>
            {orders.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.06] bg-surface-raised py-16 text-center">
                    <Package size={32} className="mx-auto mb-3 text-white/15" />
                    <p className="text-sm text-white/30">Заказов пока нет</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order, i) => (
                        <OrderRow key={order.id} order={order} index={i} />
                    ))}
                </div>
            )}
        </PanelLayout>
    );
}

function OrderRow({ order, index }: { order: ShopOrder; index: number }) {
    const [expanded, setExpanded] = useState(false);
    const form = useForm({
        status: order.status,
    });

    const statusVariant =
        order.status === 'completed' ? 'success' as const :
        order.status === 'cancelled' ? 'danger' as const :
        order.status === 'new' ? 'info' as const :
        'warning' as const;

    return (
        <div
            className="stagger-item glow-hover rounded-2xl border border-white/[0.06] bg-surface-raised overflow-hidden transition-all"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            {/* Colored accent strip */}
            <div className={`h-0.5 ${
                order.status === 'completed' ? 'bg-emerald-500/40' :
                order.status === 'cancelled' ? 'bg-red-500/40' :
                order.status === 'new' ? 'bg-blue-500/40' :
                'bg-amber-500/30'
            }`} />

            {/* Main row */}
            <div className="px-6 py-4">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <StatusDot variant={getStatusVariant(order.status)} />
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-[15px] font-semibold text-white/90">Заказ #{order.id}</h2>
                                <Badge variant={statusVariant} className="text-[10px]">
                                    {shopOrderStatusLabel(order.status)}
                                </Badge>
                            </div>
                            <p className="mt-0.5 text-[12px] text-white/30">
                                {order.customer_name} · {order.customer_phone}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-lg font-bold text-brand-light">{money(order.total_amount)}</span>
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="rounded-lg p-1.5 text-white/20 transition hover:bg-white/[0.05] hover:text-white/50"
                        >
                            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                    </div>
                </div>

                {/* Expandable details */}
                <div className={`collapsible-body ${expanded ? 'open' : ''}`}>
                    <div>
                        <div className="mt-4 space-y-4">
                            {/* Item list */}
                            <div className="rounded-xl bg-white/[0.02] p-4">
                                <div className="space-y-2">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.05] bg-black/10 p-3 text-[13px]">
                                            <div className="flex min-w-0 items-center gap-3">
                                                {item.product?.images?.[0]?.path ? (
                                                    <img
                                                        src={storageUrl(item.product.images[0].path)}
                                                        alt={item.product_title}
                                                        className="h-12 w-12 shrink-0 rounded-lg object-cover object-top"
                                                    />
                                                ) : (
                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-white/20">
                                                        <Package size={16} />
                                                    </div>
                                                )}
                                                <div className="min-w-0">
                                                    <span className="block truncate text-white/65">{item.product_title}</span>
                                                    <span className="mt-1 block text-[11px] text-white/30">{money(item.unit_price)} за шт.</span>
                                                </div>
                                            </div>
                                            <span className="shrink-0 text-white/35">
                                                ×{item.quantity} · {money(item.line_total)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Extra info */}
                            <p className="text-[12px] text-white/35">
                                Оплата: {shopOrderPaymentMethodLabel(order.payment_method)}
                            </p>
                            {order.delivery_address && (
                                <p className="flex items-center gap-2 text-[12px] text-white/35">
                                    <MapPin size={12} /> {order.delivery_address}
                                </p>
                            )}
                            {order.comment && (
                                <p className="flex items-center gap-2 text-[12px] text-white/35">
                                    <MessageSquare size={12} /> {order.comment}
                                </p>
                            )}
                            {order.customer_email && (
                                <p className="text-[11px] text-white/20">{order.customer_email}</p>
                            )}

                            {/* Status update form */}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    form.patch(route('admin.orders.update', order.id));
                                }}
                                className="flex items-center gap-3 border-t border-white/[0.04] pt-4"
                            >
                                <Select value={form.data.status} onChange={(e) => form.setData('status', e.target.value)}>
                                    {orderStatuses.map((s) => <option key={s} value={s}>{shopOrderStatusLabel(s)}</option>)}
                                </Select>
                                <Button type="submit" size="sm">
                                    <Save size={14} className="mr-1.5" /> Сохранить
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
