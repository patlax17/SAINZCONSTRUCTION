import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-brand-charcoal text-white pt-16 pb-8 border-t border-slate-800">
            <div className="container-wide grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                {/* Brand */}
                <div>
                    <Link href="/" className="inline-block mb-6">
                        <span className="text-2xl font-bold tracking-tighter text-white">
                            Sainz<span className="font-light text-slate-400">Construction</span>
                        </span>
                    </Link>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Premier contractor serving Staten Island and NYC with quality concrete, masonry, and site work services.
                    </p>
                    <div className="flex flex-col gap-2 text-sm text-slate-300">
                        <p>{siteConfig.license.text}</p>
                        <p>{siteConfig.location}</p>
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">Services</h3>
                    <ul className="space-y-3 text-slate-400 text-sm">
                        {siteConfig.services.map((service) => (
                            <li key={service.id}>
                                <Link href={service.href} className="hover:text-white transition-colors">
                                    {service.title}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link href="/dot-sidewalk-repair" className="hover:text-white transition-colors">DOT Sidewalk Repair</Link>
                        </li>
                    </ul>
                </div>

                {/* Areas */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">Service Areas</h3>
                    <ul className="space-y-3 text-slate-400 text-sm">
                        {siteConfig.serviceAreas.map((area) => (
                            <li key={area}>{area}</li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">Contact</h3>
                    <div className="space-y-4 text-slate-400 text-sm">
                        <p>
                            <span className="block text-slate-500 text-xs uppercase tracking-wider mb-1">Phone</span>
                            <a href={`tel:${siteConfig.phone}`} className="hover:text-white transition-colors text-base font-medium">{siteConfig.phone}</a>
                        </p>
                        <p>
                            <span className="block text-slate-500 text-xs uppercase tracking-wider mb-1">Email</span>
                            <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">{siteConfig.email}</a>
                        </p>
                        <div className="pt-4">
                            <Link href="/contact" className="inline-block bg-brand-blue hover:bg-opacity-90 text-white font-medium px-6 py-2 rounded-lg transition-colors">
                                Get a Free Estimate
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-wide pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
                <p>&copy; {currentYear} {siteConfig.businessName}. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <span className="cursor-not-allowed">Privacy Policy</span>
                    <span className="cursor-not-allowed">Terms of Service</span>
                </div>
            </div>
        </footer>
    );
}
