"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CategoryTabs from "@/components/sections/CategoryTabs";
import ProjectCard from "@/components/sections/ProjectCard";
import Pagination from "@/components/sections/Pagination";
import { categories } from "@/lib/categories";

const PER_PAGE = 6;

export default function ProjectsPageContent({ projects }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    return activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE,
  );

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <section className="pt-40 pb-24 md:pb-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4">
            My Work
          </p>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold">
            All Projects
          </h1>
        </motion.div>

        <CategoryTabs
          categories={categories}
          active={activeCategory}
          onChange={handleCategoryChange}
        />

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-100"
        >
          <AnimatePresence mode="popLayout">
            {paginated.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {paginated.length === 0 && (
          <p className="text-center text-text-secondary py-20">
            No projects found in this category.
          </p>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}
