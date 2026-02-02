import Hero from "@/components/Hero";
import ServiceCards from "@/components/ServiceCards";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import MultiStepForm from "@/components/MultiStepForm";
import SEOJsonLd from "@/components/SEOJsonLd";
import { Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <>
      <SEOJsonLd />
      <Hero />

      {/* Services Preview */}
      <ServiceCards />

      {/* Before/After Showcase */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">See the Difference</h2>
              <p className="text-slate-600 text-lg">Real results from projects across Staten Island and Brooklyn.</p>
            </div>
            <Link href="/projects" className="text-brand-blue font-semibold hover:underline">
              View Full Gallery
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Broken Driveway to Smooth Finish</h3>
              <BeforeAfterSlider
                beforeImage="/images/driveway-before.png"
                afterImage="/images/driveway-after.png"
              />
            </div>
            <div className="space-y-4 hidden lg:block">
              <h3 className="text-xl font-bold text-slate-900">Curb Appeal Transformation</h3>
              <BeforeAfterSlider
                beforeImage="/images/curb-before.png"
                afterImage="/images/curb-after.png"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DOT Sidewalk Callout */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue/10"></div>
        {/* Decorative abstract concrete texture overlay could go here */}

        <div className="container-wide relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-red-500/20 text-red-200 text-sm font-bold border border-red-500/30">
              NYC DOT VIOLATIONS
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-sans">Received a Sidewalk Violation?</h2>
            <p className="text-xl text-slate-300">
              Don't let the city handle the repairs—it will cost you more. We specialize in DOT-compliant sidewalk repair and removal of violations.
              {/* TODO: Verify 75-day window policy details before claiming specifics */}
            </p>
            <div className="pt-4">
              <Link href="/dot-sidewalk-repair">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">Fix My Sidewalk Violation</Button>
              </Link>
            </div>
          </div>
          {/* DOT Violation Visual */}
          <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700 relative">
            <img
              src="/images/dot-violation.png"
              alt="NYC DOT Sidewalk Violation Example"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              Real Violation
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-slate-50">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Neighbors</h2>
            <p className="text-slate-600 text-lg">We build relationships as strong as our foundations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 mb-6 italic">
                  "TODO: Replace with real client quotes. Ideally from Google Reviews. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                </p>
                <div className="font-bold text-slate-900">
                  Client Name (Initials) <span className="font-normal text-slate-500">— Staten Island</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimate Form Section */}
      <section className="section-padding bg-slate-900 relative" id="estimate">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 skew-x-12 transform origin-top-right hidden lg:block"></div>

        <div className="container-wide relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 text-white space-y-6 lg:pt-12">
              <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Project?</h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                Get a detailed, no-obligation estimate for your next concrete, masonry, or site work project.
              </p>
              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold">1</div>
                  <span className="text-slate-200">Fill out the simple form</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold">2</div>
                  <span className="text-slate-200">We'll review your project details</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold">3</div>
                  <span className="text-slate-200">Receive your custom estimate</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
