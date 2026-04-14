import { cn } from '@/shared/cn';

interface SectionLabelProps {
    number: number;
    label: string;
    className?: string;
}

export function SectionLabel({ number, label, className }: SectionLabelProps) {
    return (
        <div className={cn('flex items-center gap-4', className)}>
            <span className="font-mono text-sm text-white/40">[{number}]</span>
            <div className="h-px w-48 bg-white/15" />
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-white/40">
                {label}
            </span>
        </div>
    );
}
