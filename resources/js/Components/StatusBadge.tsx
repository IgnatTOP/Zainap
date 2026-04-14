import { Badge, type BadgeProps } from '@/Components/ui/badge';
import { statusLabel } from '@/shared/lib';

const variantMap: Record<string, BadgeProps['variant']> = {
    new: 'info',
    awaiting_payment: 'warning',
    pending: 'warning',
    confirmed: 'success',
    paid: 'success',
    partially_paid: 'warning',
    in_progress: 'default',
    shot_completed: 'default',
    materials_ready: 'info',
    completed: 'success',
    cancelled: 'danger',
    failed: 'danger',
    processing: 'default',
    ready_or_shipped: 'info',
    not_paid: 'muted',
    fully_paid: 'success',
    payment_error: 'danger',
    refunded: 'warning',
    shipped: 'info',
    delivered: 'success',
};

export default function StatusBadge({ value }: { value: string }) {
    return (
        <Badge variant={variantMap[value] ?? 'muted'}>
            {statusLabel(value)}
        </Badge>
    );
}
