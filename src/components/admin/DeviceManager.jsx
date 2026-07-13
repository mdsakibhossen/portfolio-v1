"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DeviceManager() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    const res = await fetch("/api/auth/sessions");
    const data = await res.json();
    setSessions(data.sessions || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const revoke = async (sessionId) => {
    await fetch("/api/auth/sessions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    setSessions((prev) => prev.filter((s) => s.sessionId !== sessionId));
  };

  const logoutOthers = async () => {
    await fetch("/api/auth/sessions/logout-others", { method: "POST" });
    fetchSessions();
  };

  if (loading) return <p className="text-text-secondary">Loading devices...</p>;

  return (
    <div className="p-6 rounded-2xl bg-surface border border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Active Sessions</h2>
        <button
          onClick={logoutOthers}
          className="text-sm px-4 py-2 rounded-full border border-border text-text-secondary hover:border-error hover:text-error transition-colors cursor-pointer"
        >
          Logout All Other Devices
        </button>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {sessions.map((s) => (
            <motion.div
              key={s.sessionId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center justify-between p-4 rounded-xl bg-bg-base border border-border"
            >
              <div>
                <p className="text-sm font-medium flex items-center gap-2">
                  {s.userAgent.slice(0, 50)}
                  {s.isCurrent && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-bg-base font-mono">
                      This device
                    </span>
                  )}
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  Last active: {new Date(s.lastActive).toLocaleString()}
                </p>
              </div>
              {!s.isCurrent && (
                <button
                  onClick={() => revoke(s.sessionId)}
                  className="text-xs text-error hover:underline cursor-pointer"
                >
                  Revoke
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
