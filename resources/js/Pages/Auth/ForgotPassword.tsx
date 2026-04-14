import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Button } from '@/Components/ui/button';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Восстановление пароля" />

            <div className="mb-8">
                <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/35">
                    Восстановление доступа
                </p>
                <h2 className="mt-4 text-4xl text-white">Восстановление пароля</h2>
                <p className="mt-3 text-base leading-7 text-white/50">
                    Укажите email, и система отправит вам ссылку для безопасного сброса пароля.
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
                    <TextInput id="email" type="email" name="email" value={data.email} isFocused={true} onChange={(e) => setData('email', e.target.value)} />
                    <InputError message={errors.email} />
                </div>

                <Button type="submit" className="w-full" disabled={processing}>
                    Отправить ссылку
                </Button>
            </form>
        </GuestLayout>
    );
}
