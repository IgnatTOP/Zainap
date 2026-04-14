import SiteLayout from '@/Layouts/SiteLayout';
import { PortfolioProject } from '@/shared/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Lightbox } from '@/Components/ui/lightbox';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import EditorialGridTemplate from '@/Components/portfolio/EditorialGridTemplate';
import MosaicGridTemplate from '@/Components/portfolio/MosaicGridTemplate';
import VerticalStoryTemplate from '@/Components/portfolio/VerticalStoryTemplate';

export default function PortfolioShow({ project, related }: { project: PortfolioProject; related: PortfolioProject[] }) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const galleryImages = (project.images ?? []).map((img) => ({
        src: img.path,
        alt: img.alt ?? project.title,
    }));

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    const renderTemplate = () => {
        switch (project.layout_template) {
            case 'editorial-grid':
                return <EditorialGridTemplate project={project} onImageClick={openLightbox} />;
            case 'three-by-three':
                return <MosaicGridTemplate project={project} onImageClick={openLightbox} />;
            case 'vertical-story':
                return <VerticalStoryTemplate project={project} onImageClick={openLightbox} />;
            default:
                return <EditorialGridTemplate project={project} onImageClick={openLightbox} />;
        }
    };

    return (
        <SiteLayout>
            <Head title={project.title} />

            {renderTemplate()}

            {/* Related projects — shared across all templates */}
            <section className="mx-auto max-w-[1400px] px-8 pb-16 pt-8 md:px-16">
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-2xl">Похожие проекты</h2>
                    <Link href={route('portfolio.index')}>
                        <Button variant="ghost" size="sm">
                            <ArrowLeft size={14} className="mr-2" /> Назад в портфолио
                        </Button>
                    </Link>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {related.map((item) => (
                        <Link
                            key={item.id}
                            href={route('portfolio.show', item.slug)}
                            className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-raised transition hover:border-white/15"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={item.cover_image}
                                    alt={item.title}
                                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                                    style={{ objectPosition: 'center top' }}
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl">{item.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Fullscreen Lightbox */}
            <Lightbox
                images={galleryImages}
                initialIndex={lightboxIndex}
                open={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
            />
        </SiteLayout>
    );
}
