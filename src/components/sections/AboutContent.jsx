"use client";

import { motion } from "framer-motion";
import { experience, awards, skills } from "@/lib/aboutData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

function SectionHeading({ label, title, delay = 0 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      custom={delay}
      variants={fadeUp}
      className="mb-12"
    >
      <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4">
        {label}
      </p>
      <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold">{title}</h2>
    </motion.div>
  );
}

export default function AboutContent() {
  return (
    <>
      {/* Hero intro */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial="hidden"
            animate="show"
            custom={0}
            variants={fadeUp}
            className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4"
          >
            About Me
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="show"
            custom={0.1}
            variants={fadeUp}
            className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-tight mb-8"
          >
            Building digital experiences that feel alive.
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="show"
            custom={0.2}
            variants={fadeUp}
            className="text-text-secondary text-lg max-w-2xl leading-relaxed"
          >
            I'm a full stack developer passionate about creating responsive,
            user-friendly web applications. I transform ideas into functional
            digital products — always eager to learn, grow, and deliver
            high-quality, efficient code that brings projects to life.
          </motion.p>
        </div>
      </section>

      {/* Experience timeline */}
      <section className="py-20 px-6">
        <div className="max-w-225 mx-auto">
          <SectionHeading label="My Journey" title="Experience" />

          <div className="relative pl-8 md:pl-10">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
              className="absolute left-0 top-2 bottom-2 w-0.5 bg-border"
            />

            {experience.map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative mb-12 last:mb-0"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 + 0.2 }}
                  className="absolute -left-9.5 md:-left-10.5 top-1.5 w-3 h-3 rounded-full bg-accent"
                />
                <span className="text-xs font-mono text-accent uppercase tracking-wide">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold mt-2 mb-1">{item.role}</h3>
                <p className="text-sm text-text-secondary mb-2">{item.org}</p>
                <p className="text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills with animated progress bars */}
      <section className="py-20 px-6 bg-surface">
        <div className="max-w-225 mx-auto">
          <SectionHeading label="Expertise" title="Skills & Proficiency" />

          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-sm text-accent font-mono">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-bg-base overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: i * 0.1 + 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 px-6">
        <div className="max-w-225 mx-auto">
          <SectionHeading label="Recognition" title="Awards" />

          <div className="grid sm:grid-cols-2 gap-6">
            {awards.map((award, i) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-surface border border-border"
              >
                <div className="text-2xl text-accent mb-3">🏆</div>
                <h3 className="font-bold mb-1">{award.title}</h3>
                <p className="text-sm text-text-secondary font-mono">
                  {award.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
