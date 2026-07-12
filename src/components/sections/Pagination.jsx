"use client";

import { motion } from "framer-motion";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-16">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full border border-border text-text-secondary disabled:opacity-30 hover:border-accent enabled:cursor-pointer transition-colors flex items-center justify-center"
      >
        ←
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className="relative w-10 h-10 rounded-full text-sm font-medium flex items-center justify-center cursor-pointer"
        >
          {currentPage === page && (
            <motion.span
              layoutId="activePage"
              className="absolute inset-0 rounded-full bg-accent"
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
          )}
          <span
            className={`relative z-10 ${currentPage === page ? "text-bg-base" : "text-text-secondary"}`}
          >
            {page}
          </span>
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full border border-border text-text-secondary disabled:opacity-30 hover:border-accent enabled:cursor-pointer transition-colors flex items-center justify-center"
      >
        →
      </button>
    </div>
  );
}
