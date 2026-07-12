"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="py-24 md:py-32 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-7xl mx-auto rounded-3xl bg-surface border border-border overflow-hidden p-12 md:p-20 text-center"
      >
        <motion.div
          className="absolute -top-20 -right-20 w-75 h-75 rounded-full bg-accent opacity-10 blur-[100px]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4 relative z-10">
          Get Started
        </p>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 relative z-10">
          Give Your Site A New Look
        </h2>
        <p className="text-text-secondary text-lg max-w-xl mx-auto mb-10 relative z-10">
          From aesthetic upgrades to full-scale builds — let's create something
          your users won't forget.
        </p>
        <Link
          href="/contact"
          className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-bg-base font-semibold text-sm hover:gap-4 transition-all duration-300"
        >
          Contact Me →
        </Link>
      </motion.div>
    </section>
  );
}
