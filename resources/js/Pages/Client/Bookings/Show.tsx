import StatusBadge from '@/Components/StatusBadge';
import PanelLayout from '@/Layouts/PanelLayout';
import { getClientPanelLinks } from '@/shared/client-panel-links';
import { date, money } from '@/shared/lib';
import { Booking } from '@/shared/types';
import { Card, CardContent } from '@/Components/ui/card';
import { ExternalLink, FileImage, FileText, History } from 'lucide-react';

const isImageFile = (path: string) => /\.(jpg|jpeg|png|gif|webp|heic)$/i.test(path);
const isPdfFile = (path: string) => /\.pdf$/i.test(path);
const fileLabel = (path: string, index: number) => {
    const name = path.split('/').pop() ?? '';

    return name.length > 24 ? `Референс ${index + 1}` : name;
};

export default function ClientBookingShow({ booking }: { booking: Booking }) {
    return (
        <PanelLayout title={`Заявка #${booking.id}`} links={getClientPanelLinks('bookings')}>
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <div className="space-y-6">
                    <Card>
                        <CardContent className="space-y-5">
                            <h2 className="text-2xl">{booking.service.title}</h2>
                            <div className="flex flex-wrap gap-2">
                                <StatusBadge value={booking.status} />
                                <StatusBadge value={booking.payment_status} />
                            </div>
                            <div className="grid gap-3 rounded-xl bg-white/[0.03] p-5 font-mono text-sm">
                                <div className="flex justify-between">
                                    <span className="text-white/40">Дата</span>
                                    <span>{date(booking.shoot_date)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/40">Время</span>
                                    <span>{booking.shoot_time}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/40">Стоимость</span>
                                    <span className="text-brand">{money(booking.total_amount)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-white/40">Предоплата</span>
                                    <span>{money(booking.prepayment_amount)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent>
                            <div className="flex items-center gap-2 mb-4">
                                <History size={16} className="text-brand" />
                                <h3 className="text-xl">История статусов</h3>
                            </div>
                            <div className="space-y-3">
                                {booking.histories?.map((history) => (
                                    <div key={history.id} className="rounded-xl bg-white/[0.03] p-4">
                                        <p className="font-mono text-xs text-white/30">{date(history.created_at)}</p>
                                        <p className="mt-2 text-white/80">{history.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardContent>
                        <div className="flex items-center gap-2 mb-4">
                            <FileText size={16} className="text-brand" />
                            <h3 className="text-xl">Референсы</h3>
                        </div>
                        <div className="space-y-3">
                            {booking.files?.length === 0 && (
                                <p className="text-white/30">Файлы не прикреплены</p>
                            )}
                            {booking.files && booking.files.length > 0 && (
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {booking.files.map((file, index) => (
                                        <a
                                            key={file.id}
                                            href={file.path}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group block overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] transition hover:border-white/15 hover:bg-white/[0.05]"
                                        >
                                            {isImageFile(file.path) ? (
                                                <div className="relative">
                                                    <img
                                                        src={file.path}
                                                        alt={`Референс ${index + 1}`}
                                                        className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                                    />
                                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 pb-3 pt-8">
                                                        <div className="flex items-center justify-between gap-3">
                                                            <span className="truncate font-mono text-xs text-white/80">
                                                                {fileLabel(file.path, index)}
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
                                                            {fileLabel(file.path, index)}
                                                        </p>
                                                        <p className="font-mono text-xs text-white/40">
                                                            Открыть файл
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </PanelLayout>
    );
}
