export const posts = [
    {
        title: "Why Framer Motion is a Game-Changer for React UIs",
        slug: "framer-motion-game-changer",
        excerpt: "Exploring how declarative animation transforms the way we build interactive interfaces.",
        content:
            "Framer Motion brings a declarative approach to animation in React, letting developers describe states instead of imperative timelines. This shift dramatically simplifies complex interactions like staggered lists, gesture-based dragging, and shared layout transitions. In this post, I break down the core concepts — variants, AnimatePresence, and layout animations — and how they apply to real-world portfolio and product UIs.",
        coverColor: "#00E5FF",
        tags: ["React", "Framer Motion", "Animation"],
        publishedAt: "2026-05-12",
        readTime: "5 min read",
    },
    {
        title: "Building SEO-Friendly Pages with Next.js App Router",
        slug: "seo-friendly-nextjs-app-router",
        excerpt: "A practical guide to metadata, static generation, and server components for search visibility.",
        content:
            "SEO in the App Router era revolves around server components, generateMetadata, and static generation. This post walks through structuring dynamic routes so search engines can crawl and index content properly, while still keeping rich client-side interactivity where it matters — without sacrificing Core Web Vitals.",
        coverColor: "#00E5FF",
        tags: ["Next.js", "SEO"],
        publishedAt: "2026-04-28",
        readTime: "6 min read",
    },
    {
        title: "Designing a Dark, Cyan-Accented UI That Feels Premium",
        slug: "dark-cyan-ui-design",
        excerpt: "Color theory and layout principles behind modern, client-winning portfolio design.",
        content:
            "A dark UI with a single, disciplined accent color reads as premium and intentional. This post covers the reasoning behind contrast ratios, spacing rhythm, and restrained color usage that keeps a site feeling professional rather than gimmicky — with practical Tailwind token examples.",
        coverColor: "#00E5FF",
        tags: ["Design", "UI/UX"],
        publishedAt: "2026-04-10",
        readTime: "4 min read",
    },
];

export function getPostBySlug(slug) {
    return posts.find((p) => p.slug === slug);
}