export type ClientPanelActive = 'overview' | 'bookings' | 'orders' | 'profile';

export function getClientPanelLinks(active: ClientPanelActive) {
    return [
        { href: route('client.dashboard'), label: 'Обзор', active: active === 'overview' },
        { href: route('client.bookings.index'), label: 'Мои съёмки', active: active === 'bookings' },
        { href: route('client.orders.index'), label: 'Заказы магазина', active: active === 'orders' },
        { href: route('client.profile'), label: 'Личные данные', active: active === 'profile' },
    ];
}
