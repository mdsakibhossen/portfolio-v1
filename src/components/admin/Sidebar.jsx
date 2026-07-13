"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/admin", label: "Overview", icon: "◆" },
  { href: "/admin/projects", label: "Projects", icon: "▲" },
  { href: "/admin/blog", label: "Blog Posts", icon: "✦" },
  { href: "/admin/messages", label: "Messages", icon: "✉" },
  { href: "/admin/settings", label: "Settings", icon: "●" },
];

function SidebarContent({ pathname, onNavigate }) {
  return (
    <div className="w-64 h-full bg-surface p-6 flex flex-col">
      <div className="font-bold text-lg mb-10">MD SAKIB Admin</div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="relative block"
            >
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
        type="button"
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="mt-6 px-4 py-3 rounded-xl text-sm font-medium text-error border border-border hover:bg-error/10 transition-colors cursor-pointer"
      >
        Sign Out
      </button>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-64 shrink-0 h-screen sticky top-0 border-r border-border">
        <SidebarContent pathname={pathname} onNavigate={() => {}} />
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-4 bg-surface border-b border-border">
        <div className="font-bold text-base">MD SAKIB Admin</div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-text-primary hover:bg-surface-alt transition-colors cursor-pointer"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 z-50 h-screen w-64 md:hidden border-r border-border bg-surface"
            >
              <div className="flex items-center justify-end px-4 pt-4">
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-alt transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="h-[calc(100%-64px)]">
                <SidebarContent
                  pathname={pathname}
                  onNavigate={() => setMobileOpen(false)}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
