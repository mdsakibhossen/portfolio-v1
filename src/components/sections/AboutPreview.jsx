"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "40+", label: "Projects Completed" },
  { value: "20+", label: "Happy Clients" },
];

export default function AboutPreview() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4">
            About Me
          </p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight mb-6">
            Turning ideas into fast, animated, production-ready websites.
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            I'm a full stack developer focused on building responsive,
            SEO-optimized, and beautifully animated web applications — combining
            clean code with immersive user experiences.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-accent font-medium group"
          >
            More About Me
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-3 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="p-6 rounded-2xl bg-surface border border-border text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-accent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
