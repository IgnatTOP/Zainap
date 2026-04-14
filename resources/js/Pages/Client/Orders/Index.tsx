import PanelLayout from '@/Layouts/PanelLayout';
import { getClientPanelLinks } from '@/shared/client-panel-links';
import { money, shopOrderPaymentMethodLabel, shopOrderStatusLabel, storageUrl } from '@/shared/lib';
import { ShopOrder } from '@/shared/types';
import { Card, CardContent } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Package } from 'lucide-react';

export default function ClientOrdersIndex({ orders }: { orders: ShopOrder[] }) {
    return (
        <PanelLayout title="История заказов" links={getClientPanelLinks('orders')}>
            <div className="space-y-4">
                {orders.length === 0 && (
                    <Card>
                        <CardContent className="py-12 text-center text-white/30">
                            Заказов пока нет
                        </CardContent>
                    </Card>
                )}
                {orders.map((order) => (
                    <Card key={order.id}>
                        <CardContent>
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-2xl">Заказ #{order.id}</h2>
                                    <Badge variant="muted" className="mt-2">{shopOrderStatusLabel(order.status)}</Badge>
                                    <p className="mt-2 text-sm text-white/40">
                                        Оплата: {shopOrderPaymentMethodLabel(order.payment_method)}
                                    </p>
                                </div>
                                <p className="text-xl text-brand">{money(order.total_amount)}</p>
                            </div>
                            <div className="space-y-2 rounded-xl bg-white/[0.03] p-4 font-mono text-sm">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/10 p-3">
                                        <div className="flex min-w-0 items-center gap-3">
                                            {item.product?.images?.[0]?.path ? (
                                                <img
                                                    src={storageUrl(item.product.images[0].path)}
                                                    alt={item.product_title}
                                                    className="h-14 w-14 shrink-0 rounded-lg object-cover object-top"
                                                />
                                            ) : (
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-white/25">
                                                    <Package size={18} />
                                                </div>
                                            )}
                                            <div className="min-w-0">
                                                <span className="block truncate text-white/70">{item.product_title}</span>
                                                <span className="mt-1 block text-xs text-white/35">{money(item.unit_price)} за шт.</span>
                                            </div>
                                        </div>
                                        <span className="shrink-0 text-right text-white/40">x {item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </PanelLayout>
    );
}
