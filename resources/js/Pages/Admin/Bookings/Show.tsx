import PanelLayout from '@/Layouts/PanelLayout';
import StatusBadge from '@/Components/StatusBadge';
import StatusDot, { getStatusVariant } from '@/Components/StatusDot';
import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import { Input } from '@/Components/ui/input';
import { Select } from '@/Components/ui/select';
import { Textarea } from '@/Components/ui/textarea';
import { date, money, statusLabel, storageUrl } from '@/shared/lib';
import { Booking } from '@/shared/types';
import { getAdminLinks } from '@/shared/admin-links';
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Calendar, Clock3, ExternalLink, FileImage, FileText, Paperclip, Phone, Mail, User, History, Save } from 'lucide-react';

const bookingStatuses = ['new', 'awaiting_payment', 'confirmed', 'in_progress', 'shot_completed', 'materials_ready', 'completed', 'cancelled'];
const paymentStatuses = ['unpaid', 'pending', 'partially_paid', 'paid', 'failed', 'refunded'];

const isImageFile = (path: string) => /\.(jpg|jpeg|png|gif|webp|heic)$/i.test(path);
const isPdfFile = (path: string) => /\.pdf$/i.test(path);
const fileLabel = (path: string, originalName?: string | null, index?: number) =>
    originalName?.trim() || path.split('/').pop() || `Референс ${typeof index === 'number' ? index + 1 : ''}`.trim();

export default function AdminBookingsShow({ booking }: { booking: Booking }) {
    const form = useForm({
        status: booking.status,
        payment_status: booking.payment_status,
        comment: '',
    });

    return (
        <PanelLayout title={`Заявка #${booking.id}`} links={getAdminLinks('bookings')}>
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link href={route('admin.bookings.index')} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-white/35 transition hover:text-white/70">
                        <ArrowLeft size={14} />
                        К списку заявок
                    </Link>
                    <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge value={booking.status} />
                        <StatusBadge value={booking.payment_status} />
                    </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
                    <div className="space-y-6">
                        <Card>
                            <CardContent className="space-y-5">
                                <div className="flex items-start gap-3">
                                    <StatusDot variant={getStatusVariant(booking.status)} />
                                    <div>
                                        <h2 className="text-3xl text-white">{booking.customer_name}</h2>
                                        <p className="mt-1 text-sm text-white/35">{booking.service.title}</p>
                                    </div>
                                </div>

                                <div className="grid gap-3 rounded-xl bg-white/[0.03] p-5 font-mono text-sm">
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="flex items-center gap-2 text-white/40"><Calendar size={14} /> Дата</span>
                                        <span>{date(booking.shoot_date)}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="flex items-center gap-2 text-white/40"><Clock3 size={14} /> Время</span>
                                        <span>{booking.shoot_time}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="flex items-center gap-2 text-white/40"><Phone size={14} /> Телефон</span>
                                        <span>{booking.customer_phone || '—'}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="flex items-center gap-2 text-white/40"><Mail size={14} /> Email</span>
                                        <span>{booking.customer_email || '—'}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="flex items-center gap-2 text-white/40"><User size={14} /> Клиент</span>
                                        <span>{booking.user?.name ?? 'Не привязан'}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-white/40">Стоимость</span>
                                        <span className="text-brand">{money(booking.total_amount)}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-white/40">Предоплата</span>
                                        <span>{money(booking.prepayment_amount)}</span>
                                    </div>
                                </div>

                                {(booking.answers?.location || booking.answers?.goal || booking.comment) && (
                                    <div className="space-y-4">
                                        <h3 className="text-xl text-white">Детали заявки</h3>
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                                                <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">Локация</p>
                                                <p className="mt-3 text-white/80">{booking.answers?.location || 'Не указана'}</p>
                                            </div>
                                            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                                                <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">Цель</p>
                                                <p className="mt-3 text-white/80">{booking.answers?.goal || 'Не указана'}</p>
                                            </div>
                                        </div>
                                        <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                                            <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/35">Комментарий клиента</p>
                                            <p className="mt-3 whitespace-pre-wrap text-white/80">{booking.comment || 'Без комментария'}</p>
                                        </div>
                                    </div>
                                )}

                                <form
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        form.patch(route('admin.bookings.update', booking.id));
                                    }}
                                    className="space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                                >
                                    <div>
                                        <h3 className="text-xl text-white">Управление статусом</h3>
                                        <p className="mt-1 text-sm text-white/35">Изменения сохраняются в историю заявки.</p>
                                    </div>
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <Select value={form.data.status} onChange={(e) => form.setData('status', e.target.value)}>
                                            {bookingStatuses.map((status) => (
                                                <option key={status} value={status}>{statusLabel(status)}</option>
                                            ))}
                                        </Select>
                                        <Select value={form.data.payment_status} onChange={(e) => form.setData('payment_status', e.target.value)}>
                                            {paymentStatuses.map((status) => (
                                                <option key={status} value={status}>{statusLabel(status)}</option>
                                            ))}
                                        </Select>
                                    </div>
                                    <Textarea
                                        rows={4}
                                        placeholder="Комментарий для истории заявки..."
                                        value={form.data.comment}
                                        onChange={(e) => form.setData('comment', e.target.value)}
                                    />
                                    <div className="flex justify-end">
                                        <Button type="submit" className="font-sans">
                                            <Save size={14} className="mr-1.5" />
                                            Сохранить изменения
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Paperclip size={16} className="text-brand" />
                                    <h3 className="text-xl text-white">Референсы</h3>
                                </div>

                                {booking.files && booking.files.length > 0 ? (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {booking.files.map((file, index) => {
                                            const fileHref = storageUrl(file.path);

                                            return (
                                                <a
                                                    key={file.id}
                                                    href={fileHref}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="group block overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] transition hover:border-white/15 hover:bg-white/[0.05]"
                                                >
                                                    {isImageFile(file.path) ? (
                                                        <div className="relative">
                                                            <img
                                                                src={fileHref}
                                                                alt={`Референс ${index + 1}`}
                                                                className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                                            />
                                                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 pb-3 pt-8">
                                                                <div className="flex items-center justify-between gap-3">
                                                                    <span className="truncate font-mono text-xs text-white/80">
                                                                        {fileLabel(file.path, file.original_name, index)}
                                                                    </span>
                                                                    <ExternalLink size={14} className="shrink-0 text-white/60" />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-48 flex-col items-center justify-center gap-3 px-4 text-center">
                                                            {isPdfFile(file.path) ? (
                                                                <FileText size={28} className="text-brand" />
                                                            ) : (
                                                                <FileImage size={28} className="text-brand" />
                                                            )}
                                                            <div className="space-y-1">
                                                                <p className="font-mono text-sm text-white/80">
                                                                    {fileLabel(file.path, file.original_name, index)}
                                                                </p>
                                                                <p className="font-mono text-xs text-white/40">
                                                                    Открыть файл
                                                                </p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </a>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 text-white/35">
                                        Референсы к заявке не прикреплены.
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <History size={16} className="text-brand" />
                                    <h3 className="text-xl text-white">История статусов</h3>
                                </div>

                                <div className="space-y-3">
                                    {booking.histories?.length ? booking.histories.map((history) => (
                                        <div key={history.id} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <p className="font-mono text-xs text-white/30">{date(history.created_at)}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    <StatusBadge value={history.booking_status} />
                                                    {history.payment_status && <StatusBadge value={history.payment_status} />}
                                                </div>
                                            </div>
                                            <p className="mt-3 text-white/80">{history.comment || 'Комментарий не указан'}</p>
                                            {history.actor && (
                                                <p className="mt-2 font-mono text-xs text-white/35">
                                                    Изменил: {history.actor.name}
                                                </p>
                                            )}
                                        </div>
                                    )) : (
                                        <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 text-white/35">
                                            История изменений пока пуста.
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </PanelLayout>
    );
}
