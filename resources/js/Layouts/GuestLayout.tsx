import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(68,134,148,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_20%),#000] px-4 py-8 font-serif">
            <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <section className="hidden rounded-[40px] border border-white/[0.08] bg-white/[0.03] p-10 backdrop-blur-sm lg:block">
                    <p className="font-mono text-xs uppercase tracking-[0.38em] text-brand">
                        Авторизация
                    </p>
                    <h1 className="mt-6 max-w-md text-5xl leading-[0.95] text-white">
                        Авторский вход в систему фотографа, а не безликая форма.
                    </h1>
                    <p className="mt-6 max-w-lg text-lg leading-8 text-white/55">
                        Бронирование, статусы съёмок, история заказов и управление контентом собраны в одном интерфейсе. Экран входа должен выглядеть как часть продукта, а не как техническая заглушка.
                    </p>
                    <div className="mt-10 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[28px] border border-white/[0.08] bg-black/40 p-5">
                            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                                Клиентский кабинет
                            </p>
                            <p className="mt-3 text-white/75">
                                Бронирование, мои съёмки, предоплата и история заказов.
                            </p>
                        </div>
                        <div className="rounded-[28px] border border-white/[0.08] bg-black/40 p-5">
                            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                                Админ-панель
                            </p>
                            <p className="mt-3 text-white/75">
                                Управление тарифами, кейсами портфолио, отзывами и магазином.
                            </p>
                        </div>
                    </div>
                    <Link
                        href={route('home')}
                        className="mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white/45 transition hover:text-white/80"
                    >
                        <span>&larr;</span>
                        Вернуться на сайт
                    </Link>
                </section>

                <div className="w-full rounded-[36px] border border-white/[0.08] bg-[#161819]/95 p-8 shadow-[0_32px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
                    <div className="mb-8 flex items-center justify-between">
                        <Link href="/" className="font-mono text-sm uppercase tracking-[0.4em] text-brand transition hover:text-brand-light">
                            ZAYNAP YAMAN
                        </Link>
                        <Link
                            href={route('home')}
                            className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/35 transition hover:text-white/70 lg:hidden"
                        >
                            На главную
                        </Link>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
