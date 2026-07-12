"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web apps with modern frameworks and clean architecture.",
    icon: "◆",
  },
  {
    title: "Responsive Design",
    description: "Mobile-first, pixel-perfect layouts across all devices.",
    icon: "▲",
  },
  {
    title: "UI/UX & Animation",
    description: "Interactive, animated interfaces that engage and convert.",
    icon: "●",
  },
  {
    title: "SEO & Performance",
    description: "Fast-loading, search-optimized sites built for visibility.",
    icon: "✦",
  },
];

export default function Services() {
  return (
    <section className="py-24 md:py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4">
            What I Offer
          </p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold max-w-2xl">
            Comprehensive services to give your project a polished, professional
            edge.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-bg-base border border-border"
            >
              <div className="text-3xl text-accent mb-4">{service.icon}</div>
              <h3 className="text-lg font-bold mb-2">{service.title}</h3>
              <p className="text-sm text-text-secondary">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
