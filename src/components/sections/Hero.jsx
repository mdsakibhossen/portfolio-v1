"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

const nameChars = "MD SAKIB HOSSEN".split("");

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.04, delayChildren: 0.3 },
  },
};

const charVariant = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

function MagneticButton({ children, href }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.3, y: y * 0.3 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12 }}
      className="inline-block"
    >
      <Link
        href={href}
        className="relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-bg-base font-semibold text-sm overflow-hidden group"
      >
        <span className="relative z-10">Let's Talk</span>
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-6">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute -top-40 -left-40 w-125 h-125 rounded-full bg-accent opacity-20 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-100 h-100 rounded-full bg-accent opacity-10 blur-[100px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4"
        >
          Creative Full Stack Developer
        </motion.p>

        {/* Staggered character reveal with mask */}
        <div className="overflow-hidden">
          <motion.h1
            initial="hidden"
            animate="show"
            variants={container}
            className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[1.05] flex flex-wrap"
          >
            {nameChars.map((char, i) => (
              <span key={i} className="overflow-hidden inline-block">
                <motion.span
                  variants={charVariant}
                  className={`inline-block ${
                    char === " " ? "w-3 md:w-6" : ""
                  } ${i >= 3 && i <= 8 ? "text-accent" : "text-text-primary"}`}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </motion.h1>
        </div>

        <motion.p
          initial="hidden"
          animate="show"
          custom={1.1}
          variants={fadeUp}
          className="mt-6 max-w-xl text-text-secondary text-lg"
        >
          I design and build dynamic, animated, SEO-optimized web experiences
          that turn visitors into clients.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          custom={1.3}
          variants={fadeUp}
          className="mt-10"
        >
          <MagneticButton href="/contact">Let's Talk</MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-secondary font-mono">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-accent"
        />
      </motion.div>
    </section>
  );
}
