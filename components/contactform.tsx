"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";

interface IFormInput {
  name: string;
  email: string;
  message: string;
}

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    const subject = encodeURIComponent(`Message from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );

    // Opens default email client
    window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative bg-gradient-to-br from-[#17193F] via-[#1b1e4b] to-[#202357] p-8 rounded-3xl shadow-2xl w-full max-w-md border border-[#17193F]/20 scale-95 animate-[fadeIn_0.3s_ease-out_forwards]">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-3xl font-bold text-white mb-6 text-center tracking-wide">
          Contact Me
        </h2>

        {/* Name */}
        <div className="mb-5">
          <input
            {...register("name", {
              required: "Name is required",
              pattern: {
                value: /^[A-Za-z\s]+$/,
                message: "Only letters and spaces allowed",
              },
              validate: (v) => v.trim() !== "" || "Name cannot be empty",
            })}
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-[#17193F] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-1 transition-all shadow-sm"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-5">
          <input
            {...register("email", {
              required: "Email is required",
              validate: (value) => {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailPattern.test(value) || "Invalid email address";
              },
            })}
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-[#17193F] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-1 transition-all shadow-sm"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Message */}
        <div className="mb-6">
          <textarea
            {...register("message", {
              required: "Message is required",
              validate: (v) => v.trim() !== "" || "Message cannot be empty",
            })}
            placeholder="Your Message"
            rows={5}
            className="w-full p-4 rounded-xl bg-[#17193F] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-1 transition-all shadow-sm resize-none"
          />
          {errors.message && (
            <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          disabled={isSubmitting}
          type="submit"
          className={`w-full py-3 rounded-xl font-semibold text-white transition-all transform ${
            isSubmitting
              ? "bg-[#17193F] cursor-not-allowed shadow-inner"
              : "bg-[#17193F] hover:bg-[#1e2152] shadow-lg hover:scale-105"
          }`}
        >
          {isSubmitting ? "Preparing Email..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
