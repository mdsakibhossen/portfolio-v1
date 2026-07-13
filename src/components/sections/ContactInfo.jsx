"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ContactInfo({ settings }) {
  const info = [
    settings.address && {
      label: "Address",
      value: settings.address,
      icon: "📍",
    },
    settings.phone && { label: "Phone", value: settings.phone, icon: "📞" },
    settings.email && { label: "Email", value: settings.email, icon: "✉️" },
  ].filter(Boolean);

  const socials = [
    settings.socials.linkedin && {
      label: "LinkedIn",
      href: settings.socials.linkedin,
    },
    settings.socials.github && {
      label: "GitHub",
      href: settings.socials.github,
    },
    settings.socials.twitter && {
      label: "Twitter",
      href: settings.socials.twitter,
    },
    settings.socials.facebook && {
      label: "Facebook",
      href: settings.socials.facebook,
    },
  ].filter(Boolean);

  return (
    <div>
      <motion.p
        initial="hidden"
        animate="show"
        custom={0}
        variants={fadeUp}
        className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4"
      >
        Contact Me
      </motion.p>

      <motion.h1
        initial="hidden"
        animate="show"
        custom={0.1}
        variants={fadeUp}
        className="text-[clamp(2rem,5vw,3rem)] font-bold mb-6"
      >
        Give Your Site A New Look
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="show"
        custom={0.2}
        variants={fadeUp}
        className="text-text-secondary text-lg mb-10 max-w-md"
      >
        Offering a comprehensive range of services that blend technical
        expertise, design sensibility, and business insight to elevate your
        digital presence.
      </motion.p>

      {info.length > 0 && (
        <div className="space-y-4 mb-10">
          {info.map((item, i) => (
            <motion.div
              key={item.label}
              initial="hidden"
              animate="show"
              custom={0.3 + i * 0.1}
              variants={fadeUp}
              whileHover={{ x: 6 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-border"
            >
              <span className="text-xl">{item.icon}</span>
              <div>
                <div className="text-xs text-text-secondary uppercase tracking-wide">
                  {item.label}
                </div>
                <div className="text-sm font-medium">{item.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {socials.length > 0 && (
        <motion.div
          initial="hidden"
          animate="show"
          custom={0.7}
          variants={fadeUp}
          className="flex gap-3 flex-wrap"
        >
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.08,
                backgroundColor: "var(--color-accent)",
                color: "#0a0a0f",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-full border border-border text-sm font-medium text-text-secondary transition-colors"
            >
              {social.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </div>
  );
}
