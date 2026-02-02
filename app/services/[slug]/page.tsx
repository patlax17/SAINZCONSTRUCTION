import { siteConfig } from "@/lib/siteConfig";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Image from "next/image";

export function generateStaticParams() {
    return siteConfig.services.map((service) => ({
        slug: service.id,
    }));
}

export default async function ServicePage({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params;
    const service = siteConfig.services.find((s) => s.id === slug);

    if (!service) {
        notFound();
    }

    return (
        <div className="pt-24 pb-20">
            <div className="container-wide">
                <div className="mb-8">
                    <Link href="/services" className="text-slate-500 hover:text-brand-blue flex items-center gap-2 text-sm font-medium transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Services
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        <h1 className="heading-xl">{service.title}</h1>
                        <p className="text-xl text-slate-600 leading-relaxed">
                            {service.description}
                        </p>

                        <div className="aspect-video bg-slate-100 rounded-3xl overflow-hidden relative shadow-sm">
                            <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-slate-200">
                                Main Service Image Placeholder
                            </div>
                        </div>

                        <div className="prose prose-slate max-w-none">
                            <h3>Why Choose {siteConfig.businessName}?</h3>
                            <p>
                                We bring years of experience to every {service.title.toLowerCase()} project.
                                From planning to execution, we ensure compliance with local codes and durability for the NY climate.
                            </p>
                            <ul>
                                <li>High-strength materials suitable for local weather cycles.</li>
                                <li>Proper site preparation and drainage integration.</li>
                                <li>Clean job sites and professional crew.</li>
                            </ul>
                            <h3>Our Process</h3>
                            <p>
                                Every project starts with a detailed assessment. We identify the specific needs of your property
                                and provide a transparent estimate.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6">
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <h3 className="font-bold text-lg mb-4">Included in Service</h3>
                                <ul className="space-y-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                                            <CheckCircle className="w-5 h-5 text-brand-blue shrink-0" />
                                            <span>Placeholder Feature {i} for {service.title}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-brand-charcoal text-white p-8 rounded-2xl shadow-xl text-center">
                                <h3 className="text-2xl font-bold mb-4">Get a Quote</h3>
                                <p className="text-slate-300 mb-6">
                                    Ready to start your {service.title.toLowerCase()} project? Contact us for a free estimate.
                                </p>
                                <Link href="/contact">
                                    <Button className="w-full bg-brand-blue hover:bg-blue-600 border-none">Request Estimate</Button>
                                </Link>
                                <div className="mt-4 text-sm text-slate-400">
                                    Or call <a href={`tel:${siteConfig.phone}`} className="text-white hover:underline">{siteConfig.phone}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
