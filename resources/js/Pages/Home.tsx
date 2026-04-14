import SiteLayout from '@/Layouts/SiteLayout';
import { money, portfolioLayoutLabel } from '@/shared/lib';
import { formatRuPhoneInput } from '@/shared/phone';
import { PageProps } from '@/types';
import { PortfolioProject, Product, Service, Testimonial } from '@/shared/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { SectionLabel } from '@/Components/ui/section-label';
import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import { ArrowDownRight, ArrowRight, BriefcaseBusiness, ChevronLeft, ChevronRight, Clock, PhoneCall, Star, UserRound } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import ScrollReveal from '@/Components/ScrollReveal';
import StaggerGroup from '@/Components/StaggerGroup';

type Props = PageProps<{
    services: Service[];
    projects: PortfolioProject[];
    testimonials: Testimonial[];
    products: Product[];
}>;

const referenceAssets = {
    hero: [
        { src: '/reference/6.jpg', alt: 'Фото 1' },
        { src: '/reference/7.jpg', alt: 'Фото 2' },
    ],
    intro: { src: '/reference/2.jpg', alt: 'Фотограф' },
    backstageModel: { src: '/reference/3.png', alt: 'Backstage модель' },
    clothes: { src: '/reference/4.png', alt: 'Одежда' },
    backstageLight: { src: '/reference/5.png', alt: 'Backstage свет' },
} as const;

/* ---------- Hero Slider ---------- */
function HeroSlider() {
    const [current, setCurrent] = useState(0);
    const images = referenceAssets.hero;

    const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);
    const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);

    useEffect(() => {
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [next]);

    if (!images.length) return null;

    return (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
            {images.map((project, i) => (
                <div
                    key={project.src}
                    className="absolute inset-0 transition-opacity duration-700"
                    style={{ opacity: i === current ? 1 : 0 }}
                >
                    <img
                        src={project.src}
                        alt={project.alt}
                        className="h-full w-full object-cover object-top"
                    />
                </div>
            ))}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/50"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/50"
            >
                <ChevronRight size={20} />
            </button>
            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-white' : 'w-1.5 bg-white/40'}`}
                    />
                ))}
            </div>
        </div>
    );
}

export default function Home({ services, projects, testimonials, products }: Props) {
    const { site, modules } = usePage<PageProps>().props;
    const [leadPhone, setLeadPhone] = useState('');

    return (
        <SiteLayout>
            <Head title="Авторский сайт фотографа" />

            {/* ============ HERO ============ */}
            <section className="mx-auto max-w-[1400px] px-8 md:px-16">
                <div className="grid gap-12 pt-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
                    {/* Slider */}
                    <HeroSlider />

                    {/* Navigation menu */}
                    <div className="flex flex-col items-center justify-center gap-10">
                        <nav className="grid grid-cols-3 gap-x-16 gap-y-6 text-center">
                            <Link href="#obomne" className="text-xl text-white/70 transition hover:text-white">Обо мне</Link>
                            <Link href={route('services.index')} className="text-xl text-white/70 transition hover:text-white">Услуги</Link>
                            <Link href={route('portfolio.index')} className="text-xl text-white/70 transition hover:text-white">Портфолио</Link>
                            <Link href="#testimonials" className="text-xl text-white/70 transition hover:text-white">Отзывы</Link>
                            <Link href={route('shop.index')} className="text-xl text-white/70 transition hover:text-white">Мерч</Link>
                            <Link href="#footer" className="text-xl text-white/70 transition hover:text-white">Контакты</Link>
                        </nav>

                        <Link href={route('booking.create')}>
                            <Button size="lg">Записаться на съёмку</Button>
                        </Link>
                        <Link href={route('shop.index')} className="text-brand underline underline-offset-4 transition hover:text-brand-light">
                            Приобрести мерч
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ [1] INTRO / ОБО МНЕ ============ */}
            <ScrollReveal animation="fade-up">
            <section id="obomne" className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                <div className="rounded-2xl bg-surface-raised p-8 md:p-12">
                    <SectionLabel number={1} label="интро" />

                    <div className="mt-10 grid items-center gap-12 lg:grid-cols-[auto_1fr]">
                        {/* Photo */}
                        <img
                            src={referenceAssets.intro.src}
                            alt={referenceAssets.intro.alt}
                            className="w-full max-w-sm rounded-xl object-cover object-top lg:h-[460px] lg:w-[360px]"
                        />

                        {/* Text */}
                        <div className="space-y-8">
                            <p className="max-w-xl text-2xl leading-relaxed text-white/85 md:text-3xl">
                                Здравствуй! Меня зовут ZAYNAP YAMAN — я коммерческий фэшн-фотограф в России.
                                Создаю сильные и запоминающиеся визуальные образы для брендов и моделей.
                            </p>
                            <p className="max-w-lg text-lg text-white/55">
                                От концепции до результата: история и отражение личного бренда, рассказанные через объектив.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href={route('booking.create')}>
                                    <Button>Получить бесплатную консультацию</Button>
                                </Link>
                                <Link href="#testimonials" className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-white/60 transition hover:text-white">
                                    Лучше о моей работе расскажут сами клиенты
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            </ScrollReveal>

            {/* ============ [2] ADVANTAGES / ПРЕИМУЩЕСТВА ============ */}
            <section className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                <ScrollReveal animation="fade-up">
                <SectionLabel number={2} label="преимущества" />

                <h2 className="mt-10 text-center text-heading">
                    Почему нужно работать со мной?
                </h2>
                </ScrollReveal>

                {/* Advantage 1 */}
                <div className="mt-16 space-y-20">
                    <ScrollReveal animation="fade-up">
                    <div className="space-y-10">
                        <div className="space-y-5">
                            <h3 className="text-subheading">1. Индивидуальный подход</h3>
                            <p className="text-xl text-white/55">Каждый проект начинается с глубокого погружения в:</p>
                        </div>

                        <div className="mx-auto max-w-5xl px-2 pb-6 pt-10">
                            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)_minmax(0,1fr)] lg:items-center lg:gap-10">
                                <div className="order-2 flex flex-col gap-4 lg:order-1 lg:items-end lg:text-right">
                                    <div className="rounded-full border border-brand/30 bg-brand/[0.07] px-6 py-6 backdrop-blur-sm lg:max-w-[280px]">
                                        <p className="text-xl leading-snug">Анализ<br />целевой аудитории</p>
                                    </div>
                                    <div className="rounded-full border border-brand/30 bg-brand/[0.07] px-6 py-6 backdrop-blur-sm lg:max-w-[280px]">
                                        <p className="text-xl leading-snug">Философия бренда</p>
                                    </div>
                                </div>

                                <div className="order-1 w-full lg:order-2">
                                    <img
                                        src={referenceAssets.backstageModel.src}
                                        alt={referenceAssets.backstageModel.alt}
                                        className="mx-auto w-full max-w-md rounded-xl object-cover object-top shadow-[0_25px_80px_rgba(0,0,0,0.28)] lg:max-w-none"
                                    />
                                    <p className="mt-3 text-center font-mono text-xs text-white/30 lg:text-left">Backstage | 28 may 2025</p>
                                </div>

                                <div className="order-3 flex flex-col justify-center gap-4 lg:items-start">
                                    <div className="rounded-full border border-brand/30 bg-brand/[0.07] px-6 py-6 backdrop-blur-sm lg:max-w-[280px]">
                                        <p className="text-xl leading-snug">Анализ<br />маркетинговых задач</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="mx-auto max-w-4xl text-center text-xl text-white/55">
                            Я создаю уникальный визуальный язык, который становится вашим конкурентным преимуществом.
                            Вместо стандартных решений — персонализированная концепция, которая точно отражает ДНК вашей компании и говорит на языке ваших клиентов.
                        </p>
                    </div>

                    </ScrollReveal>

                    {/* Advantage 2 */}
                    <ScrollReveal animation="fade-up">
                    <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="relative">
                            <img src={referenceAssets.clothes.src} alt={referenceAssets.clothes.alt} className="w-full rounded-xl object-cover object-top lg:h-[370px]" />
                            <ArrowDownRight className="absolute -right-3 top-1/2 hidden h-20 w-20 -translate-y-1/2 text-brand/85 lg:block" strokeWidth={1.2} />
                        </div>
                        <div className="space-y-6 text-right">
                            <h3 className="text-subheading">2. Фокус на продающем результате</h3>
                            <p className="ml-auto max-w-[640px] text-xl text-white/55">
                                Моя задача — чтобы каждый снимок работал на вашу прибыль: наглядно представлял товар,
                                подчёркивал его ценность и побуждал к действию. Это инвестиция в визуальный контент,
                                который напрямую влияет на продажи.
                            </p>
                        </div>
                    </div>

                    </ScrollReveal>

                    {/* Advantage 3 */}
                    <ScrollReveal animation="fade-up">
                    <div className="space-y-8">
                        <h3 className="text-subheading">3. Съёмка под ключ</h3>
                        <p className="max-w-4xl text-xl text-white/55">
                            Я беру на себя полную организацию съёмки: от разработки креатива и подбора профессиональной команды
                            до контроля света на площадке и финальной ретуши по высоким фэшн-стандартам.
                            Это экономит ваше время и ресурсы, гарантируя безупречное качество на каждом этапе.
                        </p>

                        <div className="mx-auto max-w-3xl">
                            <img src={referenceAssets.backstageLight.src} alt={referenceAssets.backstageLight.alt} className="w-full rounded-xl object-cover object-top" />
                            <p className="mt-3 font-mono text-xs text-white/30">Backstage | 24 march 2025</p>
                        </div>
                    </div>
                    </ScrollReveal>
                </div>

                <ScrollReveal animation="fade-up">
                <div className="mt-16 text-center">
                    <Link href={route('services.index')}>
                        <Button size="lg">Перейти к услугам</Button>
                    </Link>
                </div>
                </ScrollReveal>
            </section>

            {/* ============ SERVICES / ТАРИФЫ ============ */}
            <section className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                <ScrollReveal animation="fade-up">
                <SectionLabel number={3} label="услуги" />
                </ScrollReveal>

                <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <Card key={service.id} className="group flex flex-col justify-between hover:border-brand/30">
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Clock size={16} className="text-brand" />
                                    <span className="mono-label-brand">
                                        {Math.floor(service.duration_minutes / 60)} ч
                                    </span>
                                </div>
                                <h3 className="text-2xl">{service.title}</h3>
                                <p className="text-white/50">{service.short_description}</p>
                                <p className="text-3xl text-brand">{money(service.price)}</p>
                            </CardContent>
                            <div className="p-6 pt-0">
                                <Link href={route('booking.create')}>
                                    <Button variant="secondary" size="sm" className="w-full group-hover:border-brand/40 group-hover:text-brand">
                                        Забронировать <ArrowRight size={14} className="ml-2" />
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    ))}
                </StaggerGroup>
            </section>

            {/* ============ PORTFOLIO PREVIEW ============ */}
            <section className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                <ScrollReveal animation="fade-up">
                <SectionLabel number={4} label="портфолио" />
                </ScrollReveal>

                <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2">
                    {projects.slice(0, 4).map((project) => (
                        <Link
                            key={project.id}
                            href={route('portfolio.show', project.slug)}
                            className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-raised transition-all duration-300 hover:border-white/15"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={project.cover_image}
                                    alt={project.title}
                                    className="h-80 w-full object-cover object-top transition duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="space-y-2 p-6">
                                <span className="mono-label-brand">{portfolioLayoutLabel(project.layout_template)}</span>
                                <h3 className="text-2xl">{project.title}</h3>
                                <p className="text-white/50">{project.excerpt}</p>
                            </div>
                        </Link>
                    ))}
                </StaggerGroup>

                <ScrollReveal animation="fade-up">
                <div className="mt-10 text-center">
                    <Link href={route('portfolio.index')}>
                        <Button variant="secondary" size="lg">
                            Смотреть все работы <ArrowRight size={16} className="ml-2" />
                        </Button>
                    </Link>
                </div>
                </ScrollReveal>
            </section>

            {/* ============ [5] BONUS PROGRAM ============ */}
            {modules?.bonus !== false && (
                <ScrollReveal animation="fade-up">
                <section className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                    <div className="rounded-2xl bg-surface-raised p-8 md:p-12">
                        <SectionLabel number={5} label="бонусная программа" />

                        <div className="mt-10 flex flex-col items-center text-center">
                            <p className="max-w-2xl text-2xl leading-relaxed text-white/80 md:text-3xl">
                                Получайте бонусы за каждую съёмку и экономьте на следующих.
                            </p>
                            <p className="mt-4 max-w-xl text-lg text-white/45">
                                Программа лояльности создана для тех, кто регулярно инвестирует в свой имидж.
                            </p>

                            {/* Steps */}
                            <div className="mt-12 flex w-full max-w-5xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                                <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 sm:max-w-[240px]">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand/30 font-mono text-sm text-brand">1</div>
                                    <p className="font-mono text-sm text-white/70">Регистрируйтесь<br />в личном кабинете</p>
                                </div>
                                <ArrowRight className="hidden h-5 w-5 text-brand/70 sm:block" strokeWidth={1.6} />
                                <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 sm:max-w-[240px]">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand/30 font-mono text-sm text-brand">2</div>
                                    <p className="font-mono text-sm text-white/70">За каждый заказ<br />+ 5% бонусов</p>
                                </div>
                                <ArrowRight className="hidden h-5 w-5 text-brand/70 sm:block" strokeWidth={1.6} />
                                <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 sm:max-w-[240px]">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand/30 font-mono text-sm text-brand">3</div>
                                    <p className="font-mono text-sm text-white/70">Оплачивайте бонусами<br />до 50% следующих заказов</p>
                                </div>
                            </div>

                            <p className="mt-8 text-xl text-brand">1 бонус = 1 рубль</p>

                            <Link href={route('register')} className="mt-6">
                                <Button>Зарегистрироваться в бонусной программе</Button>
                            </Link>
                        </div>
                    </div>
                </section>
                </ScrollReveal>
            )}

            {/* ============ TESTIMONIALS ============ */}
            <section id="testimonials" className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                <ScrollReveal animation="fade-up">
                <SectionLabel number={6} label="отзывы" />
                </ScrollReveal>

                <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((t) => (
                        <Card key={t.id} className="space-y-4">
                            <CardContent className="space-y-4">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} className="fill-brand text-brand" />
                                    ))}
                                </div>
                                <p className="text-lg leading-relaxed text-white/80">
                                    &laquo;{t.content}&raquo;
                                </p>
                                <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/40">
                                    {t.author_name}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </StaggerGroup>
            </section>

            {/* ============ SHOP PREVIEW ============ */}
            {products.length > 0 && (
                <section className="mx-auto mt-24 max-w-[1400px] px-8 md:px-16">
                    <ScrollReveal animation="fade-up">
                    <SectionLabel number={7} label="мерч" />
                    </ScrollReveal>

                    <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {products.slice(0, 4).map((product) => (
                            <Link
                                key={product.id}
                                href={route('shop.show', product.slug)}
                                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-raised transition hover:border-white/15"
                            >
                                <div className="overflow-hidden">
                                    {product.images?.[0]?.path ? (
                                        <img
                                            src={product.images[0].path}
                                            alt={product.title}
                                            className="h-64 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-64 w-full items-center justify-center bg-white/[0.04] text-sm text-white/30">
                                            Изображение товара появится после загрузки
                                        </div>
                                    )}
                                </div>
                                <div className="p-5">
                                    <h3 className="text-xl">{product.title}</h3>
                                    <p className="mt-1 text-sm text-white/45">{product.short_description}</p>
                                    <p className="mt-3 text-lg text-brand">{money(product.price)}</p>
                                </div>
                            </Link>
                        ))}
                    </StaggerGroup>

                    <ScrollReveal animation="fade-up">
                    <div className="mt-10 text-center">
                        <Link href={route('shop.index')}>
                            <Button variant="secondary">
                                Все товары <ArrowRight size={14} className="ml-2" />
                            </Button>
                        </Link>
                    </div>
                    </ScrollReveal>
                </section>
            )}

            {/* ============ [8] COOPERATION / СОТРУДНИЧЕСТВО ============ */}
            <ScrollReveal animation="fade-up">
            <section className="mx-auto mt-24 max-w-[1400px] px-8 pb-16 md:px-16">
                <SectionLabel number={8} label="сотрудничество" />

                <div className="mt-10 overflow-hidden rounded-[36px] border border-white/[0.08] bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))]">
                    <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
                        <div className="relative overflow-hidden border-b border-white/[0.08] p-8 md:p-10 lg:border-b-0 lg:border-r">
                            <div className="absolute -left-20 top-10 h-48 w-48 rounded-full bg-brand/10 blur-3xl" />
                            <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-white/[0.04] blur-3xl" />

                            <div className="relative">
                                <h2 className="max-w-xl text-heading">
                                    Вы фотограф, стилист или специалист из сферы,
                                    и хотите сотрудничать?
                                </h2>
                                <p className="mt-4 max-w-lg text-xl text-white/50">
                                    Оставьте свои контактные данные и кратко расскажите о направлении работы. Я свяжусь с вами, чтобы обсудить идею, формат съёмки или совместный проект.
                                </p>

                                <div className="mt-10 space-y-4">
                                    <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                                        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                                            <BriefcaseBusiness size={16} />
                                        </div>
                                        <div>
                                            <p className="font-mono text-xs uppercase tracking-[0.28em] text-white/35">Формат</p>
                                            <p className="mt-2 text-white/75">Съёмки, стилизация, продакшн, креативные коллаборации и коммерческие спецпроекты.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4">
                                        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                                            <PhoneCall size={16} />
                                        </div>
                                        <div>
                                            <p className="font-mono text-xs uppercase tracking-[0.28em] text-white/35">Связь</p>
                                            <p className="mt-2 text-white/75">Обычно отвечаю после получения запроса лично, без формальных автоответов и перегруза лишними шагами.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#111314] p-8 md:p-10">
                            <form className="space-y-5">
                                <div className="grid gap-5 md:grid-cols-2">
                                    <label className="block space-y-2">
                                        <span className="mono-label">Имя</span>
                                        <div className="relative">
                                            <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                                            <input
                                                type="text"
                                                placeholder="Как к вам обращаться"
                                                className="input-styled pl-11"
                                            />
                                        </div>
                                    </label>

                                    <label className="block space-y-2">
                                        <span className="mono-label">Контакт</span>
                                        <div className="relative">
                                            <PhoneCall className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                                            <input
                                                type="tel"
                                                placeholder="+7 (999) 111-22-33"
                                                className="input-styled pl-11"
                                                value={leadPhone}
                                                onChange={(e) => setLeadPhone(formatRuPhoneInput(e.target.value))}
                                            />
                                        </div>
                                    </label>
                                </div>

                                <label className="block space-y-2">
                                    <span className="mono-label">О проекте</span>
                                    <textarea
                                        placeholder="Опишите род деятельности, задачу, желаемый формат сотрудничества и любые важные детали"
                                        rows={6}
                                        className="input-styled min-h-[180px] resize-none"
                                    />
                                </label>

                                <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-5 md:flex-row md:items-center md:justify-between">
                                    <p className="max-w-sm font-mono text-xs uppercase tracking-[0.2em] text-white/30">
                                        Нажимая кнопку, вы подтверждаете готовность к обратной связи по вашему запросу.
                                    </p>
                                    <Button type="submit" size="lg" className="min-w-[220px]">
                                        Отправить запрос
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            </ScrollReveal>
        </SiteLayout>
    );
}
