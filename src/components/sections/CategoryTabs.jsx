"use client";

import { motion } from "framer-motion";

export default function CategoryTabs({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-12">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className="relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer"
        >
          {active === cat && (
            <motion.span
              layoutId="activeTab"
              className="absolute inset-0 rounded-full bg-accent"
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
          )}
          <span
            className={`relative z-10 ${active === cat ? "text-bg-base" : "text-text-secondary"}`}
          >
            {cat}
          </span>
        </button>
      ))}
    </div>
  );
}
