"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, Loader2 } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Simulate API call — connect to EmailJS, Resend, or Formspree later
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form data:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-coffee-dark mb-1.5">
          Your Name
        </label>
        <input
          id="name"
          {...register("name", { required: "Name is required" })}
          placeholder="John Doe"
          className="w-full px-4 py-3 rounded-xl border border-foam bg-warm-white text-coffee-dark placeholder:text-coffee-mid/40 focus:outline-none focus:ring-2 focus:ring-caramel/40 focus:border-caramel transition-all duration-200 text-sm"
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-coffee-dark mb-1.5">
          Your Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          placeholder="john@example.com"
          className="w-full px-4 py-3 rounded-xl border border-foam bg-warm-white text-coffee-dark placeholder:text-coffee-mid/40 focus:outline-none focus:ring-2 focus:ring-caramel/40 focus:border-caramel transition-all duration-200 text-sm"
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-coffee-dark mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message", {
            required: "Message is required",
            minLength: { value: 10, message: "Message must be at least 10 characters" },
          })}
          placeholder="Tell us what's on your mind..."
          className="w-full px-4 py-3 rounded-xl border border-foam bg-warm-white text-coffee-dark placeholder:text-coffee-mid/40 focus:outline-none focus:ring-2 focus:ring-caramel/40 focus:border-caramel transition-all duration-200 text-sm resize-none"
        />
        {errors.message && (
          <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 bg-caramel hover:bg-caramel/90 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-caramel/15"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : submitted ? (
          <>
            <CheckCircle className="w-4 h-4" />
            Message Sent!
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </motion.form>
  );
}
