import { z } from "zod";

export const projectSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    slug: z
        .string()
        .min(3, "Slug must be at least 3 characters")
        .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens only"),
    category: z.string().min(2, "Category is required"),
    description: z.string().min(10, "Short description must be at least 10 characters"),
    fullDescription: z.string().min(20, "Full description must be at least 20 characters"),
    tags: z.string().min(1, "Add at least one tag (comma-separated)"),
    liveUrl: z.string().url("Enter a valid URL").or(z.literal("")),
    sourceUrl: z.string().url("Enter a valid URL").or(z.literal("")),
    coverImage: z.string().url("Upload a cover image"),
    featured: z.boolean(),
});