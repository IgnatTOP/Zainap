import { useState } from 'react';
import { storageUrl } from '@/shared/lib';
import { PortfolioProject } from '@/shared/types';
import EditorialGridTemplate from '@/Components/portfolio/EditorialGridTemplate';
import MosaicGridTemplate from '@/Components/portfolio/MosaicGridTemplate';
import VerticalStoryTemplate from '@/Components/portfolio/VerticalStoryTemplate';
import { ZoomIn, ZoomOut, Monitor } from 'lucide-react';

interface GalleryImageData {
    path: string;
    focal_x: number;
    focal_y: number;
}

interface PortfolioPreviewProps {
    title: string;
    subtitle: string;
    excerpt: string;
    description: string;
    coverImage: string;
    coverFocalX: number;
    coverFocalY: number;
    layoutTemplate: string;
    themeBackground: string;
    themeText: string;
    themeAccent: string;
    galleryImages: GalleryImageData[];
}

const ZOOM_LEVELS = [0.35, 0.5, 0.75] as const;

export default function PortfolioPreview({
    title,
    subtitle,
    excerpt,
    description,
    coverImage,
    coverFocalX,
    coverFocalY,
    layoutTemplate,
    themeBackground,
    themeText,
    themeAccent,
    galleryImages,
}: PortfolioPreviewProps) {
    const [zoomIndex, setZoomIndex] = useState(0);
    const zoom = ZOOM_LEVELS[zoomIndex];

    const project: PortfolioProject = {
        id: 0,
        title: title || 'Без названия',
        slug: '',
        excerpt: excerpt || '',
        subtitle: subtitle || null,
        description: description || 'Описание проекта...',
        cover_image: coverImage ? storageUrl(coverImage) : '',
        cover_focal_x: coverFocalX,
        cover_focal_y: coverFocalY,
        layout_template: layoutTemplate,
        theme_background: themeBackground,
        theme_text: themeText,
        theme_accent: themeAccent,
        images: galleryImages.map((img, i) => ({
            id: i + 1,
            path: storageUrl(img.path),
            alt: null,
            sort_order: i + 1,
            focal_x: img.focal_x,
            focal_y: img.focal_y,
        })),
        is_published: true,
    };

    const noop = () => {};

    const TemplateComponent = {
        'editorial-grid': EditorialGridTemplate,
        'three-by-three': MosaicGridTemplate,
        'vertical-story': VerticalStoryTemplate,
    }[layoutTemplate] ?? EditorialGridTemplate;

    if (!coverImage && galleryImages.length === 0) {
        return (
            <div className="flex h-64 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-white/30">
                <div className="text-center">
                    <Monitor size={32} className="mx-auto mb-3 opacity-30" />
                    <p>Загрузите обложку и фотографии для превью</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {/* Zoom controls */}
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => setZoomIndex(Math.max(0, zoomIndex - 1))}
                    disabled={zoomIndex === 0}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-white/50 transition hover:text-white disabled:opacity-30"
                >
                    <ZoomOut size={14} />
                </button>
                <span className="font-mono text-xs text-white/40">{Math.round(zoom * 100)}%</span>
                <button
                    type="button"
                    onClick={() => setZoomIndex(Math.min(ZOOM_LEVELS.length - 1, zoomIndex + 1))}
                    disabled={zoomIndex === ZOOM_LEVELS.length - 1}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-white/50 transition hover:text-white disabled:opacity-30"
                >
                    <ZoomIn size={14} />
                </button>
            </div>

            {/* Browser-like frame */}
            <div className="overflow-hidden rounded-xl border border-white/[0.08]">
                {/* Chrome bar */}
                <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4 py-2">
                    <div className="flex gap-1.5">
                        <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                        <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                        <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    </div>
                    <div className="mx-4 flex-1 rounded-md bg-white/[0.04] px-3 py-1 text-center font-mono text-[10px] text-white/25">
                        /portfolio/{title ? title.toLowerCase().replace(/\s+/g, '-') : 'project'}
                    </div>
                </div>

                {/* Preview viewport */}
                <div
                    className="overflow-auto bg-black"
                    style={{ maxHeight: 550 }}
                >
                    <div
                        style={{
                            transform: `scale(${zoom})`,
                            transformOrigin: 'top left',
                            width: `${100 / zoom}%`,
                        }}
                    >
                        <div
                            className="pointer-events-none [&_a]:pointer-events-none [&_button]:pointer-events-none [&_section]:!min-h-0"
                            style={{ background: themeBackground }}
                        >
                            <TemplateComponent project={project} onImageClick={noop} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
