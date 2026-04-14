import SiteLayout from '@/Layouts/SiteLayout';
import { date, portfolioLayoutLabel } from '@/shared/lib';
import { PortfolioProject } from '@/shared/types';
import { Head, Link } from '@inertiajs/react';
import { SectionLabel } from '@/Components/ui/section-label';
import ScrollReveal from '@/Components/ScrollReveal';
import StaggerGroup from '@/Components/StaggerGroup';

export default function PortfolioIndex({ projects }: { projects: PortfolioProject[] }) {
    return (
        <SiteLayout>
            <Head title="Портфолио" />
            <div className="mx-auto max-w-[1400px] space-y-12 px-8 pb-16 pt-4 md:px-16">
                <ScrollReveal animation="fade-up">
                <div className="max-w-3xl">
                    <SectionLabel number={1} label="портфолио" />
                    <h1 className="mt-6 text-display">
                        Съёмки, оформленные как самостоятельные визуальные истории.
                    </h1>
                </div>
                </ScrollReveal>

                <StaggerGroup className="grid gap-6 lg:grid-cols-2">
                    {projects.map((project) => (
                        <Link
                            key={project.id}
                            href={route('portfolio.show', project.slug)}
                            className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-raised transition-all duration-300 hover:border-white/15"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={project.cover_image}
                                    alt={project.title}
                                    className="h-[440px] w-full object-cover transition duration-700 group-hover:scale-105"
                                    style={{ objectPosition: `${project.cover_focal_x ?? 50}% ${project.cover_focal_y ?? 30}%` }}
                                />
                            </div>
                            <div className="space-y-3 p-6">
                                <div className="flex items-center justify-between">
                                    <span className="mono-label-brand">{portfolioLayoutLabel(project.layout_template)}</span>
                                    <span className="mono-label">{date(project.sort_date)}</span>
                                </div>
                                <h2 className="text-3xl">{project.title}</h2>
                                <p className="text-white/50">{project.excerpt}</p>
                            </div>
                        </Link>
                    ))}
                </StaggerGroup>
            </div>
        </SiteLayout>
    );
}
