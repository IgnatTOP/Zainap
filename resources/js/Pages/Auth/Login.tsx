import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Button } from '@/Components/ui/button';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Вход" />

            <div className="mb-8">
                <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/35">
                    Доступ к кабинету
                </p>
                <h2 className="mt-4 text-4xl text-white">Вход в аккаунт</h2>
                <p className="mt-3 max-w-md text-base leading-7 text-white/50">
                    Войдите, чтобы управлять бронированиями, отслеживать статусы съёмок и работать с заказами в едином кабинете.
                </p>
            </div>

            {status && (
                <div className="mb-4 rounded-xl bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-400">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div className="space-y-2">
                    <InputLabel htmlFor="email" value="Email" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} />
                </div>

                <div className="space-y-2">
                    <InputLabel htmlFor="password" value="Пароль" />
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} />
                </div>

                <div className="flex items-center gap-2">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        onChange={(e) => setData('remember', (e.target.checked || false) as false)}
                    />
                    <span className="text-sm text-white/50">Запомнить меня</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-sm text-white/40 transition hover:text-brand"
                        >
                            Забыли пароль?
                        </Link>
                    )}
                    <Button type="submit" disabled={processing}>
                        Войти
                    </Button>
                </div>

                <div className="border-t border-white/[0.06] pt-4 text-center">
                    <Link href={route('register')} className="text-sm text-white/40 transition hover:text-brand-light">
                        Нет аккаунта? Зарегистрироваться
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
