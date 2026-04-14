import { useState } from 'react';
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    rectSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { storageUrl } from '@/shared/lib';
import { GripVertical, Crosshair, X } from 'lucide-react';
import FocalPointPicker from './FocalPointPicker';

export interface GalleryImageItem {
    path: string;
    focal_x: number;
    focal_y: number;
}

interface SortableImageGridProps {
    images: GalleryImageItem[];
    onChange: (images: GalleryImageItem[]) => void;
}

export default function SortableImageGrid({ images, onChange }: SortableImageGridProps) {
    const [activeId, setActiveId] = useState<string | null>(null);
    const [focalIndex, setFocalIndex] = useState<number | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    );

    const ids = images.map((_, i) => `img-${i}`);

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        setActiveId(null);
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        const oldIndex = ids.indexOf(active.id as string);
        const newIndex = ids.indexOf(over.id as string);
        onChange(arrayMove(images, oldIndex, newIndex));
    };

    const activeIndex = activeId ? ids.indexOf(activeId) : -1;

    return (
        <div className="space-y-3">
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <SortableContext items={ids} strategy={rectSortingStrategy}>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                        {images.map((img, i) => (
                            <SortableImageCard
                                key={`img-${i}`}
                                id={`img-${i}`}
                                image={img}
                                index={i}
                                isActive={focalIndex === i}
                                onFocalClick={() => setFocalIndex(focalIndex === i ? null : i)}
                                onRemove={() => {
                                    const updated = images.filter((_, idx) => idx !== i);
                                    onChange(updated);
                                    if (focalIndex === i) setFocalIndex(null);
                                    else if (focalIndex !== null && focalIndex > i) setFocalIndex(focalIndex - 1);
                                }}
                            />
                        ))}
                    </div>
                </SortableContext>

                <DragOverlay>
                    {activeIndex >= 0 && (
                        <div className="rounded-lg border-2 border-brand shadow-2xl overflow-hidden opacity-90">
                            <img
                                src={storageUrl(images[activeIndex].path)}
                                alt=""
                                className="h-20 w-full object-cover"
                                style={{ objectPosition: `${images[activeIndex].focal_x}% ${images[activeIndex].focal_y}%` }}
                            />
                        </div>
                    )}
                </DragOverlay>
            </DndContext>

            {/* Focal point editor for selected image */}
            {focalIndex !== null && images[focalIndex] && (
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="mb-3 text-sm text-white/60">
                        Фокус фото #{focalIndex + 1}
                    </p>
                    <FocalPointPicker
                        imagePath={images[focalIndex].path}
                        focalX={images[focalIndex].focal_x}
                        focalY={images[focalIndex].focal_y}
                        onChange={(x, y) => {
                            const updated = [...images];
                            updated[focalIndex] = { ...updated[focalIndex], focal_x: x, focal_y: y };
                            onChange(updated);
                        }}
                    />
                </div>
            )}
        </div>
    );
}

function SortableImageCard({
    id,
    image,
    index,
    isActive,
    onFocalClick,
    onRemove,
}: {
    id: string;
    image: GalleryImageItem;
    index: number;
    isActive: boolean;
    onFocalClick: () => void;
    onRemove: () => void;
}) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`group relative overflow-hidden rounded-lg border transition ${
                isActive ? 'border-brand ring-1 ring-brand/30' : 'border-white/10 hover:border-white/20'
            }`}
        >
            <img
                src={storageUrl(image.path)}
                alt=""
                className="h-20 w-full object-cover"
                style={{ objectPosition: `${image.focal_x}% ${image.focal_y}%` }}
            />

            {/* Drag handle */}
            <button
                {...attributes}
                {...listeners}
                className="absolute left-1 top-1 flex h-6 w-6 cursor-grab items-center justify-center rounded bg-black/50 text-white/70 opacity-0 backdrop-blur-sm transition group-hover:opacity-100 active:cursor-grabbing"
            >
                <GripVertical size={12} />
            </button>

            {/* Index badge */}
            <span className="absolute bottom-1 left-1 font-mono text-[9px] text-white/50 drop-shadow">
                {index + 1}
            </span>

            {/* Focal point button */}
            <button
                type="button"
                onClick={onFocalClick}
                className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded bg-black/50 text-white/70 opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:text-brand"
            >
                <Crosshair size={10} />
            </button>

            {/* Remove button */}
            <button
                type="button"
                onClick={onRemove}
                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded bg-black/50 text-white/70 opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:text-red-400"
            >
                <X size={10} />
            </button>
        </div>
    );
}
