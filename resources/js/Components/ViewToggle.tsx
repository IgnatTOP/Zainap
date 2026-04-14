import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/shared/cn';

export type ViewMode = 'grid' | 'list';

interface ViewToggleProps {
    view: ViewMode;
    onChange: (view: ViewMode) => void;
    className?: string;
}

export default function ViewToggle({ view, onChange, className }: ViewToggleProps) {
    return (
        <div className={cn("flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1", className)}>
            <button
                type="button"
                onClick={() => onChange('grid')}
                className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                    view === 'grid'
                        ? "bg-white/[0.08] text-white/90 shadow-sm"
                        : "text-white/30 hover:bg-white/[0.04] hover:text-white/70"
                )}
                aria-label="Grid view"
            >
                <LayoutGrid size={16} />
            </button>
            <button
                type="button"
                onClick={() => onChange('list')}
                className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                    view === 'list'
                        ? "bg-white/[0.08] text-white/90 shadow-sm"
                        : "text-white/30 hover:bg-white/[0.04] hover:text-white/70"
                )}
                aria-label="List view"
            >
                <List size={16} />
            </button>
        </div>
    );
}
