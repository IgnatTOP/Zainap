import StatusBadge from '@/Components/StatusBadge';
import PanelLayout from '@/Layouts/PanelLayout';
import { getClientPanelLinks } from '@/shared/client-panel-links';
import { date, money } from '@/shared/lib';
import { Booking } from '@/shared/types';
import { Card, CardContent } from '@/Components/ui/card';
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

export default function ClientBookingsIndex({ bookings }: { bookings: Booking[] }) {
    return (
        <PanelLayout title="Мои съёмки" links={getClientPanelLinks('bookings')}>
            <div className="space-y-4">
                {bookings.length === 0 && (
                    <Card>
                        <CardContent className="py-12 text-center text-white/30">
                            У вас пока нет бронирований
                        </CardContent>
                    </Card>
                )}
                {bookings.map((booking) => (
                    <Link key={booking.id} href={route('client.bookings.show', booking.id)}>
                        <Card className="group cursor-pointer hover:border-brand/30">
                            <CardContent className="flex items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl">{booking.service.title}</h2>
                                    <p className="mt-1 text-white/45">
                                        {date(booking.shoot_date)} в {booking.shoot_time}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <StatusBadge value={booking.status} />
                                        <StatusBadge value={booking.payment_status} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-xl text-brand">{money(booking.total_amount)}</span>
                                    <ChevronRight size={18} className="text-white/20 transition group-hover:text-brand" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </PanelLayout>
    );
}
