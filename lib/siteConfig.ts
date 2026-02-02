export const siteConfig = {
    businessName: "Sainz Construction",
    owner: "Brian Sainz",
    phone: "(555) 000-0000", // TODO: Replace with real phone number
    email: "info@sainzconstruction.com", // TODO: Replace with real email
    location: "Staten Island & NYC",
    license: {
        nyc_hic: "Pending", // TODO: Replace with real license number
        text: "Licensed (NYC HIC) & Fully Insured",
    },
    serviceAreas: [
        "Staten Island",
        "Brooklyn",
        "Manhattan",
        "Queens",
        "Newark"
    ],
    navItems: [
        { title: "Home", href: "/" },
        { title: "Services", href: "/services" },
        { title: "Projects", href: "/projects" },
        { title: "About", href: "/about" },
        { title: "Contact", href: "/contact" },
    ],
    services: [
        {
            id: "concrete",
            title: "Concrete",
            shortDescription: "Driveways, walkways, patios—finished clean and built for NY weather.",
            description: "We specialize in high-durability concrete solutions for Staten Island homes and businesses. From reinforced driveways that withstand freeze-thaw cycles to decorative stamped patios, our concrete work is built to last generations.",
            href: "/services/concrete",
        },
        {
            id: "masonry",
            title: "Masonry",
            shortDescription: "Brick, block, stonework that elevates curb appeal and durability.",
            description: "Our master masons handle everything from structural retaining walls to intricate brick facades. We use traditional techniques combined with modern materials to ensure structural integrity and aesthetic beauty.",
            href: "/services/masonry",
        },
        {
            id: "site-work",
            title: "Excavation & Site Work",
            shortDescription: "Efficient grading + drainage-ready prep with minimal disruption.",
            description: "Proper site preparation is the foundation of any project. We provide professional excavation, grading, and drainage solutions to prevent water issues and ensure a stable base for construction.",
            href: "/services/site-work",
        },
        {
            id: "hardscaping",
            title: "Hardscaping",
            shortDescription: "Pavers and outdoor upgrades designed for low maintenance.",
            description: "Transform your outdoor living space with our hardscaping services. We install pavers, walkways, fire pits, and outdoor kitchens designed for low maintenance and high impact.",
            href: "/services/hardscaping",
        },
    ],
    socials: {
        instagram: "https://instagram.com", // TODO: Replace
        facebook: "https://facebook.com", // TODO: Replace
    }
};
