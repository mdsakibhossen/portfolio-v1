"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Mail, MailOpen } from "lucide-react";
import IconButton from "./IconButton";
import ConfirmDialog from "./ConfirmDialog";

export default function MessagesList() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const fetchMessages = async () => {
    const res = await fetch("/api/admin/messages");
    const data = await res.json();
    setMessages(data.messages || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const toggleExpand = async (msg) => {
    const opening = expandedId !== msg._id;
    setExpandedId(opening ? msg._id : null);

    if (!opening) {
      setReplyingTo(null);
      setReplyText("");
    }

    if (opening && !msg.read) {
      await fetch(`/api/admin/messages/${msg._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: true }),
      });
      setMessages((prev) =>
        prev.map((m) => (m._id === msg._id ? { ...m, read: true } : m)),
      );
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    await fetch(`/api/admin/messages/${deleteTarget._id}`, {
      method: "DELETE",
    });
    setMessages((prev) => prev.filter((m) => m._id !== deleteTarget._id));
    setDeleting(false);
    setDeleteTarget(null);
  };

  const sendReply = async (msg) => {
    if (!replyText.trim()) return;
    setSending(true);

    const res = await fetch(`/api/admin/messages/${msg._id}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ replyText }),
    });

    setSending(false);

    if (res.ok) {
      setSent(true);
      setReplyText("");
      setTimeout(() => {
        setSent(false);
        setReplyingTo(null);
      }, 2000);
    }
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (loading)
    return <p className="text-text-secondary">Loading messages...</p>;

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Messages</h1>
        {unreadCount > 0 && (
          <span className="text-xs px-3 py-1.5 rounded-full bg-accent/10 text-accent font-medium">
            {unreadCount} unread
          </span>
        )}
      </div>

      {messages.length === 0 ? (
        <p className="text-text-secondary">No messages yet.</p>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className={`rounded-2xl border overflow-hidden ${
                  msg.read
                    ? "bg-surface border-border"
                    : "bg-accent/5 border-accent/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(msg)}
                  className="w-full text-left p-5 flex items-start gap-4 cursor-pointer"
                >
                  <div className="mt-0.5 shrink-0 text-text-secondary">
                    {msg.read ? (
                      <MailOpen size={18} />
                    ) : (
                      <Mail size={18} className="text-accent" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1 flex-wrap">
                      <p
                        className={`font-medium truncate ${!msg.read ? "text-text-primary" : "text-text-secondary"}`}
                      >
                        {msg.name}
                      </p>
                      <span className="text-xs text-text-secondary font-mono shrink-0">
                        {formatDate(msg.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary truncate">
                      {msg.email}
                    </p>
                    {expandedId !== msg._id && (
                      <p className="text-sm text-text-secondary mt-2 line-clamp-1">
                        {msg.message}
                      </p>
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {expandedId === msg._id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0">
                        <div className="p-4 rounded-xl bg-bg-base border border-border mb-4">
                          <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed">
                            {msg.message}
                          </p>
                        </div>

                        {replyingTo === msg._id ? (
                          <div className="space-y-3">
                            <textarea
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              rows={4}
                              placeholder="Write your reply..."
                              className="w-full px-4 py-3 rounded-xl bg-bg-base border border-border focus:outline-none focus:border-accent text-sm resize-none"
                            />
                            <div className="flex gap-2 justify-end">
                              <button
                                type="button"
                                onClick={() => {
                                  setReplyingTo(null);
                                  setReplyText("");
                                }}
                                className="px-4 py-2 rounded-full text-xs font-medium border border-border text-text-secondary cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => sendReply(msg)}
                                disabled={sending || !replyText.trim()}
                                className="px-4 py-2 rounded-full text-xs font-medium bg-accent text-bg-base disabled:opacity-50 cursor-pointer"
                              >
                                {sending
                                  ? "Sending..."
                                  : sent
                                    ? "Sent ✓"
                                    : "Send Reply"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2 justify-end">
                            <button
                              type="button"
                              onClick={() => setReplyingTo(msg._id)}
                              className="px-4 py-2 rounded-full text-xs font-medium bg-accent text-bg-base cursor-pointer"
                            >
                              Reply
                            </button>
                            <IconButton
                              icon={Trash2}
                              label="Delete"
                              variant="danger"
                              onClick={() => setDeleteTarget(msg)}
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Message"
        message={`Delete the message from "${deleteTarget?.name}"? This can't be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
