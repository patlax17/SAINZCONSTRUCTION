import { siteConfig } from "@/lib/siteConfig";

export default function SEOJsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "GeneralContractor",
        "name": siteConfig.businessName,
        "image": "https://sainzconstruction.com/og-image.jpg", // Placeholder
        "description": "Premium concrete, masonry, and site work services for Staten Island and NYC.",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Staten Island",
            "addressRegion": "NY",
            "addressCountry": "US"
        },
        // "geo": { ... } // Add if coordinates known
        "url": "https://sainzconstruction.com",
        "telephone": siteConfig.phone,
        "email": siteConfig.email,
        "areaServed": siteConfig.serviceAreas.map(area => ({
            "@type": "City",
            "name": area
        })),
        "priceRange": "$$$"
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
