import PanelLayout from '@/Layouts/PanelLayout';
import { getClientPanelLinks } from '@/shared/client-panel-links';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <PanelLayout title="Быстрый старт" links={getClientPanelLinks('overview')}>
            <Head title="Быстрый старт" />

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
                <h2 className="text-3xl text-white">Вы в системе.</h2>
                <p className="mt-4 max-w-2xl text-white/60">
                    Используйте навигацию слева, чтобы перейти к кабинету клиента, своим съёмкам, заказам магазина или редактированию профиля.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={route('client.dashboard')} className="btn-brand">
                        Открыть кабинет
                    </Link>
                    <Link href={route('client.profile')} className="btn-outline">
                        Личные данные
                    </Link>
                </div>
            </div>
        </PanelLayout>
    );
}
