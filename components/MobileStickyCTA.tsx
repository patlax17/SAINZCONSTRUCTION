"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function MobileStickyCTA() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past hero ~500px
            setShow(window.scrollY > 400);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!show) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden h-16 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <Link href={`tel:${siteConfig.phone}`} className="flex-1 flex flex-col items-center justify-center text-slate-700 bg-slate-50 active:bg-slate-100 border-r border-slate-200">
                <Phone className="w-5 h-5 mb-1 text-slate-600" />
                <span className="text-xs font-bold uppercase tracking-wide">Call Now</span>
            </Link>
            <Link href="/contact" className="flex-1 flex flex-col items-center justify-center text-white bg-brand-blue active:bg-blue-800">
                <FileText className="w-5 h-5 mb-1" />
                <span className="text-xs font-bold uppercase tracking-wide">Get Estimate</span>
            </Link>
        </div>
    );
}
