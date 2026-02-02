import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AlertCircle, Clock, CheckCircle, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function SidewalkRepairPage() {
    return (
        <div className="pt-24 pb-20">
            <div className="container-wide">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-bold border border-red-100">
                            <AlertCircle className="w-4 h-4" />
                            NYC DOT Violation Specialists
                        </div>
                        <h1 className="heading-xl">Clear Your DOT Sidewalk Violation</h1>
                        <p className="text-xl text-slate-600 leading-relaxed">
                            Received a Notice of Violation? Don't panic, but don't wait. We handle the entire process—from pulling permits to the final concrete pour and inspection dismissal.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <Link href="/contact">
                                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white border-none shadow-lg shadow-red-200">
                                    Remove My Violation
                                </Button>
                            </Link>
                            <Link href={`tel:${siteConfig.phone}`}>
                                <Button variant="outline" size="lg">Call for Advice</Button>
                            </Link>
                        </div>
                    </div>
                    <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative">
                        <img
                            src="/images/dot-violation.png"
                            alt="NYC DOT Sidewalk Violation - Cracked concrete with red spray-painted violation marking"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                            Actual DOT Violation
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <Clock className="w-10 h-10 text-brand-blue mb-4" />
                        <h3 className="text-xl font-bold mb-3">75-Day Grace Period</h3>
                        <p className="text-slate-600">
                            The city typically gives you 75 days to hire a private contractor like {siteConfig.businessName}. If you miss this window, the city may perform the work and bill you significantly more.
                            {/* TODO: Verify 75-day policy accuracy */}
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <CheckCircle className="w-10 h-10 text-brand-blue mb-4" />
                        <h3 className="text-xl font-bold mb-3">We Handle Permits</h3>
                        <p className="text-slate-600">
                            Sidewalk work in NYC requires specific DOT permits. We manage all paperwork and ensure the work meets strict city codes.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <MapPin className="w-10 h-10 text-brand-blue mb-4" />
                        <h3 className="text-xl font-bold mb-3">Violation Removal</h3>
                        <p className="text-slate-600">
                            Once the work is done, we help facilitate the dismissal inspection to clear the violation from your property record.
                        </p>
                    </div>
                </div>

                <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-16 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Don't Let the City Overcharge You</h2>
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
                        City-contracted repairs can be expensive and put a lien on your property. Take control of the quality and cost by hiring a local licensed contractor.
                    </p>
                    <Link href="/contact">
                        <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold">
                            Get a Free Evaluation
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
