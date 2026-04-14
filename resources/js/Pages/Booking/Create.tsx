import SiteLayout from '@/Layouts/SiteLayout';
import InputError from '@/Components/InputError';
import { money } from '@/shared/lib';
import { formatRuPhoneInput, isCompleteRuMobilePhone } from '@/shared/phone';
import { Service, SiteUser } from '@/shared/types';
import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Select } from '@/Components/ui/select';
import { Label } from '@/Components/ui/label';
import { Card, CardContent } from '@/Components/ui/card';
import { SectionLabel } from '@/Components/ui/section-label';
import { FileUpload } from '@/Components/ui/file-upload';
import { Camera, Calendar, ArrowRight, ArrowLeft, Check, User, Phone, Mail } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import ScrollReveal from '@/Components/ScrollReveal';

function minutesToTimeString(totalMinutes: number): string {
    const clamped = Math.max(0, totalMinutes);
    const h = Math.floor(clamped / 60);
    const m = clamped % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function parseTimeToMinutes(t: string): number | null {
    const m = t.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    return h * 60 + min;
}

function addMinutesToTimeString(t: string, add: number): string {
    const start = parseTimeToMinutes(t);
    if (start === null) return '';
    return minutesToTimeString(start + add);
}

type BusyInterval = { start: string; end: string };

const WORK_START_MIN = 9 * 60;
const WORK_END_MIN = 21 * 60;
const SLOT_STEP_MIN = 15;

function localYmd(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function intervalOverlapsBusy(startMin: number, endMin: number, busy: BusyInterval[]): boolean {
    for (const b of busy) {
        const bs = parseTimeToMinutes(b.start);
        const be = parseTimeToMinutes(b.end);
        if (bs === null || be === null) continue;
        if (startMin < be && endMin > bs) return true;
    }
    return false;
}

/** Старты с шагом SLOT_STEP_MIN, при которых весь блок [start, start+duration) свободен и укладывается до 21:00. */
function freeStartTimes(durationMinutes: number, busy: BusyInterval[]): string[] {
    const out: string[] = [];
    const maxStart = WORK_END_MIN - durationMinutes;
    for (let t = WORK_START_MIN; t <= maxStart; t += SLOT_STEP_MIN) {
        if (!intervalOverlapsBusy(t, t + durationMinutes, busy)) {
            out.push(minutesToTimeString(t));
        }
    }
    return out;
}

const STEPS = [
    { label: 'Тариф', number: 1 },
    { label: 'Контакты', number: 2 },
    { label: 'Дата и время', number: 3 },
    { label: 'Детали', number: 4 },
    { label: 'Подтверждение', number: 5 },
];

export default function BookingCreate({ services, userProfile }: { services: Service[]; userProfile?: Partial<SiteUser> | null }) {
    const [step, setStep] = useState(0);
    const [dayBusy, setDayBusy] = useState<BusyInterval[] | null>(null);
    const [dayBusyLoading, setDayBusyLoading] = useState(false);
    const todayMin = useMemo(() => localYmd(), []);

    const form = useForm({
        service_id: services[0]?.id ?? 0,
        customer_name: userProfile?.name ?? '',
        customer_phone: userProfile?.phone ? formatRuPhoneInput(userProfile.phone) : '',
        customer_email: userProfile?.email ?? '',
        shoot_date: '',
        shoot_time: '14:00',
        comment: '',
        answers: {
            location: '',
            goal: '',
        },
        reference_paths: [] as string[],
    });

    const currentService = services.find((s) => s.id === Number(form.data.service_id));

    const shootSlot = useMemo(() => {
        if (!currentService) {
            return { minTime: '09:00', maxTime: '21:00', endTime: '', durationLabel: '' };
        }
        const d = currentService.duration_minutes;
        const maxStart = 21 * 60 - d;
        const hours = Math.floor(d / 60);
        const mins = d % 60;
        const durationLabel = mins ? `${hours} ч ${mins} мин` : `${hours} ч`;
        return {
            minTime: '09:00',
            maxTime: minutesToTimeString(Math.max(9 * 60, maxStart)),
            endTime: addMinutesToTimeString(form.data.shoot_time, d),
            durationLabel,
        };
    }, [currentService, form.data.shoot_time]);

    useEffect(() => {
        if (!form.data.shoot_date) {
            setDayBusy(null);
            return;
        }
        let cancelled = false;
        setDayBusyLoading(true);
        const url = `${route('booking.availability')}?date=${encodeURIComponent(form.data.shoot_date)}`;
        fetch(url, {
            headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            credentials: 'same-origin',
        })
            .then((r) => {
                if (!r.ok) throw new Error('availability');
                return r.json() as Promise<{ busy: BusyInterval[] }>;
            })
            .then((data) => {
                if (!cancelled) setDayBusy(data.busy ?? []);
            })
            .catch(() => {
                if (!cancelled) setDayBusy([]);
            })
            .finally(() => {
                if (!cancelled) setDayBusyLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, [form.data.shoot_date]);

    const freeSlots = useMemo(() => {
        if (!currentService || dayBusy === null) return null;
        return freeStartTimes(currentService.duration_minutes, dayBusy);
    }, [currentService, dayBusy]);

    useEffect(() => {
        if (!freeSlots || freeSlots.length === 0) return;
        if (!freeSlots.includes(form.data.shoot_time)) {
            form.setData('shoot_time', freeSlots[0]);
        }
    }, [freeSlots]);

    const canNext = () => {
        switch (step) {
            case 0: return !!currentService;
            case 1:
                return (
                    form.data.customer_name.trim() !== '' &&
                    isCompleteRuMobilePhone(form.data.customer_phone) &&
                    form.data.customer_email.trim() !== ''
                );
            case 2:
                if (form.data.shoot_date === '' || dayBusyLoading || freeSlots === null) return false;
                if (freeSlots.length === 0) return false;
                return freeSlots.includes(form.data.shoot_time);
            case 3: return true;
            case 4: return true;
            default: return false;
        }
    };

    const goNext = () => { if (canNext() && step < STEPS.length - 1) setStep(step + 1); };
    const goBack = () => { if (step > 0) setStep(step - 1); };

    const submit = () => {
        form.post(route('booking.store'), {
            preserveScroll: true,
            onError: () => setStep(2),
        });
    };

    return (
        <SiteLayout>
            <Head title="Бронирование" />
            <div className="mx-auto max-w-[1400px] px-8 pb-16 pt-4 md:px-16">
                <ScrollReveal animation="fade-up">
                <SectionLabel number={1} label="бронирование" />
                <h1 className="mt-6 text-heading">Бронирование съёмки</h1>
                </ScrollReveal>

                {/* Step indicator */}
                <div className="mt-10 flex items-center gap-1">
                    {STEPS.map((s, i) => (
                        <div key={i} className="flex items-center gap-1">
                            <button
                                onClick={() => i < step && setStep(i)}
                                className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs transition ${
                                    i === step
                                        ? 'bg-brand text-white'
                                        : i < step
                                            ? 'bg-brand/20 text-brand cursor-pointer hover:bg-brand/30'
                                            : 'bg-white/[0.06] text-white/30'
                                }`}
                            >
                                {i < step ? <Check size={14} /> : s.number}
                            </button>
                            <span className={`hidden font-mono text-xs uppercase tracking-wider sm:inline ${
                                i === step ? 'text-white/70' : 'text-white/30'
                            }`}>
                                {s.label}
                            </span>
                            {i < STEPS.length - 1 && (
                                <div className={`mx-2 h-px w-6 lg:w-12 ${i < step ? 'bg-brand/40' : 'bg-white/10'}`} />
                            )}
                        </div>
                    ))}
                </div>

                <ScrollReveal animation="fade-up" delay={200}>
                <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                    {/* Form area */}
                    <Card>
                        <CardContent className="space-y-6">
                            {(form.errors.shoot_time || form.errors.shoot_date) && (
                                <div
                                    role="alert"
                                    className="rounded-xl border border-red-400/30 bg-red-500/[0.08] px-4 py-3 text-sm text-red-100"
                                >
                                    {form.errors.shoot_date && (
                                        <p className="font-medium">{form.errors.shoot_date}</p>
                                    )}
                                    {form.errors.shoot_time && (
                                        <p className={form.errors.shoot_date ? 'mt-2 font-medium' : 'font-medium'}>
                                            {form.errors.shoot_time}
                                        </p>
                                    )}
                                    {step !== 2 && (
                                        <p className="mt-2 text-xs text-red-100/70">
                                            Откройте шаг «Дата и время» и выберите свободный слот.
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Step 0: Service */}
                            {step === 0 && (
                                <div className="space-y-5">
                                    <h2 className="text-2xl">Выберите тариф</h2>
                                    <div className="space-y-3">
                                        {services.map((service) => (
                                            <label
                                                key={service.id}
                                                className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition ${
                                                    Number(form.data.service_id) === service.id
                                                        ? 'border-brand/40 bg-brand/[0.06]'
                                                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/15'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="service_id"
                                                    value={service.id}
                                                    checked={Number(form.data.service_id) === service.id}
                                                    onChange={() => form.setData('service_id', service.id)}
                                                    className="mt-1 border-white/20 bg-white/[0.04] text-brand focus:ring-brand/30"
                                                />
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <h3 className="text-xl">{service.title}</h3>
                                                        <span className="text-xl text-brand">{money(service.price)}</span>
                                                    </div>
                                                    <p className="mt-1 text-sm text-white/45">{service.short_description}</p>
                                                    <p className="mt-2 font-mono text-xs text-white/30">
                                                        {Math.floor(service.duration_minutes / 60)} ч
                                                    </p>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step 1: Contact info */}
                            {step === 1 && (
                                <div className="space-y-5">
                                    <h2 className="text-2xl">Контактные данные</h2>
                                    <div className="space-y-2">
                                        <Label>Имя</Label>
                                        <div className="relative">
                                            <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                                            <Input className="pl-11" placeholder="Ваше имя" value={form.data.customer_name} onChange={(e) => form.setData('customer_name', e.target.value)} />
                                        </div>
                                        <InputError message={form.errors.customer_name} />
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>Телефон</Label>
                                            <div className="relative">
                                                <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                                                <Input
                                                    className="pl-11"
                                                    type="tel"
                                                    placeholder="+7 (999) 111-22-33"
                                                    value={form.data.customer_phone}
                                                    onChange={(e) => form.setData('customer_phone', formatRuPhoneInput(e.target.value))}
                                                />
                                            </div>
                                            <InputError message={form.errors.customer_phone} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Email</Label>
                                            <div className="relative">
                                                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/25" />
                                                <Input className="pl-11" type="email" placeholder="email@example.com" value={form.data.customer_email} onChange={(e) => form.setData('customer_email', e.target.value)} />
                                            </div>
                                            <InputError message={form.errors.customer_email} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Date & time */}
                            {step === 2 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl">Дата и время съёмки</h2>
                                    {currentService && (
                                        <p className="text-white/55">
                                            Длительность: <span className="text-white/90">{shootSlot.durationLabel}</span>. Рабочее окно{' '}
                                            <strong className="text-white/80">09:00–21:00</strong>. Красным на шкале отмечено уже занятое время.
                                            {shootSlot.endTime && (
                                                <>
                                                    {' '}
                                                    Ваш интервал:{' '}
                                                    <span className="font-mono text-brand-light">
                                                        {form.data.shoot_time} — {shootSlot.endTime}
                                                    </span>
                                                </>
                                            )}
                                        </p>
                                    )}

                                    <div className="space-y-2">
                                        <Label>Дата</Label>
                                        <Input
                                            type="date"
                                            min={todayMin}
                                            value={form.data.shoot_date}
                                            onChange={(e) => form.setData('shoot_date', e.target.value)}
                                        />
                                        <InputError message={form.errors.shoot_date} />
                                    </div>

                                    {form.data.shoot_date && (
                                        <div className="space-y-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                                            <div className="flex items-center justify-between text-xs text-white/45">
                                                <span>09:00</span>
                                                <span className="text-white/30">занятость дня</span>
                                                <span>21:00</span>
                                            </div>
                                            <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/10">
                                                {dayBusy !== null &&
                                                    dayBusy.map((b, i) => {
                                                        const bs = parseTimeToMinutes(b.start);
                                                        const be = parseTimeToMinutes(b.end);
                                                        if (bs === null || be === null) return null;
                                                        const clampS = Math.max(bs, WORK_START_MIN);
                                                        const clampE = Math.min(be, WORK_END_MIN);
                                                        if (clampE <= clampS) return null;
                                                        const span = WORK_END_MIN - WORK_START_MIN;
                                                        const left = ((clampS - WORK_START_MIN) / span) * 100;
                                                        const width = ((clampE - clampS) / span) * 100;
                                                        return (
                                                            <div
                                                                key={i}
                                                                className="absolute top-0 h-full rounded-sm bg-red-500/75"
                                                                style={{ left: `${left}%`, width: `${width}%` }}
                                                                title={`Занято: ${b.start}–${b.end}`}
                                                            />
                                                        );
                                                    })}
                                            </div>
                                            <div className="flex gap-4 text-[11px] text-white/35">
                                                <span className="flex items-center gap-1.5">
                                                    <span className="h-2 w-2 rounded-full bg-white/25" /> свободно
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <span className="h-2 w-2 rounded-full bg-red-500/75" /> занято
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <Label>Время начала</Label>
                                        {dayBusyLoading && (
                                            <p className="text-sm text-white/40">Загружаем расписание на выбранную дату…</p>
                                        )}
                                        {!dayBusyLoading && form.data.shoot_date && freeSlots !== null && freeSlots.length === 0 && (
                                            <p className="text-sm text-amber-200/90">
                                                На эту дату нет свободных слотов для выбранного тарифа в интервале 9:00–21:00. Выберите
                                                другую дату или другой тариф.
                                            </p>
                                        )}
                                        {!dayBusyLoading && freeSlots !== null && freeSlots.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {freeSlots.map((t) => (
                                                    <button
                                                        key={t}
                                                        type="button"
                                                        onClick={() => form.setData('shoot_time', t)}
                                                        className={`rounded-full border px-3 py-2 font-mono text-sm transition ${
                                                            form.data.shoot_time === t
                                                                ? 'border-brand/50 bg-brand/20 text-white'
                                                                : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white'
                                                        }`}
                                                    >
                                                        {t}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                        <InputError message={form.errors.shoot_time} />
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Details & references */}
                            {step === 3 && (
                                <div className="space-y-5">
                                    <h2 className="text-2xl">Детали и референсы</h2>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>Локация / студия</Label>
                                            <Input placeholder="Студия, улица..." value={form.data.answers.location} onChange={(e) => form.setData('answers', { ...form.data.answers, location: e.target.value })} />
                                            <InputError message={form.errors['answers.location']} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Цель съёмки</Label>
                                            <Input placeholder="Для каталога, бренда..." value={form.data.answers.goal} onChange={(e) => form.setData('answers', { ...form.data.answers, goal: e.target.value })} />
                                            <InputError message={form.errors['answers.goal']} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Комментарий и пожелания</Label>
                                        <Textarea placeholder="Расскажите о ваших пожеланиях..." rows={4} value={form.data.comment} onChange={(e) => form.setData('comment', e.target.value)} />
                                        <InputError message={form.errors.comment} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Референсы</Label>
                                        <FileUpload
                                            folder="references"
                                            multiple
                                            value={form.data.reference_paths}
                                            onChange={(paths) => form.setData('reference_paths', paths)}
                                            accept="image/jpeg,image/png,image/gif,image/webp,application/pdf"
                                            label="Загрузите референсы для съёмки"
                                            hint="JPG, PNG, WebP, PDF до 20 МБ (несколько файлов)"
                                        />
                                        <InputError message={form.errors.reference_paths} />
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Confirmation */}
                            {step === 4 && currentService && (
                                <div className="space-y-5">
                                    <h2 className="text-2xl">Подтверждение</h2>
                                    <div className="space-y-3 rounded-xl bg-white/[0.03] p-5 font-mono text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-white/40">Тариф</span>
                                            <span>{currentService.title}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/40">Имя</span>
                                            <span>{form.data.customer_name}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/40">Телефон</span>
                                            <span>{form.data.customer_phone}</span>
                                        </div>
                                        {form.data.customer_email && (
                                            <div className="flex justify-between">
                                                <span className="text-white/40">Email</span>
                                                <span>{form.data.customer_email}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between">
                                            <span className="text-white/40">Дата</span>
                                            <span>{form.data.shoot_date}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/40">Время съёмки</span>
                                            <span className="text-right">
                                                {form.data.shoot_time}
                                                {shootSlot.endTime && (
                                                    <span className="block font-mono text-sm text-white/45">
                                                        до {shootSlot.endTime} ({shootSlot.durationLabel})
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                        {form.data.answers.location && (
                                            <div className="flex justify-between">
                                                <span className="text-white/40">Локация</span>
                                                <span>{form.data.answers.location}</span>
                                            </div>
                                        )}
                                        {form.data.comment && (
                                            <div className="border-t border-white/[0.06] pt-3">
                                                <span className="text-white/40">Комментарий</span>
                                                <p className="mt-1 text-white/70">{form.data.comment}</p>
                                            </div>
                                        )}
                                        {form.data.reference_paths.length > 0 && (
                                            <div className="flex justify-between">
                                                <span className="text-white/40">Референсы</span>
                                                <span>{form.data.reference_paths.length} шт.</span>
                                            </div>
                                        )}
                                        <div className="border-t border-white/[0.06] pt-3">
                                            <div className="flex justify-between text-base">
                                                <span className="text-white/50">Стоимость</span>
                                                <span className="text-xl">{money(currentService.price)}</span>
                                            </div>
                                            <div className="mt-2 flex justify-between">
                                                <span className="text-brand">Предоплата 50%</span>
                                                <span className="text-brand">{money(Math.floor(currentService.price * 0.5))}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Navigation */}
                            <div className="flex items-center justify-between border-t border-white/[0.06] pt-5">
                                {step > 0 ? (
                                    <Button variant="ghost" onClick={goBack}>
                                        <ArrowLeft size={16} className="mr-2" /> Назад
                                    </Button>
                                ) : <div />}

                                {step < STEPS.length - 1 ? (
                                    <Button onClick={goNext} disabled={!canNext()}>
                                        Далее <ArrowRight size={16} className="ml-2" />
                                    </Button>
                                ) : (
                                    <Button onClick={submit} size="lg" disabled={form.processing}>
                                        <Calendar size={16} className="mr-2" /> Перейти к оплате
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Side info */}
                    <div className="space-y-6">
                        {currentService && (
                            <Card className="bg-surface-raised">
                                <CardContent className="space-y-4">
                                    <span className="mono-label-brand">Выбранный тариф</span>
                                    <div className="flex items-center gap-3">
                                        <Camera size={18} className="text-brand" />
                                        <h2 className="text-2xl">{currentService.title}</h2>
                                    </div>
                                    <p className="text-white/50">{currentService.short_description}</p>
                                    {currentService.includes && (
                                        <div className="space-y-1.5 text-sm text-white/45">
                                            {currentService.includes.map((item) => (
                                                <p key={item} className="flex items-start gap-2">
                                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                                                    {item}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                    <div className="border-t border-white/[0.06] pt-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl">{money(currentService.price)}</span>
                                            <span className="mono-label text-brand">
                                                Предоплата {money(Math.floor(currentService.price * 0.5))}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        <Card className="bg-surface-raised">
                            <CardContent className="space-y-3">
                                <span className="mono-label">Как это работает</span>
                                <div className="space-y-3 text-sm text-white/50">
                                    <p>1. Выберите подходящий тариф</p>
                                    <p>2. Заполните контактные данные</p>
                                    <p>3. Укажите удобную дату и время</p>
                                    <p>4. Добавьте детали и референсы</p>
                                    <p>5. Подтвердите и оплатите предоплату 50%</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
                </ScrollReveal>
            </div>
        </SiteLayout>
    );
}
