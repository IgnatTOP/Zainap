import { PortfolioProject } from '@/shared/types';
import { Expand, Heart } from 'lucide-react';
import ScrollReveal from '@/Components/ScrollReveal';

interface Props {
    project: PortfolioProject;
    onImageClick: (index: number) => void;
}

export default function MosaicGridTemplate({ project, onImageClick }: Props) {
    const images = project.images ?? [];
    const accent = project.theme_accent || '#448694';
    const textColor = project.theme_text || '#ffffff';
    const bg = project.theme_background || '#1B1C1D';

    return (
        <div>
            {/* Split hero: text left, cover right */}
            <section className="relative overflow-hidden">
                <div className="mx-auto grid min-h-[80vh] max-w-[1400px] lg:grid-cols-2">
                    {/* Left: text panel */}
                    <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:pr-12">
                        <div className="relative">
                            {/* Large decorative number */}
                            <span
                                className="absolute -left-4 -top-16 select-none font-mono text-[180px] font-black leading-none opacity-[0.04]"
                                style={{ color: accent }}
                            >
                                {String(images.length).padStart(2, '0')}
                            </span>

                            <div className="relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="h-px w-12" style={{ background: accent }} />
                                    <span
                                        className="text-xs font-semibold uppercase tracking-[0.3em]"
                                        style={{ color: accent }}
                                    >
                                        Мозаика
                                    </span>
                                </div>

                                <h1
                                    className="mt-8 text-5xl font-light leading-[1.1] md:text-6xl"
                                    style={{ color: textColor }}
                                >
                                    {project.title}
                                </h1>

                                {project.subtitle && (
                                    <p className="mt-6 text-xl text-white/40">{project.subtitle}</p>
                                )}

                                <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/60">
                                    {project.description}
                                </p>

                                {/* Stats bar */}
                                <div className="mt-12 flex gap-10">
                                    <div>
                                        <div
                                            className="font-mono text-3xl font-light"
                                            style={{ color: accent }}
                                        >
                                            {images.length}
                                        </div>
                                        <div className="mt-1 text-xs uppercase tracking-widest text-white/30">
                                            фото
                                        </div>
                                    </div>
                                    <div className="h-12 w-px bg-white/10" />
                                    <div>
                                        <div
                                            className="font-mono text-3xl font-light"
                                            style={{ color: accent }}
                                        >
                                            3x3
                                        </div>
                                        <div className="mt-1 text-xs uppercase tracking-widest text-white/30">
                                            формат
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: cover image with overlay mosaic preview */}
                    <div className="relative overflow-hidden lg:min-h-[80vh]">
                        <img
                            src={project.cover_image}
                            alt={project.title}
                            className="h-full w-full object-cover"
                            style={{ objectPosition: `${project.cover_focal_x ?? 50}% ${project.cover_focal_y ?? 30}%` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/80 lg:to-black" />

                        {/* Floating mini-previews on top of cover */}
                        <div className="absolute bottom-8 right-8 hidden gap-2 lg:flex">
                            {images.slice(0, 4).map((img, i) => (
                                <button
                                    key={img.id}
                                    onClick={() => onImageClick(i)}
                                    className="group h-16 w-16 overflow-hidden rounded-lg border border-white/10 transition hover:border-white/30"
                                >
                                    <img
                                        src={img.path}
                                        alt=""
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                                    />
                                </button>
                            ))}
                            {images.length > 4 && (
                                <div
                                    className="flex h-16 w-16 items-center justify-center rounded-lg border border-white/10 font-mono text-xs"
                                    style={{ color: accent }}
                                >
                                    +{images.length - 4}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Masonry mosaic gallery */}
            <section className="mx-auto max-w-[1400px] px-8 py-20 md:px-16">
                <ScrollReveal animation="fade-up">
                <div className="mb-12 flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/[0.06]" />
                    <span className="text-xs uppercase tracking-[0.3em] text-white/20">Галерея</span>
                    <div className="h-px flex-1 bg-white/[0.06]" />
                </div>
                </ScrollReveal>

                {/* Mosaic: varying heights using pattern */}
                <ScrollReveal animation="fade-up">
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                    {images.map((image, index) => {
                        // Alternate between different aspect ratios for visual variety
                        const heights = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[2/3]', 'aspect-square'];
                        const aspectClass = heights[index % heights.length];

                        return (
                            <button
                                key={image.id}
                                onClick={() => onImageClick(index)}
                                className="group relative mb-4 block w-full cursor-pointer overflow-hidden rounded-xl break-inside-avoid"
                            >
                                <div className={`relative ${aspectClass} overflow-hidden`}>
                                    <img
                                        src={image.path}
                                        alt={image.alt ?? project.title}
                                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                        style={{ objectPosition: `${image.focal_x ?? 50}% ${image.focal_y ?? 50}%` }}
                                    />

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                                    {/* Hover content at bottom */}
                                    <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                                        <span className="font-mono text-xs text-white/70">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                                            <Expand size={16} className="text-white" />
                                        </div>
                                    </div>

                                    {/* Top accent line on hover */}
                                    <div
                                        className="absolute left-0 top-0 h-[3px] w-0 transition-all duration-700 group-hover:w-full"
                                        style={{ background: accent }}
                                    />
                                </div>
                            </button>
                        );
                    })}
                </div>
                </ScrollReveal>
            </section>
        </div>
    );
}
