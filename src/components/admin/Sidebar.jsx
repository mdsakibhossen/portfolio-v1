"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "Overview", icon: "◆" },
  { href: "/admin/projects", label: "Projects", icon: "▲" },
  { href: "/admin/blog", label: "Blog Posts", icon: "✦" },
  { href: "/admin/messages", label: "Messages", icon: "✉" },
  { href: "/admin/settings", label: "Settings", icon: "●" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 border-r border-border bg-surface p-6 flex flex-col">
      <div className="font-bold text-lg mb-10">MD SAKIB Admin</div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link key={link.href} href={link.href} className="relative block">
              {active && (
                <motion.div
                  layoutId="adminActiveTab"
                  className="absolute inset-0 rounded-xl bg-accent"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <div
                className={`relative z-10 flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "text-bg-base"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <span>{link.icon}</span>
                {link.label}
              </div>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="mt-6 px-4 py-3 rounded-xl text-sm font-medium text-error border border-border hover:bg-error/10 transition-colors cursor-pointer"
      >
        Sign Out
      </button>
    </aside>
  );
}
