import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';

export default function CheckoutCredentialsBanner() {
    const { flash } = usePage<PageProps>().props;

    if (!flash.accountCreatedFromCheckout || !flash.generatedCredentials) {
        return null;
    }

    return (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-5 py-4 text-white backdrop-blur-sm">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-brand-light/90">Личный кабинет</p>
            <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div className="space-y-1 text-sm text-white/70">
                    <p>Сохраните email и пароль — они понадобятся для входа в кабинет и отслеживания бронирований.</p>
                    <p>
                        Email: <span className="font-mono text-white">{flash.generatedCredentials.email}</span>
                    </p>
                    <p>
                        Пароль: <span className="font-mono text-white">{flash.generatedCredentials.password}</span>
                    </p>
                </div>
                <Link
                    href={route('client.dashboard')}
                    className="shrink-0 font-mono text-xs uppercase tracking-[0.24em] text-brand-light transition hover:text-white"
                >
                    В кабинет
                </Link>
            </div>
        </div>
    );
}
