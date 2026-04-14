import { Config } from 'ziggy-js';

export interface User {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    role: 'admin' | 'client';
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User | null;
    };
    flash: {
        generatedCredentials?: {
            email: string;
            password: string;
        } | null;
        accountCreatedFromCheckout: boolean;
    };
    site: Record<string, string>;
    modules: Record<string, boolean>;
    shop: {
        cartItemCount: number;
    };
    ziggy: Config & { location: string };
};
