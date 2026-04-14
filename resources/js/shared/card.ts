export type CardBrand = 'visa' | 'mastercard' | 'mir' | 'amex' | 'unionpay' | 'maestro' | 'other';

export function stripCardDigits(input: string): string {
    return input.replace(/\D/g, '');
}

export function luhnCheck(panDigits: string): boolean {
    const digits = stripCardDigits(panDigits);
    if (digits.length < 2) return false;
    let sum = 0;
    let alt = false;
    for (let i = digits.length - 1; i >= 0; i--) {
        let n = parseInt(digits[i]!, 10);
        if (Number.isNaN(n)) return false;
        if (alt) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        sum += n;
        alt = !alt;
    }
    return sum % 10 === 0;
}

export function detectCardBrand(panDigits: string): CardBrand {
    const d = stripCardDigits(panDigits);
    if (d.length < 1) return 'other';
    if (/^220[0-4]/.test(d)) return 'mir';
    if (/^4/.test(d)) return 'visa';
    if (/^3[47]/.test(d)) return 'amex';
    if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)/.test(d)) return 'mastercard';
    if (/^62/.test(d)) return 'unionpay';
    if (/^(50|5[6-9]|6)/.test(d)) return 'maestro';
    return 'other';
}

export function validateCardNumber(panDigits: string): boolean {
    const d = stripCardDigits(panDigits);
    if (d.length < 13 || d.length > 19) return false;
    if (!luhnCheck(d)) return false;

    const brand = detectCardBrand(d);
    switch (brand) {
        case 'amex':
            return d.length === 15;
        case 'mastercard':
            return d.length === 16;
        case 'visa':
            return d.length >= 13 && d.length <= 19;
        case 'mir':
            return d.length >= 16 && d.length <= 19;
        case 'unionpay':
            return d.length >= 16 && d.length <= 19;
        case 'maestro':
            return d.length >= 12 && d.length <= 19;
        default:
            return d.length === 16;
    }
}

export function formatCardNumberInput(raw: string): string {
    const digits = stripCardDigits(raw).slice(0, 19);
    const parts: string[] = [];
    for (let i = 0; i < digits.length; i += 4) {
        parts.push(digits.slice(i, i + 4));
    }
    return parts.join(' ');
}

export function formatExpiryInput(raw: string): string {
    const d = stripCardDigits(raw).slice(0, 4);
    if (d.length <= 2) return d;
    return `${d.slice(0, 2)}/${d.slice(2, 4)}`;
}

export function parseExpiry(input: string): { month: number; year: number } | null {
    const m = input.trim().match(/^(\d{2})\s*\/\s*(\d{2})$/);
    if (!m) return null;
    const month = parseInt(m[1]!, 10);
    const yy = parseInt(m[2]!, 10);
    if (month < 1 || month > 12) return null;
    return { month, year: 2000 + yy };
}

export function isExpiryValid(exp: { month: number; year: number }): boolean {
    const now = new Date();
    const cy = now.getFullYear();
    const cm = now.getMonth() + 1;
    if (exp.year > cy) return true;
    if (exp.year === cy && exp.month >= cm) return true;
    return false;
}

export function validateExpiryField(input: string): boolean {
    const exp = parseExpiry(input);
    if (!exp) return false;
    return isExpiryValid(exp);
}

export function validateCvv(cvv: string, brand: CardBrand): boolean {
    const d = stripCardDigits(cvv);
    if (brand === 'amex') return d.length === 4;
    return d.length === 3;
}

export function cardBrandLabel(brand: CardBrand): string {
    return (
        {
            visa: 'Visa',
            mastercard: 'Mastercard',
            mir: 'Мир',
            amex: 'American Express',
            unionpay: 'UnionPay',
            maestro: 'Maestro',
            other: 'Карта',
        } as Record<CardBrand, string>
    )[brand];
}
