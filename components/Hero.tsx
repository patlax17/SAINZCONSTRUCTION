import Link from "next/link";
import { Button } from "@/components/ui/Button"; // Check path
import { siteConfig } from "@/lib/siteConfig";
import { ShieldCheck, HardHat, MapPin } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-900">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0 bg-slate-900">
                {/* High-fidelity hero construction image */}
                <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-construction.png')" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/85 to-slate-900/50" />
            </div>

            <div className="container-wide relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 animate-fade-in-up">
                    {/* Mobile centered logo if desired, but sticking to Requirements text */}

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-blue-200 text-sm font-medium mb-2">
                        <span className="w-2 h-2 rounded-full bg-brand-blue"></span>
                        Serving Staten Island & NYC
                    </div>

                    <h1 className="heading-xl text-white leading-[1.1]">
                        Concrete, Masonry & <br className="hidden md:block" />Site Work Built to Last.
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed">
                        {siteConfig.businessName} delivers clean finishes, reliable scheduling, and jobsite professionalism across {siteConfig.location}.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full sm:w-auto font-bold shadow-xl shadow-brand-blue/20">Get a Free Estimate</Button>
                        </Link>
                        <Link href={`tel:${siteConfig.phone}`} className="w-full sm:w-auto">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-slate-600 hover:bg-white/5 hover:text-white">
                                Call Now
                            </Button>
                        </Link>
                    </div>

                    {/* Trust Badges */}
                    <div className="pt-8 flex flex-wrap gap-4 text-sm font-medium text-slate-400 border-t border-slate-800/50 mt-8">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-brand-blue" />
                            <span>Fully Insured</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <HardHat className="w-5 h-5 text-brand-blue" />
                            <span>Licensed (NYC HIC)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-brand-blue" />
                            <span>Local & Reliable</span>
                        </div>
                    </div>
                </div>

                {/* Hero Visual Element (Right side) - Project Highlight */}
                <div className="hidden lg:block relative">
                    {/* Geometric accent with actual project image */}
                    <div className="aspect-square rounded-3xl bg-slate-800/50 border border-slate-700/50 p-6 backdrop-blur-sm overflow-hidden">
                        <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="/images/hero-construction.png"
                                alt="Professional concrete construction work in NYC"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
