import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Button } from '@/Components/ui/button';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Подтверждение пароля" />

            <div className="mb-8">
                <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/35">
                    Защищённый раздел
                </p>
                <h2 className="mt-4 text-4xl text-white">Подтверждение пароля</h2>
                <p className="mt-3 text-base leading-7 text-white/50">
                    Это защищённая область. Пожалуйста, подтвердите пароль.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div className="space-y-2">
                    <InputLabel htmlFor="password" value="Пароль" />
                    <TextInput id="password" type="password" name="password" value={data.password} isFocused={true} onChange={(e) => setData('password', e.target.value)} />
                    <InputError message={errors.password} />
                </div>

                <Button type="submit" className="w-full" disabled={processing}>
                    Подтвердить
                </Button>
            </form>
        </GuestLayout>
    );
}
