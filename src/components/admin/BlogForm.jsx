"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { blogSchema } from "@/lib/validations/blogSchema";
import { slugify } from "@/lib/slugify";
import ImageUploadField from "./ImageUploadField";
import { createUploadHandler, RichTextEditor } from "../rich-text-editor";

function Field({ label, name, register, error, textarea = false, rows = 4 }) {
  const Component = textarea ? "textarea" : "input";

  return (
    <div className="mb-5">
      <label className="block text-sm font-medium mb-2">{label}</label>
      <Component
        rows={textarea ? rows : undefined}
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

export default function BlogForm({ initialData, postId }) {
  const router = useRouter();
  const isEdit = !!postId;
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(blogSchema),
    defaultValues: initialData || {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      coverImage: "",
      tags: "",
      published: true,
    },
  });

  const titleValue = watch("title");

  useEffect(() => {
    if (!slugTouched) {
      setValue("slug", slugify(titleValue || ""));
    }
  }, [titleValue, slugTouched, setValue]);

  const onSubmit = async (data) => {
    setSaving(true);
    setServerError("");

    const url = isEdit ? `/api/admin/blog/${postId}` : "/api/admin/blog";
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

    router.push("/admin/blog");
    router.refresh();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl w-full p-6 md:p-8 rounded-2xl bg-surface border border-border"
    >
      <h1 className="text-2xl font-bold mb-8">
        {isEdit ? "Edit Post" : "New Post"}
      </h1>

      <Field
        label="Title"
        name="title"
        register={register}
        error={errors.title}
      />

      <div className="mb-5">
        <label className="block text-sm font-medium mb-2">
          Slug{" "}
          <span className="text-xs text-text-secondary">
            (auto-generated, editable)
          </span>
        </label>
        <input
          {...register("slug")}
          onChange={(e) => {
            setSlugTouched(true);
            setValue("slug", e.target.value);
          }}
          className={`w-full px-4 py-3 rounded-xl bg-bg-base border ${
            errors.slug ? "border-error" : "border-border"
          } focus:outline-none focus:border-accent transition-colors font-mono text-sm`}
        />
        <AnimatePresence>
          {errors.slug && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-xs text-error mt-1.5"
            >
              {errors.slug.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <Field
        label="Excerpt"
        name="excerpt"
        register={register}
        error={errors.excerpt}
        textarea
        rows={2}
      />
      {/* <Controller
        name="content"
        control={control}
        render={({ field }) => (
          <RichTextEditor
            value={field.value}
            onChange={field.onChange}
            error={errors.content}
          />
        )}
      /> */}

      {/* <Controller
        name="content"
        control={control}
        render={({ field }) => (
          <TinyMceEditor
            value={field.value}
            onChange={field.onChange}
            error={errors.content}
          />
        )}
      /> */}
      <Controller
        name="content"
        control={control}
        render={({ field }) => (
          <RichTextEditor
            value={field.value}
            onChange={field.onChange}
            apiKey={process.env.NEXT_PUBLIC_TINYMCE_API_KEY}
            uploadHandler={createUploadHandler("/api/admin/upload")}
            error={errors.content}
          />
        )}
      />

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

      <Field
        label="Tags (comma-separated)"
        name="tags"
        register={register}
        error={errors.tags}
      />

      <label className="flex items-center gap-3 mb-8 cursor-pointer select-none">
        <input
          type="checkbox"
          {...register("published")}
          className="w-4 h-4 accent-accent cursor-pointer"
        />
        <span className="text-sm">Published</span>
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
          {saving ? "Saving..." : isEdit ? "Update Post" : "Create Post"}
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
