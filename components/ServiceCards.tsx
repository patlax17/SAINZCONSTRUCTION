import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function ServiceCards() {
    return (
        <section className="section-padding bg-slate-50">
            <div className="container-wide">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core Services</h2>
                        <p className="text-slate-600 text-lg">Specialized concrete, masonry, and site development for residential and commercial properties.</p>
                    </div>
                    <Link href="/services" className="text-brand-blue font-semibold flex items-center gap-2 hover:translate-x-1 transition-transform">
                        View All Services <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {siteConfig.services.map((service) => (
                        <Link
                            key={service.id}
                            href={service.href}
                            className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100"
                        >
                            <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors text-slate-700">
                                {/* Icons based on service type? using generic block for now */}
                                <div className="w-6 h-6 border-2 border-current rounded-sm"></div>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                            <p className="text-slate-500 mb-6 leading-relaxed">{service.shortDescription}</p>
                            <span className="text-brand-blue font-medium text-sm flex items-center gap-2 group-hover:underline">
                                Learn More <ArrowRight className="w-3 h-3" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
