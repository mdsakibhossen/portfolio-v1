"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IconButton({
  icon: Icon,
  label,
  onClick,
  variant = "default",
}) {
  const [hovered, setHovered] = useState(false);

  const colorClass =
    variant === "danger"
      ? "text-error hover:bg-error/10"
      : "text-text-secondary hover:text-accent hover:bg-accent/10";

  return (
    <div className="relative inline-block">
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${colorClass}`}
      >
        <Icon size={16} />
      </button>

      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-md bg-bg-base border border-border text-xs whitespace-nowrap z-20"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
