import { PortfolioProject } from '@/shared/types';
import { Expand, ChevronDown } from 'lucide-react';
import ScrollReveal from '@/Components/ScrollReveal';

interface Props {
    project: PortfolioProject;
    onImageClick: (index: number) => void;
}

export default function VerticalStoryTemplate({ project, onImageClick }: Props) {
    const images = project.images ?? [];
    const accent = project.theme_accent || '#448694';
    const textColor = project.theme_text || '#ffffff';
    const bg = project.theme_background || '#1B1C1D';

    return (
        <div>
            {/* Immersive full-screen hero */}
            <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
                <img
                    src={project.cover_image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: `${project.cover_focal_x ?? 50}% ${project.cover_focal_y ?? 30}%` }}
                />
                <div className="absolute inset-0 bg-black/60" />

                {/* Decorative frame */}
                <div className="absolute inset-8 border border-white/[0.08] rounded-3xl pointer-events-none" />

                <div className="relative z-10 text-center px-8">
                    <div
                        className="mx-auto mb-8 flex items-center justify-center gap-4"
                    >
                        <div className="h-px w-16" style={{ background: accent }} />
                        <span
                            className="text-xs font-semibold uppercase tracking-[0.4em]"
                            style={{ color: accent }}
                        >
                            Визуальная история
                        </span>
                        <div className="h-px w-16" style={{ background: accent }} />
                    </div>

                    <h1
                        className="mx-auto max-w-4xl text-5xl font-light leading-[1.05] md:text-7xl lg:text-9xl"
                        style={{ color: textColor }}
                    >
                        {project.title}
                    </h1>

                    {project.subtitle && (
                        <p className="mx-auto mt-8 max-w-2xl text-xl font-light text-white/40 md:text-2xl">
                            {project.subtitle}
                        </p>
                    )}

                    {/* Scroll indicator */}
                    <div className="mt-16 animate-bounce">
                        <ChevronDown size={28} className="mx-auto text-white/30" />
                    </div>
                </div>
            </section>

            {/* Story description - centered cinematic */}
            <ScrollReveal animation="fade-up">
            <section
                className="relative overflow-hidden py-32"
                style={{ background: `linear-gradient(180deg, #000 0%, ${bg} 100%)` }}
            >
                <div className="mx-auto max-w-3xl px-8 text-center">
                    <p className="text-2xl font-light leading-[1.8] text-white/60 md:text-3xl">
                        {project.description}
                    </p>
                </div>

                {/* Decorative accent dots */}
                <div className="mt-16 flex items-center justify-center gap-2">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: i === 1 ? accent : `${accent}40` }}
                        />
                    ))}
                </div>
            </section>
            </ScrollReveal>

            {/* Vertical story — alternating full-width images */}
            <section className="space-y-0">
                {images.map((image, index) => {
                    const isEven = index % 2 === 0;

                    // Every 3rd image is full-width cinematic
                    if (index % 3 === 0) {
                        return (
                            <ScrollReveal key={image.id} animation="fade-up">
                            <div className="relative">
                                <button
                                    onClick={() => onImageClick(index)}
                                    className="group relative block w-full cursor-pointer overflow-hidden"
                                >
                                    <img
                                        src={image.path}
                                        alt={image.alt ?? project.title}
                                        className="h-[90vh] w-full object-cover transition duration-1000 group-hover:scale-[1.03]"
                                        style={{ objectPosition: `${image.focal_x ?? 50}% ${image.focal_y ?? 50}%` }}
                                    />
                                    <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                                    {/* Side number strip */}
                                    <div className="absolute bottom-0 left-0 top-0 flex w-16 flex-col items-center justify-end pb-8">
                                        <div
                                            className="h-24 w-px opacity-30"
                                            style={{ background: accent }}
                                        />
                                        <span
                                            className="mt-3 font-mono text-xs"
                                            style={{ color: accent }}
                                        >
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    {/* Expand on hover */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                                        <div
                                            className="flex h-16 w-16 items-center justify-center rounded-full backdrop-blur-md"
                                            style={{ background: `${accent}20`, border: `1px solid ${accent}40` }}
                                        >
                                            <Expand size={24} style={{ color: accent }} />
                                        </div>
                                    </div>
                                </button>
                            </div>
                            </ScrollReveal>
                        );
                    }

                    // Other images: side-by-side pair with offset
                    const next = images[index + 1];
                    if (index % 3 === 1) {
                        return (
                            <ScrollReveal key={image.id} animation="fade-up">
                            <div className="mx-auto max-w-[1400px] px-8 py-6 md:px-16">
                                <div className={`grid gap-6 md:grid-cols-12 ${isEven ? '' : 'direction-rtl'}`}>
                                    <div className={`${next ? 'md:col-span-7' : 'md:col-span-12'} ${isEven ? '' : 'md:col-start-1'}`}>
                                        <button
                                            onClick={() => onImageClick(index)}
                                            className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl"
                                        >
                                            <img
                                                src={image.path}
                                                alt={image.alt ?? project.title}
                                                className="h-[550px] w-full object-cover transition duration-700 group-hover:scale-105"
                                                style={{ objectPosition: `${image.focal_x ?? 50}% ${image.focal_y ?? 50}%` }}
                                            />
                                            <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                                            <div className="absolute bottom-5 left-5 font-mono text-xs text-white/40 opacity-0 transition group-hover:opacity-100">
                                                {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                                            </div>

                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                                                    <Expand size={18} className="text-white" />
                                                </div>
                                            </div>
                                        </button>
                                    </div>

                                    {next && (
                                        <div className="flex items-center md:col-span-5">
                                            <button
                                                onClick={() => onImageClick(index + 1)}
                                                className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl"
                                            >
                                                <img
                                                    src={next.path}
                                                    alt={next.alt ?? project.title}
                                                    className="h-[450px] w-full object-cover transition duration-700 group-hover:scale-105"
                                                    style={{ objectPosition: `${next.focal_x ?? 50}% ${next.focal_y ?? 50}%` }}
                                                />
                                                <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                                                <div className="absolute bottom-5 left-5 font-mono text-xs text-white/40 opacity-0 transition group-hover:opacity-100">
                                                    {String(index + 2).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                                                </div>

                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                                                        <Expand size={18} className="text-white" />
                                                    </div>
                                                </div>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                            </ScrollReveal>
                        );
                    }

                    // index % 3 === 2 — already rendered as part of pair above
                    return null;
                })}
            </section>

            {/* Cinematic ending */}
            <ScrollReveal animation="fade-in">
            <section className="relative flex h-[50vh] items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
                {images.length > 0 && (
                    <img
                        src={images[images.length - 1].path}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover opacity-20 blur-sm"
                    />
                )}
                <div className="relative z-10 text-center">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-20" style={{ background: `${accent}60` }} />
                        <span
                            className="font-mono text-sm uppercase tracking-[0.3em]"
                            style={{ color: accent }}
                        >
                            Конец истории
                        </span>
                        <div className="h-px w-20" style={{ background: `${accent}60` }} />
                    </div>
                    <p className="mt-4 text-3xl font-light text-white/30">{project.title}</p>
                </div>
            </section>
            </ScrollReveal>
        </div>
    );
}
