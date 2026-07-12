"use client";

import { motion } from "framer-motion";

const skills = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "MongoDB",
  "Node.js",
  "Zod",
  "React Hook Form",
  "Three.js",
  "NextAuth.js",
];

export default function SkillsMarquee() {
  const doubled = [...skills, ...skills];

  return (
    <section className="py-16 border-y border-border overflow-hidden">
      <motion.div
        className="flex gap-12 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((skill, i) => (
          <span
            key={i}
            className="text-4xl md:text-5xl font-bold text-text-secondary whitespace-nowrap flex items-center gap-12"
          >
            {skill}
            <span className="text-accent text-2xl">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
