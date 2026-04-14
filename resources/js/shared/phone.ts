/**
 * Formats a phone field as +7 (999) 111-22-33 while typing (Russian mobile).
 */
export function formatRuPhoneInput(raw: string): string {
    const stripped = raw.replace(/\D/g, '');
    if (stripped.length === 0) {
        return '';
    }

    let rest = stripped;
    if (rest.startsWith('8')) {
        rest = rest.slice(1);
    }
    if (rest.startsWith('7')) {
        rest = rest.slice(1);
    }
    rest = rest.slice(0, 10);

    if (rest.length === 0) {
        return '+7';
    }

    let out = '+7 (' + rest.slice(0, 3);
    if (rest.length <= 3) {
        return out;
    }
    out += ') ' + rest.slice(3, 6);
    if (rest.length <= 6) {
        return out;
    }
    out += '-' + rest.slice(6, 8);
    if (rest.length <= 8) {
        return out;
    }
    out += '-' + rest.slice(8, 10);
    return out;
}

/** +7 and 10 digits after country code. */
export function isCompleteRuMobilePhone(formatted: string): boolean {
    let d = formatted.replace(/\D/g, '');
    if (d.startsWith('8')) {
        d = '7' + d.slice(1);
    }
    if (!d.startsWith('7')) {
        return false;
    }
    return d.length === 11;
}
