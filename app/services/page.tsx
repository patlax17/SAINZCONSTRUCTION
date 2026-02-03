import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

// Map service IDs to their corresponding images
const serviceImages: Record<string, string> = {
    "concrete": "/images/service-concrete.png",
    "masonry": "/images/service-masonry.png",
    "site-work": "/images/service-sitework.png",
    "hardscaping": "/images/service-hardscaping.png",
};

export default function ServicesPage() {
    return (
        <div className="pt-24 pb-16">
            <div className="container-wide">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h1 className="heading-xl mb-6">Our Services</h1>
                    <p className="text-xl text-slate-600">
                        Comprehensive construction solutions for homeowners and businesses in Staten Island and throughout NYC.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12">
                    {siteConfig.services.map((service, index) => (
                        <div key={service.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center`}>
                            <div className="flex-1 w-full aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden relative shadow-md">
                                <Image
                                    src={serviceImages[service.id]}
                                    alt={`${service.title} - Professional construction work in NYC`}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                            <div className="flex-1 space-y-6">
                                <h2 className="text-3xl font-bold text-slate-900">{service.title}</h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    {service.description}
                                    {/* Add more detailed placeholder copy */}
                                    <br /><br />
                                    We use high-quality materials and proven techniques to ensure longevity. Whether it's a new installation or repair, we stand by our work.
                                </p>
                                <ul className="space-y-2">
                                    {/* Placeholder features */}
                                    <li className="flex items-center gap-2 text-slate-700">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span> Expert Craftsmanship
                                    </li>
                                    <li className="flex items-center gap-2 text-slate-700">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span> Fully Licensed & Insured
                                    </li>
                                </ul>
                                <div className="pt-2">
                                    <Link href={`/services/${service.id}`}>
                                        <Button variant="outline">Learn More</Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
