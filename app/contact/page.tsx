import { siteConfig } from "@/lib/siteConfig";
import MultiStepForm from "@/components/MultiStepForm";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pt-24 pb-20">
            <div className="container-wide">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h1 className="heading-xl mb-6">Get in Touch</h1>
                        <p className="text-xl text-slate-600 mb-12">
                            Have a project in mind? We'd love to hear about it. Fill out the form or give us a call to schedule your free estimate.
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 mb-1">Phone</h3>
                                    <a href={`tel:${siteConfig.phone}`} className="text-lg text-slate-600 hover:text-brand-blue transition-colors">
                                        {siteConfig.phone}
                                    </a>
                                    <p className="text-sm text-slate-400 mt-1">Mon-Fri, 8am - 6pm</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                                    <a href={`mailto:${siteConfig.email}`} className="text-lg text-slate-600 hover:text-brand-blue transition-colors">
                                        {siteConfig.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-brand-blue shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 mb-1">Service Area</h3>
                                    <p className="text-lg text-slate-600">
                                        {siteConfig.serviceAreas.join(", ")}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200">
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-200 text-slate-500">
                                Google Maps Placeholder (API Key Required)
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="bg-white rounded-3xl shadow-xl p-1 border border-slate-100">
                            <div className="bg-slate-50 rounded-[22px] p-6 mb-2">
                                <h2 className="text-2xl font-bold text-slate-900">Request an Estimate</h2>
                                <p className="text-slate-500">Tell us about your project</p>
                            </div>
                            <MultiStepForm />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
