"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function BlogDetailContent({ post }) {
  return (
    <section className="pt-40 pb-24 md:pb-32 px-6 min-h-screen">
      <article className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
        >
          <Link
            href="/blog"
            className="text-sm text-accent inline-flex items-center gap-2 mb-8"
          >
            ← Back to Blog
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="flex items-center gap-3 mb-6 text-xs font-mono text-text-secondary"
        >
          <span>
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span>•</span>
          <span>{post.readTime}</span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.2}
          variants={fadeUp}
          className="text-[clamp(2rem,5vw,3rem)] font-bold leading-tight mb-8"
        >
          {post.title}
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.3}
          variants={fadeUp}
          className="flex flex-wrap gap-2 mb-10"
        >
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-surface border border-border text-text-secondary font-mono"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {post.coverImage && (
          <motion.div
            initial="hidden"
            animate="show"
            custom={0.4}
            variants={fadeUp}
            className="h-72 md:h-96 rounded-2xl overflow-hidden border border-border mb-10"
          >
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.5}
          variants={fadeUp}
          className="prose prose-invert max-w-none text-text-secondary text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
          suppressHydrationWarning
        />
      </article>
    </section>
  );
}
