import { useEffect, useRef, useState, useCallback } from 'react';
import { router, usePage } from '@inertiajs/react';
import { getAdminLinksRaw } from '@/shared/admin-links';
import { Command } from 'lucide-react';
import { PageProps } from '@/types';

export default function CommandPalette() {
    const { auth } = usePage<PageProps>().props;
    const isAdmin = auth.user?.role === 'admin';
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const links = getAdminLinksRaw();
    const filtered = query
        ? links.filter(
              (l) =>
                  l.label.toLowerCase().includes(query.toLowerCase()) ||
                  l.description.toLowerCase().includes(query.toLowerCase())
          )
        : links;

    useEffect(() => {
        if (!isAdmin) {
            return;
        }
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setOpen((prev) => !prev);
            }
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [isAdmin]);

    useEffect(() => {
        if (open) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [open]);

    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    const navigate = useCallback(
        (href: string) => {
            setOpen(false);
            router.visit(href);
        },
        []
    );

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((i) => (i < filtered.length - 1 ? i + 1 : 0));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((i) => (i > 0 ? i - 1 : filtered.length - 1));
        } else if (e.key === 'Enter' && filtered[selectedIndex]) {
            navigate(filtered[selectedIndex].href);
        }
    };

    if (!isAdmin) {
        return null;
    }

    if (!open) {
        return (
            <button
                onClick={() => setOpen(true)}
                className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-white/40 transition-all hover:border-white/15 hover:text-white/60"
            >
                <Command size={13} />
                <span className="hidden sm:inline">Поиск...</span>
                <kbd className="hidden rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-white/30 sm:inline-block">
                    ⌘K
                </kbd>
            </button>
        );
    }

    return (
        <div className="command-palette-backdrop" onClick={() => setOpen(false)}>
            <div
                className="command-palette-panel"
                onClick={(e) => e.stopPropagation()}
            >
                <input
                    ref={inputRef}
                    className="command-palette-input"
                    placeholder="Куда перейти..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={onKeyDown}
                />
                <div className="max-h-[320px] overflow-y-auto py-2">
                    {filtered.length === 0 && (
                        <p className="px-5 py-6 text-center text-sm text-white/30">
                            Ничего не найдено
                        </p>
                    )}
                    {filtered.map((link, i) => {
                        const Icon = link.Icon;
                        return (
                            <div
                                key={link.key}
                                className={`command-palette-item ${i === selectedIndex ? 'selected' : ''}`}
                                onClick={() => navigate(link.href)}
                                onMouseEnter={() => setSelectedIndex(i)}
                            >
                                <div className="icon">
                                    <Icon size={16} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{link.label}</p>
                                    <p className="text-xs text-white/35">{link.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="border-t border-white/[0.06] px-5 py-2.5">
                    <div className="flex items-center gap-4 text-[11px] text-white/25">
                        <span>↑↓ навигация</span>
                        <span>↵ перейти</span>
                        <span>esc закрыть</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
