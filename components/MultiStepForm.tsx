"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChevronRight, ArrowLeft, Check, Loader2 } from "lucide-react";
import { clsx } from "clsx";

const STEPS = [
    { id: "service", title: "Wait, tell us what you need." },
    { id: "details", title: "Project details" },
    { id: "contact", title: "Your contact info" },
];

export default function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [formData, setFormData] = useState({
        service: "",
        zip: "",
        projectType: "Residential",
        timeline: "ASAP",
        name: "",
        phone: "",
        email: "",
        notes: ""
    });

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setCompleted(true);
            } else {
                console.error("Failed to submit lead");
                alert("Something went wrong. Please try calling us directly at (347) 372-7852");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Something went wrong. Please try calling us directly at (347) 372-7852");
        } finally {
            setLoading(false);
        }
    };

    if (completed) {
        return (
            <div className="bg-white rounded-2xl p-8 shadow-xl text-center flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
                    <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Estimate Requested!</h3>
                <p className="text-slate-600 mb-6">Thanks, {formData.name}. We've received your request and will contact you at {formData.phone} shortly.</p>
                <Button onClick={() => window.location.reload()} variant="outline">Start New Request</Button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col">
            {/* Progress Bar */}
            <div className="flex w-full h-1 bg-slate-100">
                <div className="bg-brand-blue h-full transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }}></div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 flex-1 flex flex-col">
                <div className="mb-8">
                    <span className="text-xs uppercase tracking-wider font-semibold text-brand-blue mb-2 block">
                        Step {step} of 3
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900">
                        {step === 1 && "What project can we help with?"}
                        {step === 2 && "Tell us a bit more."}
                        {step === 3 && "Where should we send the estimate?"}
                    </h3>
                </div>

                <div className="flex-1 space-y-6">
                    {step === 1 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Service Needed</label>
                                <select
                                    className="w-full h-12 rounded-lg border border-slate-300 px-4 focus:ring-2 focus:ring-brand-blue outline-none"
                                    value={formData.service}
                                    onChange={(e) => updateField("service", e.target.value)}
                                    required
                                >
                                    <option value="">Select a service...</option>
                                    <option value="Concrete">Concrete (Driveways/Patios)</option>
                                    <option value="Masonry">Masonry (Brick/Stone)</option>
                                    <option value="Sidewalk">DOT Sidewalk Violation</option>
                                    <option value="SiteWork">Excavation / Site Work</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Project Zip Code</label>
                                <input
                                    type="text"
                                    placeholder="e.g. 10314"
                                    className="w-full h-12 rounded-lg border border-slate-300 px-4 focus:ring-2 focus:ring-brand-blue outline-none"
                                    value={formData.zip}
                                    onChange={(e) => updateField("zip", e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Property Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {["Residential", "Commercial"].map(type => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => updateField("projectType", type)}
                                            className={clsx(
                                                "py-3 px-4 rounded-lg border text-sm font-medium transition-all",
                                                formData.projectType === type
                                                    ? "border-brand-blue bg-brand-blue/5 text-brand-blue ring-1 ring-brand-blue"
                                                    : "border-slate-200 hover:bg-slate-50 text-slate-600"
                                            )}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Timeline</label>
                                <select
                                    className="w-full h-12 rounded-lg border border-slate-300 px-4 focus:ring-2 focus:ring-brand-blue outline-none"
                                    value={formData.timeline}
                                    onChange={(e) => updateField("timeline", e.target.value)}
                                >
                                    <option value="ASAP">As soon as possible</option>
                                    <option value="This Month">This month</option>
                                    <option value="Flexible">I'm flexible</option>
                                    <option value="Budgeting">Just budgeting</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Project Description (Optional)</label>
                                <textarea
                                    className="w-full h-24 rounded-lg border border-slate-300 p-4 focus:ring-2 focus:ring-brand-blue outline-none resize-none"
                                    placeholder="Briefly describe what you need done..."
                                    value={formData.notes}
                                    onChange={(e) => updateField("notes", e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    autoComplete="name"
                                    required
                                    className="w-full h-12 rounded-lg border border-slate-300 px-4 focus:ring-2 focus:ring-brand-blue outline-none"
                                    value={formData.name}
                                    onChange={(e) => updateField("name", e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    autoComplete="tel"
                                    required
                                    className="w-full h-12 rounded-lg border border-slate-300 px-4 focus:ring-2 focus:ring-brand-blue outline-none"
                                    value={formData.phone}
                                    onChange={(e) => updateField("phone", e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="w-full h-12 rounded-lg border border-slate-300 px-4 focus:ring-2 focus:ring-brand-blue outline-none"
                                    value={formData.email}
                                    onChange={(e) => updateField("email", e.target.value)}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex gap-3">
                    {step > 1 && (
                        <Button type="button" variant="outline" onClick={handleBack} className="flex-1">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back
                        </Button>
                    )}

                    {step < 3 ? (
                        <Button
                            type="button"
                            onClick={handleNext}
                            className="flex-1"
                            disabled={step === 1 && (!formData.service || !formData.zip)}
                        >
                            Next Step <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                    ) : (
                        <Button type="submit" className="flex-[2] bg-brand-blue hover:bg-opacity-90">
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Request Free Estimate"}
                        </Button>
                    )}
                </div>
            </form>
        </div>
    );
}
