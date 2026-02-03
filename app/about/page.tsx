import { siteConfig } from "@/lib/siteConfig";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="pt-24 pb-20">
            <div className="container-wide">
                <div className="max-w-4xl mx-auto">
                    <h1 className="heading-xl mb-8">Built on Trust, Delivered with Precision.</h1>

                    <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden mb-12 relative shadow-lg">
                        <Image
                            src="/images/about-team.png"
                            alt="Sainz Construction team - Professional construction experts in NYC"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 896px"
                            priority
                        />
                    </div>

                    <div className="prose prose-lg prose-slate max-w-none">
                        <p className="lead text-xl text-slate-700 font-medium">
                            {siteConfig.businessName}, led by {siteConfig.owner}, is a premier contractor serving Staten Island, Brooklyn, and the greater NYC area handling concrete, masonry, and site development.
                        </p>

                        <h2>Our Story</h2>
                        <p>
                            Starting with a focus on quality craftsmanship and reliable scheduling, we have grown into a trusted partner for both residential homeowners and commercial developers. In an industry where timelines often slip, we pride ourselves on communication and execution.
                        </p>

                        <h2>Why Work With Us?</h2>
                        <ul>
                            <li><strong>Local Expertise:</strong> We know NYC building codes, DOT regulations, and the unique challenges of local terrain.</li>
                            <li><strong>Owner-Operated:</strong> {siteConfig.owner} is personally involved in ensuring every project meets our high standards.</li>
                            <li><strong>Full Service:</strong> From initial excavation to the final decorative finish, we handle the entire scope.</li>
                        </ul>

                        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 not-prose mt-8">
                            <h3 className="font-bold text-lg mb-2 text-slate-900">Credentials</h3>
                            <ul className="space-y-2 text-slate-700">
                                <li>✓ {siteConfig.license.text}</li>
                                <li>✓ OSHA Certified Safety Compliance (Placeholder)</li>
                                <li>✓ Specializing in DOT Sidewalk Violations</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
