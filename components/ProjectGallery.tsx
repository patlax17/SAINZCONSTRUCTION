"use client";

import { useState } from "react";
import Image from "next/image";
import { clsx } from "clsx";

const CATEGORIES = ["All", "Concrete", "Masonry", "Sidewalk", "Hardscaping"];

const PROJECTS = [
    // Placeholders
    { id: 1, title: "Driveway Resurfacing", category: "Concrete", image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&q=80&w=800", location: "Staten Island" },
    { id: 2, title: "Brick Facade Repair", category: "Masonry", image: "https://images.unsplash.com/photo-1598424268045-8fbee9e02c6c?auto=format&fit=crop&q=80&w=800", location: "Brooklyn" },
    { id: 3, title: "DOT Sidewalk Fix", category: "Sidewalk", image: "https://images.unsplash.com/photo-1517646331032-9e8563c520a1?auto=format&fit=crop&q=80&w=800", location: "Queens" },
    { id: 4, title: "Paver Patio Installation", category: "Hardscaping", image: "https://images.unsplash.com/photo-1621252179027-94459d27d3ee?auto=format&fit=crop&q=80&w=800", location: "Staten Island" },
    { id: 5, title: "Commercial Foundation", category: "Concrete", image: "https://images.unsplash.com/photo-1626260195026-c23f6e72c8d2?auto=format&fit=crop&q=80&w=800", location: "Newark" },
    { id: 6, title: "Retaining Wall", category: "Masonry", image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?auto=format&fit=crop&q=80&w=800", location: "Manhattan" },
];

export default function ProjectGallery() {
    const [filter, setFilter] = useState("All");

    const filteredProjects = PROJECTS.filter(p => filter === "All" || p.category === filter);

    return (
        <div className="space-y-8">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 justify-center">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={clsx(
                            "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                            filter === cat
                                ? "bg-brand-blue text-white shadow-md"
                                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                    <div key={project.id} className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                            <span className="text-brand-blue font-bold text-xs uppercase tracking-wider mb-1">{project.category}</span>
                            <h3 className="text-white font-bold text-lg">{project.title}</h3>
                            <p className="text-slate-300 text-sm">{project.location}</p>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                    No projects found in this category.
                </div>
            )}
        </div>
    );
}
