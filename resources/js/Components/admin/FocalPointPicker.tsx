import { useRef, useState, useCallback } from 'react';
import { storageUrl } from '@/shared/lib';
import { Crosshair, RotateCcw } from 'lucide-react';
import { Button } from '@/Components/ui/button';

interface FocalPointPickerProps {
    imagePath: string;
    focalX: number;
    focalY: number;
    onChange: (x: number, y: number) => void;
}

export default function FocalPointPicker({ imagePath, focalX, focalY, onChange }: FocalPointPickerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = useState(false);

    const updatePosition = useCallback(
        (clientX: number, clientY: number) => {
            const el = containerRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const x = Math.round(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
            const y = Math.round(Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100)));
            onChange(x, y);
        },
        [onChange],
    );

    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        setDragging(true);
        updatePosition(e.clientX, e.clientY);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!dragging) return;
        updatePosition(e.clientX, e.clientY);
    };

    const handleMouseUp = () => setDragging(false);

    return (
        <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-[1fr_200px]">
                {/* Main picker area */}
                <div>
                    <p className="mb-2 text-xs text-white/40">Кликните или перетащите точку фокуса</p>
                    <div
                        ref={containerRef}
                        className="relative cursor-crosshair select-none overflow-hidden rounded-xl border border-white/10"
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                    >
                        <img
                            src={storageUrl(imagePath)}
                            alt="Настройка фокуса"
                            className="block w-full object-contain"
                            draggable={false}
                            style={{ maxHeight: 400 }}
                        />
                        {/* Crosshair marker */}
                        <div
                            className="pointer-events-none absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.5),0_2px_8px_rgba(0,0,0,0.4)]"
                            style={{
                                left: `${focalX}%`,
                                top: `${focalY}%`,
                                background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                            }}
                        >
                            <Crosshair
                                size={16}
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-md"
                            />
                        </div>
                        {/* Guide lines */}
                        <div
                            className="pointer-events-none absolute left-0 right-0 h-px bg-white/20"
                            style={{ top: `${focalY}%` }}
                        />
                        <div
                            className="pointer-events-none absolute bottom-0 top-0 w-px bg-white/20"
                            style={{ left: `${focalX}%` }}
                        />
                    </div>
                </div>

                {/* Preview of how it looks cropped */}
                <div>
                    <p className="mb-2 text-xs text-white/40">Превью кропа</p>
                    <div className="space-y-2">
                        {/* Landscape crop preview */}
                        <div className="overflow-hidden rounded-lg border border-white/10" style={{ height: 120 }}>
                            <img
                                src={storageUrl(imagePath)}
                                alt="Превью"
                                className="h-full w-full object-cover"
                                style={{ objectPosition: `${focalX}% ${focalY}%` }}
                            />
                        </div>
                        {/* Square crop preview */}
                        <div className="overflow-hidden rounded-lg border border-white/10" style={{ height: 120, width: 120 }}>
                            <img
                                src={storageUrl(imagePath)}
                                alt="Превью"
                                className="h-full w-full object-cover"
                                style={{ objectPosition: `${focalX}% ${focalY}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <label className="text-xs text-white/40">X:</label>
                    <input
                        type="number"
                        min={0}
                        max={100}
                        value={focalX}
                        onChange={(e) => onChange(Number(e.target.value), focalY)}
                        className="w-16 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5 text-center text-sm text-white"
                    />
                    <span className="text-xs text-white/30">%</span>
                </div>
                <div className="flex items-center gap-2">
                    <label className="text-xs text-white/40">Y:</label>
                    <input
                        type="number"
                        min={0}
                        max={100}
                        value={focalY}
                        onChange={(e) => onChange(focalX, Number(e.target.value))}
                        className="w-16 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5 text-center text-sm text-white"
                    />
                    <span className="text-xs text-white/30">%</span>
                </div>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => onChange(50, 50)}
                    className="ml-auto gap-1.5 text-xs"
                >
                    <RotateCcw size={12} /> Сбросить
                </Button>
            </div>
        </div>
    );
}
