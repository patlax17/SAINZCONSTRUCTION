"use client";

import { useState, useRef, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/components/ui/Button";

interface BeforeAfterSliderProps {
    beforeImage?: string;
    afterImage?: string;
    className?: string;
}

export default function BeforeAfterSlider({
    beforeImage = "https://images.unsplash.com/photo-1596238101679-2454b694602f?auto=format&fit=crop&q=80&w=800", // Placeholder (Broken Concrete)
    afterImage = "https://images.unsplash.com/photo-1621252179027-94459d27d3ee?auto=format&fit=crop&q=80&w=800", // Placeholder (Paved)
    className
}: BeforeAfterSliderProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (clientX: number) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
            const percentage = (x / rect.width) * 100;
            setSliderPosition(percentage);
        }
    };

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);

    const handleTouchMove = (e: React.TouchEvent) => {
        handleMove(e.touches[0].clientX);
    };

    useEffect(() => {
        const handleGlobalMouseUp = () => setIsDragging(false);
        const handleGlobalMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                handleMove(e.clientX);
            }
        };

        window.addEventListener("mouseup", handleGlobalMouseUp);
        window.addEventListener("mousemove", handleGlobalMouseMove);

        return () => {
            window.removeEventListener("mouseup", handleGlobalMouseUp);
            window.removeEventListener("mousemove", handleGlobalMouseMove);
        };
    }, [isDragging]);

    return (
        <div
            className={cn("relative w-full aspect-[4/3] md:aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none bg-slate-100 shadow-lg transition-shadow hover:shadow-2xl", className)}
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchMove={handleTouchMove}
        >
            {/* After Image (Background) */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300"
                style={{ backgroundImage: `url(${afterImage})` }}
            >
                <span className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/95 text-slate-900 text-xs md:text-sm font-bold px-2 md:px-3 py-1 rounded-md shadow-lg backdrop-blur-sm">AFTER</span>
            </div>

            {/* Before Image (Foreground, clipped) */}
            <div
                className="absolute inset-0 bg-cover bg-center border-r-4 border-white transition-all duration-100"
                style={{
                    backgroundImage: `url(${beforeImage})`,
                    width: `${sliderPosition}%`
                }}
            >
                <span className="absolute top-3 left-3 md:top-4 md:left-4 bg-slate-900/90 text-white text-xs md:text-sm font-bold px-2 md:px-3 py-1 rounded-md shadow-lg backdrop-blur-sm">BEFORE</span>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute inset-y-0 transition-opacity duration-200"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full shadow-2xl flex items-center justify-center text-brand-blue border-4 border-white hover:scale-110 transition-transform">
                    <MoveHorizontal className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                {/* Vertical line indicator */}
                <div className="absolute inset-y-0 w-1 bg-white shadow-lg -translate-x-1/2"></div>
            </div>
        </div>
    );
}
