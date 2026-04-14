import SiteLayout from '@/Layouts/SiteLayout';
import { money } from '@/shared/lib';
import { Service } from '@/shared/types';
import { Head, Link } from '@inertiajs/react';
import { SectionLabel } from '@/Components/ui/section-label';
import { Button } from '@/Components/ui/button';
import { Card, CardContent } from '@/Components/ui/card';
import { Clock, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/Components/ScrollReveal';
import StaggerGroup from '@/Components/StaggerGroup';

export default function ServicesIndex({ services }: { services: Service[] }) {
    return (
        <SiteLayout>
            <Head title="Услуги" />
            <div className="mx-auto max-w-[1400px] space-y-12 px-8 pb-16 pt-4 md:px-16">
                <ScrollReveal animation="fade-up">
                <div className="max-w-3xl">
                    <SectionLabel number={1} label="услуги" />
                    <h1 className="mt-6 text-display">
                        Тарифы, собранные под продакшн, личный бренд и fashion-коммуникацию.
                    </h1>
                </div>
                </ScrollReveal>

                <StaggerGroup className="grid gap-6 lg:grid-cols-3">
                    {services.map((service) => (
                        <Card key={service.id} className="group flex flex-col justify-between hover:border-brand/30">
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Clock size={16} className="text-brand" />
                                    <span className="mono-label-brand">
                                        {Math.floor(service.duration_minutes / 60)} ч
                                    </span>
                                </div>
                                <h2 className="text-2xl">{service.title}</h2>
                                <p className="text-white/50">{service.description}</p>
                                {service.includes && (
                                    <div className="space-y-1.5 text-sm text-white/45">
                                        {service.includes.map((item) => (
                                            <p key={item} className="flex items-start gap-2">
                                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                                                {item}
                                            </p>
                                        ))}
                                    </div>
                                )}
                                <p className="text-3xl text-brand">{money(service.price)}</p>
                            </CardContent>
                            <div className="p-6 pt-0">
                                <Link href={route('booking.create')}>
                                    <Button variant="secondary" size="sm" className="w-full group-hover:border-brand/40 group-hover:text-brand">
                                        Забронировать <ArrowRight size={14} className="ml-2" />
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    ))}
                </StaggerGroup>
            </div>
        </SiteLayout>
    );
}
