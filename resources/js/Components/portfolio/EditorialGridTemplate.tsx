import { PortfolioProject } from '@/shared/types';
import { Expand } from 'lucide-react';
import ScrollReveal from '@/Components/ScrollReveal';

interface Props {
    project: PortfolioProject;
    onImageClick: (index: number) => void;
}

export default function EditorialGridTemplate({ project, onImageClick }: Props) {
    const images = project.images ?? [];
    const accent = project.theme_accent || '#448694';
    const textColor = project.theme_text || '#ffffff';
    const bg = project.theme_background || '#1B1C1D';

    return (
        <div>
            {/* Cinematic Hero — full bleed with cover image */}
            <section className="relative min-h-[85vh] overflow-hidden">
                <img
                    src={project.cover_image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: `${project.cover_focal_x ?? 50}% ${project.cover_focal_y ?? 30}%` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="relative z-10 flex min-h-[85vh] items-end">
                    <div className="mx-auto w-full max-w-[1400px] px-8 pb-16 md:px-16">
                        <div className="max-w-3xl">
                            <div
                                className="mb-6 inline-block border-l-2 pl-4 text-xs font-semibold uppercase tracking-[0.3em]"
                                style={{ borderColor: accent, color: accent }}
                            >
                                Редакционная съёмка
                            </div>
                            <h1
                                className="text-5xl font-light leading-[1.1] md:text-7xl lg:text-8xl"
                                style={{ color: textColor }}
                            >
                                {project.title}
                            </h1>
                            {project.subtitle && (
                                <p className="mt-6 text-xl font-light text-white/50 md:text-2xl">
                                    {project.subtitle}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Editorial intro text */}
            <ScrollReveal animation="fade-up">
            <section className="mx-auto max-w-[1400px] px-8 py-20 md:px-16">
                <div className="grid gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <div
                            className="text-xs font-semibold uppercase tracking-[0.3em]"
                            style={{ color: accent }}
                        >
                            О проекте
                        </div>
                        <div className="mt-4 h-px w-16" style={{ background: accent }} />
                    </div>
                    <div className="lg:col-span-8">
                        <p className="text-2xl font-light leading-relaxed text-white/70 md:text-3xl">
                            {project.description}
                        </p>
                    </div>
                </div>
            </section>
            </ScrollReveal>

            {/* Asymmetric editorial grid */}
            <section className="mx-auto max-w-[1400px] px-8 pb-20 md:px-16">
                <div className="space-y-4">
                    {/* Pattern repeats every 6 images */}
                    {images.map((image, index) => {
                        const patternIndex = index % 6;

                        // Row 1: One big left + one tall right
                        if (patternIndex === 0) {
                            const next = images[index + 1];
                            return (
                                <ScrollReveal key={image.id} animation="fade-up">
                                <div className="grid gap-4 md:grid-cols-12">
                                    <div className="md:col-span-8">
                                        <EditorialImage
                                            src={image.path}
                                            alt={image.alt ?? project.title}
                                            height="h-[600px]"
                                            index={index}
                                            total={images.length}
                                            accent={accent}
                                            focalX={image.focal_x}
                                            focalY={image.focal_y}
                                            onClick={() => onImageClick(index)}
                                        />
                                    </div>
                                    {next && (
                                        <div className="md:col-span-4">
                                            <EditorialImage
                                                src={next.path}
                                                alt={next.alt ?? project.title}
                                                height="h-[600px]"
                                                index={index + 1}
                                                total={images.length}
                                                accent={accent}
                                                focalX={next.focal_x}
                                                focalY={next.focal_y}
                                                onClick={() => onImageClick(index + 1)}
                                            />
                                        </div>
                                    )}
                                </div>
                                </ScrollReveal>
                            );
                        }

                        // Row 2: Three equal columns
                        if (patternIndex === 2) {
                            const next1 = images[index + 1];
                            const next2 = images[index + 2];
                            return (
                                <ScrollReveal key={image.id} animation="fade-up">
                                <div className="grid gap-4 md:grid-cols-3">
                                    <EditorialImage
                                        src={image.path}
                                        alt={image.alt ?? project.title}
                                        height="h-[450px]"
                                        index={index}
                                        total={images.length}
                                        accent={accent}
                                        focalX={image.focal_x}
                                        focalY={image.focal_y}
                                        onClick={() => onImageClick(index)}
                                    />
                                    {next1 && (
                                        <EditorialImage
                                            src={next1.path}
                                            alt={next1.alt ?? project.title}
                                            height="h-[450px]"
                                            index={index + 1}
                                            total={images.length}
                                            accent={accent}
                                            focalX={next1.focal_x}
                                            focalY={next1.focal_y}
                                            onClick={() => onImageClick(index + 1)}
                                        />
                                    )}
                                    {next2 && (
                                        <EditorialImage
                                            src={next2.path}
                                            alt={next2.alt ?? project.title}
                                            height="h-[450px]"
                                            index={index + 2}
                                            total={images.length}
                                            accent={accent}
                                            focalX={next2.focal_x}
                                            focalY={next2.focal_y}
                                            onClick={() => onImageClick(index + 2)}
                                        />
                                    )}
                                </div>
                                </ScrollReveal>
                            );
                        }

                        // Row 3: Full width cinematic
                        if (patternIndex === 5) {
                            return (
                                <ScrollReveal key={image.id} animation="fade-up">
                                <div>
                                    <EditorialImage
                                        src={image.path}
                                        alt={image.alt ?? project.title}
                                        height="h-[700px]"
                                        index={index}
                                        total={images.length}
                                        accent={accent}
                                        focalX={image.focal_x}
                                        focalY={image.focal_y}
                                        onClick={() => onImageClick(index)}
                                    />
                                </div>
                                </ScrollReveal>
                            );
                        }

                        // Skip images already rendered in groups
                        return null;
                    })}
                </div>
            </section>
        </div>
    );
}

function EditorialImage({
    src,
    alt,
    height,
    index,
    total,
    accent,
    focalX = 50,
    focalY = 50,
    onClick,
}: {
    src: string;
    alt: string;
    height: string;
    index: number;
    total: number;
    accent: string;
    focalX?: number;
    focalY?: number;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className="group relative w-full cursor-pointer overflow-hidden rounded-lg"
        >
            <img
                src={src}
                alt={alt}
                className={`${height} w-full object-cover transition duration-700 group-hover:scale-105`}
                style={{ objectPosition: `${focalX}% ${focalY}%` }}
            />
            <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

            {/* Corner number */}
            <div
                className="absolute bottom-4 right-4 flex h-8 items-center rounded-full px-3 text-xs font-mono opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100"
                style={{ background: `${accent}30`, color: accent }}
            >
                {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
            </div>

            {/* Expand icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                    <Expand size={22} className="text-white" />
                </div>
            </div>
        </button>
    );
}
