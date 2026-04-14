import { PropsWithChildren, ReactNode } from 'react';
import {
    LayoutDashboard, CalendarCheck, Layers, Image,
    ShoppingBag, MessageSquareQuote, Users, Package,
    Settings, type LucideIcon,
} from 'lucide-react';

interface AdminLink {
    href: string;
    label: string;
    active: boolean;
    icon: ReactNode;
    description: string;
}

const icons: Record<string, LucideIcon> = {
    dashboard: LayoutDashboard,
    bookings: CalendarCheck,
    services: Layers,
    portfolio: Image,
    products: ShoppingBag,
    testimonials: MessageSquareQuote,
    users: Users,
    orders: Package,
    settings: Settings,
};

const descriptions: Record<string, string> = {
    dashboard: 'Статистика и обзор',
    bookings: 'Управление записями на съёмки',
    services: 'Тарифы и пакеты услуг',
    portfolio: 'Проекты и галереи',
    products: 'Товары магазина',
    testimonials: 'Отзывы клиентов',
    users: 'Клиенты и администраторы',
    orders: 'Заказы из магазина',
    settings: 'Настройки сайта',
};

export function getAdminLinks(active: string): AdminLink[] {
    const links = [
        { key: 'dashboard', href: route('admin.dashboard'), label: 'Обзор' },
        { key: 'bookings', href: route('admin.bookings.index'), label: 'Бронирования' },
        { key: 'services', href: route('admin.services.index'), label: 'Тарифы' },
        { key: 'portfolio', href: route('admin.portfolio.index'), label: 'Портфолио' },
        { key: 'products', href: route('admin.products.index'), label: 'Магазин' },
        { key: 'testimonials', href: route('admin.testimonials.index'), label: 'Отзывы' },
        { key: 'users', href: route('admin.users.index'), label: 'Пользователи' },
        { key: 'orders', href: route('admin.orders.index'), label: 'Заказы' },
        { key: 'settings', href: route('admin.settings.index'), label: 'Настройки' },
    ];

    return links.map(({ key, href, label }) => {
        const Icon = icons[key];
        return {
            href,
            label,
            active: active === key,
            icon: <Icon size={18} />,
            description: descriptions[key],
        };
    });
}

export function getAdminLinksRaw() {
    return [
        { key: 'dashboard', href: route('admin.dashboard'), label: 'Обзор', description: descriptions.dashboard, Icon: icons.dashboard },
        { key: 'bookings', href: route('admin.bookings.index'), label: 'Бронирования', description: descriptions.bookings, Icon: icons.bookings },
        { key: 'services', href: route('admin.services.index'), label: 'Тарифы', description: descriptions.services, Icon: icons.services },
        { key: 'portfolio', href: route('admin.portfolio.index'), label: 'Портфолио', description: descriptions.portfolio, Icon: icons.portfolio },
        { key: 'products', href: route('admin.products.index'), label: 'Магазин', description: descriptions.products, Icon: icons.products },
        { key: 'testimonials', href: route('admin.testimonials.index'), label: 'Отзывы', description: descriptions.testimonials, Icon: icons.testimonials },
        { key: 'users', href: route('admin.users.index'), label: 'Пользователи', description: descriptions.users, Icon: icons.users },
        { key: 'orders', href: route('admin.orders.index'), label: 'Заказы', description: descriptions.orders, Icon: icons.orders },
        { key: 'settings', href: route('admin.settings.index'), label: 'Настройки', description: descriptions.settings, Icon: icons.settings },
    ];
}
