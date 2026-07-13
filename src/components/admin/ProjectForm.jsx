"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { projectSchema } from "@/lib/validations/projectSchema";
import { Controller } from "react-hook-form";
import ImageUploadField from "./ImageUploadField";

function Field({ label, name, register, error, textarea = false }) {
  const Component = textarea ? "textarea" : "input";

  return (
    <div className="mb-5">
      <label className="block text-sm font-medium mb-2">{label}</label>
      <Component
        rows={textarea ? 4 : undefined}
        {...register(name)}
        className={`w-full px-4 py-3 rounded-xl bg-bg-base border ${
          error ? "border-error" : "border-border"
        } focus:outline-none focus:border-accent transition-colors resize-none`}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-error mt-1.5"
          >
            {error.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectForm({ initialData, projectId }) {
  const router = useRouter();
  const isEdit = !!projectId;
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

const {
  register,
  handleSubmit,
  control,
  formState: { errors },
} = useForm({
  resolver: zodResolver(projectSchema),
  defaultValues: initialData || {
    title: "",
    slug: "",
    category: "",
    description: "",
    fullDescription: "",
    tags: "",
    liveUrl: "",
    sourceUrl: "",
    coverImage: "",
    featured: false,
  },
});

  const onSubmit = async (data) => {
    setSaving(true);
    setServerError("");

    const url = isEdit
      ? `/api/admin/projects/${projectId}`
      : "/api/admin/projects";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setSaving(false);

    if (!res.ok) {
      setServerError(
        Object.values(result.error || {})
          .flat()
          .join(", ") || "Something went wrong",
      );
      return;
    }

    router.push("/admin/projects");
    router.refresh();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl p-6 md:p-8 rounded-2xl bg-surface border border-border"
    >
      <h1 className="text-2xl font-bold mb-8">
        {isEdit ? "Edit Project" : "New Project"}
      </h1>

      <div className="grid sm:grid-cols-2 gap-x-4">
        <Field
          label="Title"
          name="title"
          register={register}
          error={errors.title}
        />
        <Field
          label="Slug"
          name="slug"
          register={register}
          error={errors.slug}
        />
      </div>

      <Field
        label="Category"
        name="category"
        register={register}
        error={errors.category}
      />
      <Field
        label="Short Description"
        name="description"
        register={register}
        error={errors.description}
        textarea
      />
      <Field
        label="Full Description"
        name="fullDescription"
        register={register}
        error={errors.fullDescription}
        textarea
      />
      <Field
        label="Tags (comma-separated)"
        name="tags"
        register={register}
        error={errors.tags}
      />

      <div className="grid sm:grid-cols-2 gap-x-4">
        <Field
          label="Live URL"
          name="liveUrl"
          register={register}
          error={errors.liveUrl}
        />
        <Field
          label="Source URL"
          name="sourceUrl"
          register={register}
          error={errors.sourceUrl}
        />
      </div>

      <Controller
        name="coverImage"
        control={control}
        render={({ field }) => (
          <ImageUploadField
            label="Cover Image"
            value={field.value}
            onChange={field.onChange}
            error={errors.coverImage}
          />
        )}
      />

      <label className="flex items-center gap-3 mb-8 cursor-pointer select-none">
        <input
          type="checkbox"
          {...register("featured")}
          className="w-4 h-4 accent-accent cursor-pointer"
        />
        <span className="text-sm">Mark as featured</span>
      </label>

      <AnimatePresence>
        {serverError && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-sm text-error mb-4"
          >
            {serverError}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={saving}
          className="px-6 py-3 rounded-full bg-accent text-bg-base font-semibold text-sm transition-opacity disabled:opacity-70 cursor-pointer disabled:cursor-not-allowed"
        >
          {saving ? "Saving..." : isEdit ? "Update Project" : "Create Project"}
        </motion.button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 rounded-full border border-border text-sm font-medium transition-colors hover:bg-bg-base cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </motion.form>
  );
}
