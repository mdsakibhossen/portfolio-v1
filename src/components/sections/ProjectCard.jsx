"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl bg-surface border border-border overflow-hidden"
    >
      <div className="h-56 bg-surface-alt relative overflow-hidden">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-text-secondary text-sm font-mono">
              Preview
            </span>
          </div>
        )}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle at center, var(--color-accent), transparent 70%)",
          }}
        />
      </div>

      <div className="p-6">
        <span className="text-xs font-mono text-accent uppercase tracking-wide">
          {project.category}
        </span>
        <h3 className="text-xl font-bold mt-2 mb-2">{project.title}</h3>
        <p className="text-text-secondary text-sm mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-surface-alt text-text-secondary font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-accent group/link"
        >
          View Project
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
