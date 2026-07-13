import { z } from "zod";

export const siteSettingsSchema = z.object({
    siteName: z.string().min(2, "Site name is required"),
    tagline: z.string().min(2, "Tagline is required"),
    email: z.string().email("Enter a valid email").or(z.literal("")),
    phone: z.string(),
    address: z.string(),
    linkedin: z.string().url("Enter a valid URL").or(z.literal("")),
    github: z.string().url("Enter a valid URL").or(z.literal("")),
    twitter: z.string().url("Enter a valid URL").or(z.literal("")),
    facebook: z.string().url("Enter a valid URL").or(z.literal("")),
    seoDefaultTitle: z.string(),
    seoDefaultDescription: z.string(),
    ogImage: z.string().url("Enter a valid image URL").or(z.literal("")),
    logo: z.string().url("Enter a valid image URL").or(z.literal("")),
});

export const passwordChangeSchema = z
    .object({
        currentPassword: z.string().min(1, "Current password is required"),
        newPassword: z.string().min(8, "New password must be at least 8 characters"),
        confirmPassword: z.string().min(1, "Please confirm your new password"),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });