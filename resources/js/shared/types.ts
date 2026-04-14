export type Role = 'admin' | 'client';

export interface SiteUser {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    role: Role;
}

export interface Service {
    id: number;
    title: string;
    slug: string;
    price: number;
    duration_minutes: number;
    short_description: string;
    description: string;
    includes?: string[];
    is_active: boolean;
}

export interface PortfolioImage {
    id: number;
    path: string;
    alt?: string | null;
    sort_order: number;
    focal_x?: number;
    focal_y?: number;
}

export interface PortfolioProject {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    subtitle?: string | null;
    description: string;
    cover_image: string;
    cover_focal_x?: number;
    cover_focal_y?: number;
    layout_template: string;
    theme_background: string;
    theme_text: string;
    theme_accent: string;
    images?: PortfolioImage[];
    images_count?: number;
    sort_date?: string | null;
    is_published: boolean;
}

export interface Testimonial {
    id: number;
    author_name: string;
    author_avatar?: string | null;
    content: string;
    review_date?: string | null;
    is_published: boolean;
}

export interface ProductImage {
    id: number;
    path: string;
    alt?: string | null;
}

export interface Product {
    id: number;
    title: string;
    slug: string;
    price: number;
    short_description: string;
    description: string;
    stock: number;
    is_active: boolean;
    images?: ProductImage[];
}

export interface Payment {
    id: number;
    amount: number;
    status: string;
    currency: string;
    provider: string;
}

export interface BookingFile {
    id: number;
    original_name: string;
    path: string;
    mime_type: string;
    size: number;
}

export interface BookingHistory {
    id: number;
    booking_status: string;
    payment_status?: string | null;
    comment?: string | null;
    created_at: string;
    actor?: SiteUser | null;
}

export interface Booking {
    id: number;
    status: string;
    payment_status: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string;
    shoot_date: string;
    shoot_time: string;
    comment?: string | null;
    answers?: Record<string, string>;
    total_amount: number;
    prepayment_amount: number;
    paid_amount: number;
    service: Service;
    files?: BookingFile[];
    files_count?: number;
    histories?: BookingHistory[];
    payments?: Payment[];
    user?: SiteUser;
}

export interface CartItem {
    id: number;
    quantity: number;
    unit_price: number;
    product: Product;
}

export interface Cart {
    id: number;
    items: CartItem[];
}

export interface ShopOrderItem {
    id: number;
    product_title: string;
    quantity: number;
    unit_price: number;
    line_total: number;
    product?: Product | null;
}

export interface ShopOrder {
    id: number;
    status: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string;
    delivery_method: string;
    payment_method: string;
    delivery_address?: string | null;
    comment?: string | null;
    total_amount: number;
    items: ShopOrderItem[];
}
