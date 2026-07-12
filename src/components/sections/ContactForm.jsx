"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/lib/validations/contactSchema";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    }),
};

function FormField({ label, name, register, error, type = "text", isTextarea = false, delay }) {
    const Component = isTextarea ? "textarea" : "input";

    return (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={delay}
            variants={fadeUp}
            className="mb-6"
        >
            <label className="block text-sm font-medium text-text-primary mb-2">
                {label}
            </label>
            <Component
                type={type}
                rows={isTextarea ? 5 : undefined}
                {...register(name)}
                className={`w-full px-4 py-3 rounded-xl bg-surface border ${error ? "border-error" : "border-border"
                    } text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-accent transition-colors duration-300 resize-none`}
                placeholder={`Your ${label.toLowerCase()}`}
            />
            <AnimatePresence>
                {error && (
                    <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-error text-xs mt-2"
                    >
                        {error.message}
                    </motion.p>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function ContactForm() {
    const [status, setStatus] = useState("idle"); // idle | loading | success | error

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data) => {
        setStatus("loading");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error();

            setStatus("success");
            reset();
            setTimeout(() => setStatus("idle"), 4000);
        } catch {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4000);
        }
    };

    return (
        <div className="relative p-8 md:p-10 rounded-2xl bg-bg-base border border-border">
            <form onSubmit={handleSubmit(onSubmit)}>
                <FormField label="Name" name="name" register={register} error={errors.name} delay={0} />
                <FormField label="Email" name="email" register={register} error={errors.email} type="email" delay={0.1} />
                <FormField
                    label="Message"
                    name="message"
                    register={register}
                    error={errors.message}
                    isTextarea
                    delay={0.2}
                />

                <motion.button
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    custom={0.3}
                    variants={fadeUp}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={status === "loading"}
                    className="relative w-full py-4 rounded-xl bg-accent text-bg-base font-semibold overflow-hidden disabled:opacity-70 cursor-pointer"
                >
                    <AnimatePresence mode="wait">
                        {status === "loading" ? (
                            <motion.span
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center justify-center gap-2"
                            >
                                <motion.span
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                    className="w-4 h-4 border-2 border-bg-base border-t-transparent rounded-full"
                                />
                                Sending...
                            </motion.span>
                        ) : (
                            <motion.span
                                key="idle"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                Send Message
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </form>

            {/* Success / Error toast overlay */}
            <AnimatePresence>
                {status === "success" && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="absolute -bottom-16 left-0 right-0 mx-auto w-max px-6 py-3 rounded-full bg-success text-bg-base text-sm font-medium shadow-lg"
                    >
                        ✓ Message sent successfully!
                    </motion.div>
                )}
                {status === "error" && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="absolute -bottom-16 left-0 right-0 mx-auto w-max px-6 py-3 rounded-full bg-error text-white text-sm font-medium shadow-lg"
                    >
                        ✕ Something went wrong. Try again.
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}