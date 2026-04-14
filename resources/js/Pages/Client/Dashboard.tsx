import PanelLayout from '@/Layouts/PanelLayout';
import { getClientPanelLinks } from '@/shared/client-panel-links';
import { date, money, shopOrderStatusLabel } from '@/shared/lib';
import { Booking, ShopOrder } from '@/shared/types';
import { Card, CardContent } from '@/Components/ui/card';
import StatusBadge from '@/Components/StatusBadge';
import { Calendar, ShoppingBag, BarChart3 } from 'lucide-react';

export default function ClientDashboard({
    nearestBooking,
    recentOrders,
    bookingsCount,
}: {
    nearestBooking?: Booking | null;
    recentOrders: ShopOrder[];
    bookingsCount: number;
}) {
    const links = getClientPanelLinks('overview');

    return (
        <PanelLayout title="Личный кабинет клиента" links={links}>
            <div className="grid gap-6 lg:grid-cols-3">
                <Card>
                    <CardContent className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15">
                            <BarChart3 size={18} className="text-brand" />
                        </div>
                        <div>
                            <p className="mono-label">Бронирований</p>
                            <p className="mt-2 text-4xl">{bookingsCount}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardContent className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15">
                            <Calendar size={18} className="text-brand" />
                        </div>
                        <div>
                            <p className="mono-label">Ближайшая съёмка</p>
                            {nearestBooking ? (
                                <>
                                    <h2 className="mt-2 text-2xl">{nearestBooking.service.title}</h2>
                                    <p className="mt-1 text-white/50">
                                        {date(nearestBooking.shoot_date)} в {nearestBooking.shoot_time}
                                    </p>
                                    <div className="mt-3 flex gap-2">
                                        <StatusBadge value={nearestBooking.status} />
                                        <StatusBadge value={nearestBooking.payment_status} />
                                    </div>
                                </>
                            ) : (
                                <p className="mt-2 text-white/40">Пока нет активных съёмок.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardContent>
                    <div className="flex items-center gap-3 mb-6">
                        <ShoppingBag size={18} className="text-brand" />
                        <h2 className="text-2xl">Последние заказы магазина</h2>
                    </div>
                    <div className="space-y-3">
                        {recentOrders.length === 0 && (
                            <p className="py-4 text-center text-white/30">Заказов пока нет</p>
                        )}
                        {recentOrders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] px-5 py-4">
                                <div>
                                    <p>Заказ #{order.id}</p>
                                    <p className="mt-1 font-mono text-xs text-white/40">{shopOrderStatusLabel(order.status)}</p>
                                </div>
                                <p className="text-brand">{money(order.total_amount)}</p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </PanelLayout>
    );
}
