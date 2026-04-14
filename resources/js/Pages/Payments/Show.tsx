import SiteLayout from '@/Layouts/SiteLayout';
import { money, statusLabel } from '@/shared/lib';
import {
    cardBrandLabel,
    detectCardBrand,
    formatCardNumberInput,
    formatExpiryInput,
    stripCardDigits,
    validateCardNumber,
    validateCvv,
    validateExpiryField,
    type CardBrand,
} from '@/shared/card';
import { Booking, Payment, ShopOrder } from '@/shared/types';
import { Head, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { CreditCard, Loader2, Lock } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';

const BANK_STATUS_MESSAGES = [
    'Устанавливаем защищённое соединение с банком…',
    'Передаём данные в процессинговый центр…',
    'Ожидаем ответ эмитента карты…',
    'Проверка лимитов и 3-D Secure…',
    'Завершаем авторизацию платежа…',
];

export type PaymentPageContext =
    | { type: 'booking'; booking: Booking }
    | { type: 'shop_order'; shopOrder: ShopOrder };

export default function PaymentShow({
    payment,
    context,
}: {
    payment: Payment;
    context: PaymentPageContext;
}) {
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [holder, setHolder] = useState('');
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);
    const [bankStatusIndex, setBankStatusIndex] = useState(0);
    const bankPhaseStartedAt = useRef(0);
    const paymentSucceededRef = useRef(false);
    const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const digits = stripCardDigits(cardNumber);
    const brand: CardBrand = useMemo(() => detectCardBrand(digits), [digits]);
    const brandTitle = cardBrandLabel(brand);

    const canSubmit = payment.status === 'pending';

    const heading =
        context.type === 'booking' ? 'Предоплата по бронированию' : 'Оплата заказа магазина';
    const lead =
        context.type === 'booking'
            ? 'Введите данные карты. Сумма предоплаты будет списана после подтверждения банка.'
            : 'Введите данные карты для оплаты заказа. После успешной авторизации заказ будет передан в обработку.';

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!canSubmit) return;

        const errors: Record<string, string> = {};
        if (!validateCardNumber(digits)) {
            errors.card = 'Неверный номер карты. Проверьте цифры и тип карты.';
        }
        if (!validateExpiryField(expiry)) {
            errors.expiry = 'Некорректный или просроченный срок (формат ММ/ГГ).';
        }
        if (!validateCvv(cvv, brand)) {
            errors.cvv = brand === 'amex' ? 'Введите 4 цифры CVC на лицевой стороне.' : 'Введите 3 цифры CVV на обороте.';
        }
        const h = holder.trim();
        if (h.length < 2) {
            errors.holder = 'Укажите имя держателя, как на карте.';
        }
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        paymentSucceededRef.current = false;
        bankPhaseStartedAt.current = Date.now();
        setBankStatusIndex(0);
        setProcessing(true);

        router.post(
            route('payments.complete', payment.id),
            {
                result: 'success',
                card_last4: digits.slice(-4),
                card_brand: brand,
                cardholder_name: h,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    paymentSucceededRef.current = true;
                },
                onFinish: () => {
                    if (paymentSucceededRef.current) {
                        return;
                    }
                    const minMs = 2600;
                    const elapsed = Date.now() - bankPhaseStartedAt.current;
                    const rest = Math.max(0, minMs - elapsed);
                    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
                    finishTimerRef.current = setTimeout(() => {
                        finishTimerRef.current = null;
                        if (!paymentSucceededRef.current) {
                            setProcessing(false);
                        }
                    }, rest);
                },
                onError: (errors) => {
                    const pick = (v: unknown): string | undefined => {
                        if (typeof v === 'string') return v;
                        if (Array.isArray(v) && typeof v[0] === 'string') return v[0];
                        return undefined;
                    };
                    const text =
                        pick(errors.card_last4) ??
                        pick(errors.card_brand) ??
                        pick(errors.cardholder_name) ??
                        pick(errors.result) ??
                        'Проверьте данные и попробуйте снова.';
                    setFieldErrors({ form: text });
                },
            },
        );
    };

    useEffect(() => {
        if (!processing) return;
        setBankStatusIndex(0);
        const id = window.setInterval(() => {
            setBankStatusIndex((i) => (i + 1) % BANK_STATUS_MESSAGES.length);
        }, 1100);
        return () => window.clearInterval(id);
    }, [processing]);

    useEffect(
        () => () => {
            if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
        },
        [],
    );

    return (
        <SiteLayout>
            <Head title={context.type === 'booking' ? 'Оплата предоплаты' : 'Оплата заказа'} />
            <div className="relative mx-auto max-w-3xl px-8 pb-16 pt-4 md:px-16">
                {processing && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-6 backdrop-blur-md animate-in fade-in duration-200"
                        role="status"
                        aria-live="polite"
                        aria-busy="true"
                    >
                        <div className="w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#0a0a0a] p-8 shadow-[0_0_80px_rgba(68,134,148,0.12)]">
                            <div className="flex flex-col items-center text-center">
                                <div className="relative mb-6 flex h-16 w-16 items-center justify-center">
                                    <span className="absolute inset-0 rounded-full border-2 border-brand/20" />
                                    <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand border-r-brand/40" />
                                    <Loader2 className="relative h-7 w-7 text-brand-light animate-pulse" />
                                </div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-brand-light/80">
                                    Банк-эквайер
                                </p>
                                <p
                                    key={bankStatusIndex}
                                    className="mt-4 min-h-[3rem] text-base leading-snug text-white/85 animate-in fade-in slide-in-from-bottom-1 duration-300"
                                >
                                    {BANK_STATUS_MESSAGES[bankStatusIndex]}
                                </p>
                                <p className="mt-3 text-xs text-white/40">Не закрывайте страницу до завершения операции</p>
                                <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                                    <div className="bank-pay-progress-bar h-full w-2/5 rounded-full bg-gradient-to-r from-brand/40 via-brand to-brand-light/80" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                <Card>
                    <CardContent className="space-y-8">
                        <div>
                            <span className="mono-label-brand">Оплата</span>
                            <h1 className="mt-4 text-heading">{heading}</h1>
                            <p className="mt-3 max-w-xl text-lg text-white/55">{lead}</p>
                        </div>

                        <div className="space-y-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-6">
                            {context.type === 'booking' ? (
                                <>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-white/50">Тариф</span>
                                        <span className="text-right">{context.booking.service.title}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-white/50">Дата съёмки</span>
                                        <span className="text-right">
                                            {context.booking.shoot_date} · {context.booking.shoot_time}
                                        </span>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="text-white/50">Заказ</span>
                                        <span className="text-right font-mono">#{context.shopOrder.id}</span>
                                    </div>
                                    <div className="space-y-2 text-sm text-white/45">
                                        {context.shopOrder.items.slice(0, 4).map((item) => (
                                            <div key={item.id} className="flex justify-between gap-4">
                                                <span className="min-w-0 truncate">{item.product_title}</span>
                                                <span className="shrink-0 text-white/55">
                                                    ×{item.quantity} · {money(item.line_total)}
                                                </span>
                                            </div>
                                        ))}
                                        {context.shopOrder.items.length > 4 && (
                                            <p className="text-white/35">И ещё позиций: {context.shopOrder.items.length - 4}</p>
                                        )}
                                    </div>
                                </>
                            )}
                            <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-3">
                                <span className="text-white/50">К оплате</span>
                                <span className="text-2xl text-brand">{money(payment.amount)}</span>
                            </div>
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-white/50">Статус платежа</span>
                                <Badge>{statusLabel(payment.status)}</Badge>
                            </div>
                        </div>

                        {!canSubmit ? (
                            <p className="text-center text-sm text-white/45">Этот платёж уже обработан.</p>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="rounded-2xl border border-white/[0.08] bg-black/20 p-5 space-y-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <Label className="text-white/70">Данные карты</Label>
                                        <span className="font-mono text-[11px] uppercase tracking-wider text-brand-light/90">
                                            {digits.length > 0 ? brandTitle : ' '}
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="card_pan">Номер карты</Label>
                                        <Input
                                            id="card_pan"
                                            inputMode="numeric"
                                            autoComplete="cc-number"
                                            placeholder="0000 0000 0000 0000"
                                            value={cardNumber}
                                            onChange={(e) => {
                                                setCardNumber(formatCardNumberInput(e.target.value));
                                                setFieldErrors((prev) => {
                                                    const next = { ...prev };
                                                    delete next.card;
                                                    return next;
                                                });
                                            }}
                                            className="font-mono text-lg tracking-wider"
                                        />
                                        {fieldErrors.card && <p className="text-sm text-red-400/90">{fieldErrors.card}</p>}
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="card_exp">Срок действия</Label>
                                            <Input
                                                id="card_exp"
                                                inputMode="numeric"
                                                autoComplete="cc-exp"
                                                placeholder="ММ/ГГ"
                                                value={expiry}
                                                onChange={(e) => {
                                                    setExpiry(formatExpiryInput(e.target.value));
                                                    setFieldErrors((prev) => {
                                                        const next = { ...prev };
                                                        delete next.expiry;
                                                        return next;
                                                    });
                                                }}
                                                className="font-mono"
                                            />
                                            {fieldErrors.expiry && <p className="text-sm text-red-400/90">{fieldErrors.expiry}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="card_cvv">CVC / CVV</Label>
                                            <Input
                                                id="card_cvv"
                                                inputMode="numeric"
                                                autoComplete="cc-csc"
                                                placeholder={brand === 'amex' ? '0000' : '000'}
                                                value={cvv}
                                                maxLength={brand === 'amex' ? 4 : 3}
                                                onChange={(e) => {
                                                    const max = brand === 'amex' ? 4 : 3;
                                                    setCvv(stripCardDigits(e.target.value).slice(0, max));
                                                    setFieldErrors((prev) => {
                                                        const next = { ...prev };
                                                        delete next.cvv;
                                                        return next;
                                                    });
                                                }}
                                                className="font-mono"
                                            />
                                            {fieldErrors.cvv && <p className="text-sm text-red-400/90">{fieldErrors.cvv}</p>}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="card_holder">Имя на карте</Label>
                                        <Input
                                            id="card_holder"
                                            autoComplete="cc-name"
                                            placeholder="IVAN IVANOV"
                                            value={holder}
                                            onChange={(e) => {
                                                setHolder(e.target.value.toUpperCase());
                                                setFieldErrors((prev) => {
                                                    const next = { ...prev };
                                                    delete next.holder;
                                                    return next;
                                                });
                                            }}
                                        />
                                        {fieldErrors.holder && <p className="text-sm text-red-400/90">{fieldErrors.holder}</p>}
                                    </div>
                                </div>

                                {fieldErrors.form && <p className="text-sm text-red-400/90">{fieldErrors.form}</p>}

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="flex items-center gap-2 text-xs text-white/35">
                                        <Lock size={14} className="shrink-0 text-brand-light/80" />
                                        Соединение защищено. Данные карты не сохраняются на сайте.
                                    </p>
                                    <Button type="submit" className="w-full sm:w-auto sm:min-w-[200px]" size="lg" disabled={processing}>
                                        <CreditCard size={16} className="mr-2" />
                                        {processing ? 'Обработка…' : `Оплатить ${money(payment.amount)}`}
                                    </Button>
                                </div>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </SiteLayout>
    );
}
