"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SuccessModal from "./SuccessModal";

const EVENT_TYPES = [
  "Birthday Party",
  "Anniversary",
  "Award Ceremony",
  "Corporate Event",
  "Wedding",
  "Private Party",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s\-+()]*$/;

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  eventType?: string;
  message?: string;
}

function validateForm(data: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) {
    errors.name = "Name is required.";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (data.phone.trim() && !PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!data.eventType) {
    errors.eventType = "Please select an event type.";
  }
  if (data.message.trim() && data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  return errors;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  message: "",
};

export default function Contact() {
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validateForm(formState);
    if (fieldErrors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: fieldErrors[field as keyof FormErrors] }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, eventType: true, message: true });
    const newErrors = validateForm(formState);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    // Simulate API call; replace with your backend
    await new Promise((r) => setTimeout(r, 800));
    setIsSubmitting(false);
    setFormState(initialFormState);
    setTouched({});
    setShowSuccessModal(true);
  };

  const inputBase =
    "mt-2 w-full rounded-lg border bg-white/5 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-0 focus:ring-offset-transparent";
  const inputError = "border-red-500/60 focus:border-red-500 focus:ring-red-500/50";
  const inputNormal = "border-white/20 focus:border-[#D4AF37]";

  return (
    <>
      <section id="contact" className="relative bg-[#0a1628] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
              Get In <span className="gold-gradient-text">Touch</span>
            </h2>
            <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg text-gray-400 px-1">
              Tell us about your event and we&apos;ll help you create something unforgettable.
            </p>
          </motion.div>

          <div className="mt-10 sm:mt-16 grid gap-8 lg:gap-12 lg:grid-cols-2">
            <motion.form
              noValidate
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-white/10 bg-[#0B1C3D]/60 p-6 sm:p-8 backdrop-blur-sm"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                  Name <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  onBlur={() => handleBlur("name")}
                  className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                  placeholder="Your full name"
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-amber-400/90" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                  Email <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-amber-400/90" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  onBlur={() => handleBlur("phone")}
                  className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                  placeholder="+1 (555) 000-0000"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-sm text-amber-400/90" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-gray-300">
                  Event Type <span className="text-[#D4AF37]">*</span>
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formState.eventType}
                  onChange={handleChange}
                  onBlur={() => handleBlur("eventType")}
                  className={`${inputBase} ${errors.eventType ? inputError : inputNormal}`}
                >
                  <option value="">Select event type</option>
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#0B1C3D] text-white">
                      {type}
                    </option>
                  ))}
                </select>
                {errors.eventType && (
                  <p className="mt-1.5 text-sm text-amber-400/90" role="alert">
                    {errors.eventType}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  onBlur={() => handleBlur("message")}
                  className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
                  placeholder="Tell us about your event, date, and vision..."
                />
                {errors.message && (
                  <p className="mt-1.5 text-sm text-amber-400/90" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="gold-gradient w-full rounded-full py-3.5 sm:py-4 text-base font-semibold text-[#0B1C3D] transition-all hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 min-h-[48px] touch-manipulation"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <iframe
                  title="Event Blink Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133373889!2d-73.987319684286!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full sm:h-64 lg:h-80 min-h-[220px]"
                />
              </div>
              <div className="flex justify-center gap-6">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition hover:bg-[#D4AF37]/20"
                  aria-label="Facebook"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition hover:bg-[#D4AF37]/20"
                  aria-label="Instagram"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.766 6.98 6.96C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.96.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition hover:bg-[#D4AF37]/20"
                  aria-label="Twitter"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 p-3 text-[#D4AF37] transition hover:bg-[#D4AF37]/20"
                  aria-label="LinkedIn"
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
              <div className="text-gray-400">
                <p className="font-medium text-white">Event Blink</p>
                <p className="mt-1">We Drive Your Event</p>
                <p className="mt-2">contact@eventblink.com</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Message Sent Successfully"
        message="Thank you for reaching out. Our team will get back to you within 24 hours to discuss your event."
      />
    </>
  );
}
