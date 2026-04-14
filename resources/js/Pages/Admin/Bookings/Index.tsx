import PanelLayout from '@/Layouts/PanelLayout';
import { date, statusLabel } from '@/shared/lib';
import { Booking } from '@/shared/types';
import { getAdminLinks } from '@/shared/admin-links';
import { Link, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Select } from '@/Components/ui/select';
import { Input } from '@/Components/ui/input';
import StatusDot, { getStatusVariant } from '@/Components/StatusDot';
import { Save, Calendar, Phone, Mail, ArrowRight, Paperclip } from 'lucide-react';

const bookingStatuses = ['new', 'awaiting_payment', 'confirmed', 'in_progress', 'shot_completed', 'materials_ready', 'completed', 'cancelled'];
const paymentStatuses = ['unpaid', 'pending', 'partially_paid', 'paid', 'failed', 'refunded'];

export default function AdminBookingsIndex({ bookings }: { bookings: Booking[] }) {
    return (
        <PanelLayout title="Бронирования" links={getAdminLinks('bookings')}>
            {bookings.length === 0 && (
                <div className="rounded-2xl border border-white/[0.06] bg-surface-raised py-16 text-center">
                    <Calendar size={32} className="mx-auto mb-3 text-white/15" />
                    <p className="text-sm text-white/30">Заявок пока нет</p>
                </div>
            )}
            <div className="space-y-4">
                {bookings.map((booking, i) => (
                    <BookingRow key={booking.id} booking={booking} index={i} />
                ))}
            </div>
        </PanelLayout>
    );
}

function BookingRow({ booking, index }: { booking: Booking; index: number }) {
    const form = useForm({
        status: booking.status,
        payment_status: booking.payment_status,
        comment: '',
    });

    return (
        <div
            id={`booking-${booking.id}`}
            className="stagger-item glow-hover rounded-2xl border border-white/[0.06] bg-surface-raised transition-all scroll-mt-24 target:border-brand/40 target:shadow-[0_0_20px_rgba(68,134,148,0.2)]"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            {/* Colored top accent strip */}
            <div className={`h-0.5 rounded-t-2xl ${
                booking.status === 'completed' ? 'bg-emerald-500/40' :
                booking.status === 'cancelled' ? 'bg-red-500/40' :
                booking.status === 'in_progress' ? 'bg-brand/50' :
                'bg-white/[0.08]'
            }`} />

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    form.patch(route('admin.bookings.update', booking.id));
                }}
                className="p-5"
            >
                {/* Header row */}
                <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <StatusDot variant={getStatusVariant(booking.status)} />
                        <div>
                            <p className="text-[15px] font-semibold text-white/90">{booking.customer_name}</p>
                            <p className="mt-0.5 text-[12px] text-white/35">{booking.service.title}</p>
                            <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-white/30">
                                {booking.customer_email && (
                                    <span className="flex items-center gap-1.5">
                                        <Mail size={10} />
                                        {booking.customer_email}
                                    </span>
                                )}
                                <span className="flex items-center gap-1.5">
                                    <Paperclip size={10} />
                                    {booking.files_count ?? 0} файлов
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-right">
                        <span className="flex items-center gap-1.5 text-[12px] text-white/30">
                            <Calendar size={11} />
                            {date(booking.shoot_date)}
                        </span>
                        {booking.customer_phone && (
                            <span className="flex items-center gap-1.5 text-[11px] text-white/20">
                                <Phone size={10} />
                                {booking.customer_phone}
                            </span>
                        )}
                    </div>
                </div>

                <div className="mb-4 flex justify-end">
                    <Link href={route('admin.bookings.show', booking.id)}>
                        <Button type="button" variant="ghost" size="sm" className="font-sans">
                            Открыть заявку <ArrowRight size={14} className="ml-1.5" />
                        </Button>
                    </Link>
                </div>

                {/* Controls */}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
                    <Select value={form.data.status} onChange={(e) => form.setData('status', e.target.value)}>
                        {bookingStatuses.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
                    </Select>
                    <Select value={form.data.payment_status} onChange={(e) => form.setData('payment_status', e.target.value)}>
                        {paymentStatuses.map((status) => <option key={status} value={status}>{statusLabel(status)}</option>)}
                    </Select>
                    <Input placeholder="Комментарий..." value={form.data.comment} onChange={(e) => form.setData('comment', e.target.value)} />
                    <Button type="submit" size="sm" className="self-center">
                        <Save size={14} className="mr-1.5" /> Сохранить
                    </Button>
                </div>
            </form>
        </div>
    );
}
