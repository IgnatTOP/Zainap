import GuestLayout from '@/Layouts/GuestLayout';
import { Button } from '@/Components/ui/button';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function VerifyEmail({ status }: { status?: string }) {
    const { post, processing } = useForm({});

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Подтверждение email" />

            <div className="mb-8">
                <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/35">
                    Подтверждение почты
                </p>
                <h2 className="mt-4 text-4xl text-white">Подтверждение email</h2>
                <p className="mt-3 text-base leading-7 text-white/50">
                    Спасибо за регистрацию! Перед началом работы, пожалуйста, подтвердите ваш email, перейдя по ссылке в письме.
                </p>
            </div>

            {status === 'verification-link-sent' && (
                <div className="mb-4 rounded-xl bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-400">
                    Новая ссылка для подтверждения была отправлена на ваш email.
                </div>
            )}

            <form onSubmit={submit}>
                <div className="flex items-center justify-between gap-4">
                    <Button type="submit" disabled={processing}>
                        Отправить повторно
                    </Button>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="text-sm text-white/40 transition hover:text-brand-light"
                    >
                        Выйти
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
