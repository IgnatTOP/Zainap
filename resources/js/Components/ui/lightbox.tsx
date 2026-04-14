import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxProps {
    images: Array<{ src: string; alt?: string }>;
    initialIndex?: number;
    open: boolean;
    onClose: () => void;
}

export function Lightbox({ images, initialIndex = 0, open, onClose }: LightboxProps) {
    const [current, setCurrent] = useState(initialIndex);

    useEffect(() => {
        if (open) setCurrent(initialIndex);
    }, [open, initialIndex]);

    const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);
    const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);

    useEffect(() => {
        if (!open) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [open, onClose, next, prev]);

    if (!open || images.length === 0) return null;

    const image = images[current];

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onClick={onClose}
        >
            {/* Close */}
            <button
                onClick={onClose}
                className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
            >
                <X size={20} />
            </button>

            {/* Counter */}
            <div className="absolute left-6 top-6 z-10 font-mono text-sm text-white/40">
                {current + 1} / {images.length}
            </div>

            {/* Prev */}
            {images.length > 1 && (
                <button
                    onClick={(e) => { e.stopPropagation(); prev(); }}
                    className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
                >
                    <ChevronLeft size={24} />
                </button>
            )}

            {/* Next */}
            {images.length > 1 && (
                <button
                    onClick={(e) => { e.stopPropagation(); next(); }}
                    className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
                >
                    <ChevronRight size={24} />
                </button>
            )}

            {/* Image */}
            <img
                src={image.src}
                alt={image.alt ?? ''}
                className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
                onClick={(e) => e.stopPropagation()}
            />

            {/* Thumbnails */}
            {images.length > 1 && (
                <div
                    className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2 overflow-x-auto rounded-2xl bg-black/60 p-2 backdrop-blur-sm"
                    onClick={(e) => e.stopPropagation()}
                >
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                                i === current ? 'border-brand' : 'border-transparent opacity-50 hover:opacity-80'
                            }`}
                        >
                            <img src={img.src} alt="" className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
