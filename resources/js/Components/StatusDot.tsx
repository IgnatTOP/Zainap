import { cn } from '@/shared/cn';

type StatusDotVariant = 'active' | 'pending' | 'danger' | 'info';

interface StatusDotProps {
    variant?: StatusDotVariant;
    className?: string;
    label?: string;
}

const statusMap: Record<string, StatusDotVariant> = {
    // Booking statuses
    new: 'info',
    awaiting_payment: 'pending',
    confirmed: 'active',
    in_progress: 'active',
    shot_completed: 'active',
    materials_ready: 'info',
    completed: 'active',
    cancelled: 'danger',
    // Payment statuses
    unpaid: 'danger',
    pending: 'pending',
    partially_paid: 'pending',
    paid: 'active',
    failed: 'danger',
    refunded: 'info',
    // Order statuses
    processing: 'pending',
    ready_or_shipped: 'info',
};

export function getStatusVariant(status: string): StatusDotVariant {
    return statusMap[status] ?? 'info';
}

export default function StatusDot({ variant = 'info', className, label }: StatusDotProps) {
    return (
        <span className={cn('inline-flex items-center gap-2', className)}>
            <span className={cn('status-dot', variant)} />
            {label && <span className="text-xs text-white/50">{label}</span>}
        </span>
    );
}
