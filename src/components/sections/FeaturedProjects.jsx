"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/projectsData";

export default function FeaturedProjects() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12 flex-wrap gap-4"
        >
          <div>
            <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4">
              Featured Work
            </p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold">
              Selected Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-text-secondary hover:text-accent transition-colors"
          >
            View All Projects →
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
