"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  siteSettingsSchema,
  passwordChangeSchema,
} from "@/lib/validations/settingsSchema";
import { Controller } from "react-hook-form";
import ImageUploadField from "./ImageUploadField";

function Field({ label, name, register, error, textarea = false }) {
  const Component = textarea ? "textarea" : "input";

  return (
    <div className="mb-5">
      <label className="block text-sm font-medium mb-2">{label}</label>
      <Component
        rows={textarea ? 3 : undefined}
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

function SiteInfoSection() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({ resolver: zodResolver(siteSettingsSchema) });

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        reset(data.settings);
        setLoading(false);
      });
  }, [reset]);

  const onSubmit = async (data) => {
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  if (loading)
    return <p className="text-text-secondary">Loading settings...</p>;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 md:p-8 rounded-2xl bg-surface border border-border mb-8"
    >
      <h2 className="text-lg font-bold mb-6">Site Information</h2>

      <div className="grid sm:grid-cols-2 gap-x-4">
        <Field
          label="Site Name"
          name="siteName"
          register={register}
          error={errors.siteName}
        />
        <Field
          label="Tagline"
          name="tagline"
          register={register}
          error={errors.tagline}
        />
      </div>

      <Controller
        name="logo"
        control={control}
        render={({ field }) => (
          <ImageUploadField
            label="Logo (optional)"
            value={field.value}
            onChange={field.onChange}
            error={errors.logo}
          />
        )}
      />

      <div className="grid sm:grid-cols-2 gap-x-4">
        <Field
          label="Contact Email"
          name="email"
          register={register}
          error={errors.email}
        />
        <Field
          label="Phone"
          name="phone"
          register={register}
          error={errors.phone}
        />
      </div>

      <Field
        label="Address"
        name="address"
        register={register}
        error={errors.address}
      />

      <h3 className="text-sm font-bold mt-8 mb-4 text-text-secondary uppercase tracking-wide">
        Social Links
      </h3>
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Field
          label="LinkedIn"
          name="linkedin"
          register={register}
          error={errors.linkedin}
        />
        <Field
          label="GitHub"
          name="github"
          register={register}
          error={errors.github}
        />
        <Field
          label="Twitter"
          name="twitter"
          register={register}
          error={errors.twitter}
        />
        <Field
          label="Facebook"
          name="facebook"
          register={register}
          error={errors.facebook}
        />
      </div>

      <h3 className="text-sm font-bold mt-8 mb-4 text-text-secondary uppercase tracking-wide">
        SEO Defaults
      </h3>
      <Field
        label="Default Meta Title"
        name="seoDefaultTitle"
        register={register}
        error={errors.seoDefaultTitle}
      />
      <Field
        label="Default Meta Description"
        name="seoDefaultDescription"
        register={register}
        error={errors.seoDefaultDescription}
        textarea
      />
      <Field
        label="Default OG Image URL"
        name="ogImage"
        register={register}
        error={errors.ogImage}
      />

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={saving}
        className="px-6 py-3 rounded-full bg-accent text-bg-base font-semibold text-sm disabled:opacity-70 cursor-pointer"
      >
        {saving ? "Saving..." : saved ? "Saved ✓" : "Save Changes"}
      </motion.button>
    </form>
  );
}

function PasswordSection() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(passwordChangeSchema) });

  const onSubmit = async (data) => {
    setSaving(true);
    setServerError("");

    const res = await fetch("/api/admin/settings/password", {
      method: "POST",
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

    reset();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 md:p-8 rounded-2xl bg-surface border border-border"
    >
      <h2 className="text-lg font-bold mb-6">Change Password</h2>

      <Field
        label="Current Password"
        name="currentPassword"
        register={register}
        error={errors.currentPassword}
      />
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Field
          label="New Password"
          name="newPassword"
          register={register}
          error={errors.newPassword}
        />
        <Field
          label="Confirm New Password"
          name="confirmPassword"
          register={register}
          error={errors.confirmPassword}
        />
      </div>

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

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={saving}
        className="px-6 py-3 rounded-full bg-accent text-bg-base font-semibold text-sm disabled:opacity-70 cursor-pointer"
      >
        {saving ? "Updating..." : saved ? "Updated ✓" : "Update Password"}
      </motion.button>
    </form>
  );
}

export default function SettingsForm() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Settings</h1>
      <SiteInfoSection />
      <PasswordSection />
    </div>
  );
}
