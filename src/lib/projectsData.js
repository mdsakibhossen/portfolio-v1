export const projects = [
    {
        title: "EShop — E-commerce Platform",
        category: "E-commerce Website",
        description: "A responsive online store with cart functionality and modern design.",
        fullDescription:
            "EShop is a full-featured e-commerce platform built for a modern shopping experience. It includes product listings, cart management, and a checkout flow, all wrapped in a clean, responsive UI optimized for conversions.",
        tags: ["Next.js", "MongoDB", "Tailwind"],
        slug: "eshop",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Hex Color Generator",
        category: "Project",
        description: "A simple tool to generate random hex color codes for designers.",
        fullDescription:
            "A lightweight utility for designers and developers to instantly generate, preview, and copy random hex color codes — built with React and JavaScript for speed and simplicity.",
        tags: ["React", "JS"],
        slug: "hex-color-generator",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Color Palette Explorer",
        category: "Project",
        description: "An intuitive tool for exploring and copying color palettes.",
        fullDescription:
            "A visual palette browser that lets users explore curated color combinations and copy hex codes with a single click — ideal for quick design inspiration.",
        tags: ["HTML", "CSS", "JS"],
        slug: "color-palette",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Personal Blog",
        category: "Blog Website",
        description: "A clean, content-first blog with markdown support.",
        fullDescription:
            "A modern, highly optimized personal blog platform. Powered by Next.js and MDX, it allows writing posts using Markdown directly inside the codebase with super fast static page builds and clean typography.",
        tags: ["Next.js", "MDX"],
        slug: "personal-blog",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Digital Clock",
        category: "Project",
        description: "A minimal animated digital clock widget.",
        fullDescription:
            "A beautifully animated digital clock interface built using pure CSS animations and vanilla JavaScript. Features smooth transitions, custom layout configurations, and exact local time precision.",
        tags: ["JS", "CSS"],
        slug: "digital-clock",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Portfolio V1",
        category: "Portfolio Website",
        description: "An earlier portfolio design with dark UI.",
        fullDescription:
            "My initial developer portfolio built with core web technologies. It showcases an immersive dark user interface design structure with structured interactive project cards and fluid micro-interactions.",
        tags: ["HTML", "CSS", "JS"],
        slug: "portfolio-v1",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "SaaS Landing Page",
        category: "Landing Page",
        description: "A conversion-focused landing page for a SaaS product.",
        fullDescription:
            "A high-performance landing page layout featuring responsive premium utility designs, Pricing grid layouts, FAQs, and explicit call-to-actions built to scale user activation metrics.",
        tags: ["Next.js", "Tailwind"],
        slug: "saas-landing",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Car Service Website",
        category: "Landing Page",
        description: "A Bootstrap-based service booking landing page.",
        fullDescription:
            "A client booking interface setup for automotive workshops. Integrated with interactive pricing modals, scheduling contact tabs, and custom layout styling options built over modern Bootstrap syntax.",
        tags: ["Bootstrap", "JS"],
        slug: "car-service",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
    {
        title: "Learn Online Platform",
        category: "E-commerce Website",
        description: "An online course marketplace concept.",
        fullDescription:
            "An educational hub architecture that models interactive digital course catalogs, modern grid viewing options, and individual lessons profiles powered securely with backend Node environments.",
        tags: ["React", "Node.js"],
        slug: "learn-online",
        liveUrl: "https://example.com",
        sourceUrl: "https://github.com/example",
    },
];

export const categories = ["All", "Blog Website", "Portfolio Website", "E-commerce Website", "Landing Page", "Project"];

export function getProjectBySlug(slug) {
    return projects.find((p) => p.slug === slug);
}