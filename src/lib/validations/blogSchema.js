import { z } from "zod";

export const blogSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    slug: z
        .string()
        .min(3, "Slug must be at least 3 characters")
        .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only"),
    excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
    content: z.string().min(20, "Content must be at least 20 characters"),
    coverImage: z.string().url("Upload a cover image"),
    tags: z.string().min(1, "Add at least one tag (comma-separated)"),
    published: z.boolean(),
});