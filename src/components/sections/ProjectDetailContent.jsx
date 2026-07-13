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

export default function ProjectDetailContent({ project }) {
  return (
    <section className="pt-40 pb-24 md:pb-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
        >
          <Link
            href="/projects"
            className="text-sm text-accent mb-6 inline-flex items-center gap-2"
          >
            ← Back to Projects
          </Link>
        </motion.div>

        <motion.p
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="text-accent text-sm font-mono tracking-[0.2em] uppercase mt-6 mb-4"
        >
          {project.category}
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.2}
          variants={fadeUp}
          className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-8"
        >
          {project.title}
        </motion.h1>

        {project.coverImage && (
          <motion.div
            initial="hidden"
            animate="show"
            custom={0.3}
            variants={fadeUp}
            className="h-80 md:h-105 rounded-2xl overflow-hidden border border-border mb-10"
          >
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.4}
          variants={fadeUp}
          className="flex flex-wrap gap-2 mb-8"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-surface border border-border text-text-secondary font-mono"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial="hidden"
          animate="show"
          custom={0.5}
          variants={fadeUp}
          className="text-text-secondary text-lg leading-relaxed mb-10"
        >
          {project.fullDescription}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.6}
          variants={fadeUp}
          className="flex gap-4 flex-wrap"
        >
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full bg-accent text-bg-base font-semibold text-sm cursor-pointer"
          >
            Live Demo
          </motion.a>
          <motion.a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full border border-border text-text-primary font-semibold text-sm cursor-pointer"
          >
            Source Code
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
