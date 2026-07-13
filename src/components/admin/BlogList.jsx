"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Pencil, Trash2, Plus } from "lucide-react";
import IconButton from "./IconButton";
import ConfirmDialog from "./ConfirmDialog";

export default function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPosts = async () => {
    const res = await fetch("/api/admin/blog");
    const data = await res.json();
    setPosts(data.posts || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async () => {
    setDeleting(true);
    await fetch(`/api/admin/blog/${deleteTarget._id}`, { method: "DELETE" });
    setPosts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
    setDeleting(false);
    setDeleteTarget(null);
  };

  if (loading) return <p className="text-text-secondary">Loading posts...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Blog Posts</h1>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-bg-base text-sm font-semibold cursor-pointer"
        >
          <Plus size={16} /> New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-text-secondary">No blog posts yet.</p>
      ) : (
        <>
          {/* Mobile: cards */}
          <div className="grid sm:grid-cols-2 gap-4 md:hidden">
            <AnimatePresence>
              {posts.map((post) => (
                <motion.div
                  key={post._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-surface border border-border overflow-hidden"
                >
                  {post.coverImage && (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold">{post.title}</h3>
                      {post.published ? (
                        <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                          Live
                        </span>
                      ) : (
                        <span className="text-xs px-2 py-1 rounded-full bg-surface-alt text-text-secondary">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex gap-2">
                      <Link href={`/admin/blog/${post._id}`}>
                        <IconButton
                          icon={Pencil}
                          label="Edit"
                          onClick={() => {}}
                        />
                      </Link>
                      <IconButton
                        icon={Trash2}
                        label="Delete"
                        variant="danger"
                        onClick={() => setDeleteTarget(post)}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Desktop: table */}
          <div className="hidden md:block rounded-2xl border border-border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-surface border-b border-border">
                  <th className="text-left px-6 py-4 text-xs font-mono uppercase text-text-secondary">
                    Cover
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-mono uppercase text-text-secondary">
                    Title
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-mono uppercase text-text-secondary">
                    Status
                  </th>
                  <th className="text-right px-6 py-4 text-xs font-mono uppercase text-text-secondary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {posts.map((post) => (
                    <motion.tr
                      key={post._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        {post.coverImage ? (
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-14 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-14 h-10 rounded-lg bg-surface-alt" />
                        )}
                      </td>
                      <td className="px-6 py-4 font-medium">{post.title}</td>
                      <td className="px-6 py-4">
                        {post.published ? (
                          <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                            Live
                          </span>
                        ) : (
                          <span className="text-xs px-2 py-1 rounded-full bg-surface-alt text-text-secondary">
                            Draft
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-end">
                          <Link href={`/admin/blog/${post._id}`}>
                            <IconButton
                              icon={Pencil}
                              label="Edit"
                              onClick={() => {}}
                            />
                          </Link>
                          <IconButton
                            icon={Trash2}
                            label="Delete"
                            variant="danger"
                            onClick={() => setDeleteTarget(post)}
                          />
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Post"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This can't be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
