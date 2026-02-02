"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Button, cn } from "@/components/ui/Button";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container-wide flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="z-50 relative">
                    <span className={cn("text-2xl font-bold tracking-tighter", scrolled ? "text-slate-900" : "text-slate-900 lg:text-white")}>
                        Sainz<span className="font-light">Construction</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {siteConfig.navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium hover:text-brand-blue transition-colors",
                                scrolled ? "text-slate-600" : "text-white/90 hover:text-white"
                            )}
                        >
                            {item.title}
                        </Link>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden lg:flex items-center gap-4">
                    <Link href={`tel:${siteConfig.phone}`} className={cn("flex items-center gap-2 text-sm font-medium", scrolled ? "text-slate-900" : "text-white")}>
                        <Phone className="w-4 h-4" />
                        <span>{siteConfig.phone}</span>
                    </Link>
                    <Link href="/contact">
                        <Button variant={scrolled ? "primary" : "secondary"} className={!scrolled ? "border-none" : ""}>Get a Free Estimate</Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden z-50 relative p-2"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? (
                        <X className="w-6 h-6 text-slate-900" />
                    ) : (
                        <Menu className={cn("w-6 h-6", scrolled ? "text-slate-900" : "text-slate-900 lg:text-white")} />
                        /* Note: Mobile background on Hero might be image, but usually on mobile we want readable header. 
                           We'll make sure logo/icon is visible. If hero is dark, text-white works. 
                           But on mobile, the background might be white if not overlapping hero perfectly. 
                           Let's stick to slate-900 for mobile defaults to be safe unless we force a transparent header on mobile too.
                        */
                    )}
                </button>

                {/* Mobile Menu Overlay */}
                {isOpen && (
                    <div className="fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 md:px-8">
                        <nav className="flex flex-col gap-6 text-lg font-medium">
                            {siteConfig.navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-slate-900 border-b border-slate-100 pb-4"
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-8 flex flex-col gap-4">
                            <Link href="/contact" onClick={() => setIsOpen(false)}>
                                <Button className="w-full justify-center">Get a Free Estimate</Button>
                            </Link>
                            <Link href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2 text-slate-600 py-3">
                                <Phone className="w-5 h-5" />
                                <span>Call {siteConfig.phone}</span>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
