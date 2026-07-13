"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Pencil, Trash2, ExternalLink, Plus } from "lucide-react";
import IconButton from "./IconButton";
import ConfirmDialog from "./ConfirmDialog";

export default function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = async () => {
    const res = await fetch("/api/admin/projects");
    const data = await res.json();
    setProjects(data.projects || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async () => {
    setDeleting(true);
    await fetch(`/api/admin/projects/${deleteTarget._id}`, {
      method: "DELETE",
    });
    setProjects((prev) => prev.filter((p) => p._id !== deleteTarget._id));
    setDeleting(false);
    setDeleteTarget(null);
  };

  if (loading)
    return <p className="text-text-secondary">Loading projects...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-bg-base text-sm font-semibold cursor-pointer"
        >
          <Plus size={16} /> New Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="text-text-secondary">No projects yet.</p>
      ) : (
        <>
          {/* Mobile: cards */}
          <div className="grid sm:grid-cols-2 gap-4 md:hidden">
            <AnimatePresence>
              {projects.map((project) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-5 rounded-2xl bg-surface border border-border"
                >
                  {project.coverImage && (
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-32 object-cover rounded-xl mb-3"
                    />
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold">{project.title}</h3>
                      <span className="text-xs text-accent font-mono">
                        {project.category}
                      </span>
                    </div>
                    {project.featured && (
                      <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex gap-2">
                    <IconButton
                      icon={ExternalLink}
                      label="View Live"
                      onClick={() => window.open(project.liveUrl, "_blank")}
                    />
                    <Link href={`/admin/projects/${project._id}`}>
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
                      onClick={() => setDeleteTarget(project)}
                    />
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
                    Category
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-mono uppercase text-text-secondary">
                    Featured
                  </th>
                  <th className="text-right px-6 py-4 text-xs font-mono uppercase text-text-secondary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {projects.map((project) => (
                    <motion.tr
                      key={project._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b border-border last:border-0 hover:bg-surface/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        {project.coverImage ? (
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            className="w-14 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-14 h-10 rounded-lg bg-surface-alt" />
                        )}
                      </td>
                      <td className="px-6 py-4 font-medium">{project.title}</td>
                      <td className="px-6 py-4 text-sm text-text-secondary">
                        {project.category}
                      </td>
                      <td className="px-6 py-4">
                        {project.featured && (
                          <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">
                            Yes
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-end">
                          <IconButton
                            icon={ExternalLink}
                            label="View Live"
                            onClick={() =>
                              window.open(project.liveUrl, "_blank")
                            }
                          />
                          <Link href={`/admin/projects/${project._id}`}>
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
                            onClick={() => setDeleteTarget(project)}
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
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This can't be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
