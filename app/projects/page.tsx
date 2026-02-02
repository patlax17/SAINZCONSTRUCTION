import ProjectGallery from "@/components/ProjectGallery";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ProjectsPage() {
    return (
        <div className="pt-24 pb-20">
            <div className="container-wide">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="heading-xl mb-6">Our Projects</h1>
                    <p className="text-xl text-slate-600">
                        Browse our recent work in concrete, masonry, and site development across Staten Island and NYC.
                    </p>
                </div>

                <ProjectGallery />

                <div className="mt-20 text-center bg-slate-50 rounded-3xl p-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Like what you see?</h2>
                    <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                        Let's bring the same quality to your property. Start with a free consultation and estimate.
                    </p>
                    <Link href="/contact">
                        <Button size="lg">Get a Free Estimate</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
