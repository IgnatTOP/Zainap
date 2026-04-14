export const money = (value: number) =>
    new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 0,
    }).format(value);

export const date = (value?: string | null) =>
    value
        ? new Intl.DateTimeFormat('ru-RU', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
          }).format(new Date(value))
        : '—';

export const statusLabel = (status: string) =>
    ({
        new: 'Новая',
        awaiting_payment: 'Ожидает оплаты',
        confirmed: 'Подтверждена',
        in_progress: 'В работе',
        shot_completed: 'Съёмка проведена',
        materials_ready: 'Материалы готовы',
        completed: 'Завершена',
        cancelled: 'Отменена',
        unpaid: 'Не оплачено',
        pending: 'Ожидает оплаты',
        partially_paid: 'Оплачено частично',
        paid: 'Оплачено',
        failed: 'Ошибка оплаты',
        refunded: 'Возврат',
        processing: 'В обработке',
        ready_or_shipped: 'Готов / отправлен',
    }[status] ?? status);

export const shopOrderStatusLabel = (status: string) =>
    ({
        new: 'Новый',
        confirmed: 'Подтверждён',
        processing: 'В обработке',
        ready_or_shipped: 'Готов / отправлен',
        completed: 'Завершён',
        cancelled: 'Отменён',
    }[status] ?? statusLabel(status));

export const shopOrderPaymentMethodLabel = (method: string) =>
    ({
        card_online: 'Банковская карта',
        cash_on_delivery: 'Наличными при получении',
        bank_transfer: 'Безналичный расчёт',
    }[method] ?? method);

export const portfolioLayoutLabel = (layout: string) =>
    ({
        'editorial-grid': 'Редакционная сетка',
        'three-by-three': 'Сетка 3x3',
        'vertical-story': 'Вертикальная лента',
    }[layout] ?? layout);

export const storageUrl = (path?: string | null) => {
    if (!path) return '';
    
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
        return path;
    }
    
    return `/storage/${path}`;
};
