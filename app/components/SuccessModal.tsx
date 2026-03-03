"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export default function SuccessModal({
  isOpen,
  onClose,
  title = "Message Sent Successfully",
  message = "Thank you for reaching out. Our team will get back to you within 24 hours to discuss your event.",
}: SuccessModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            aria-hidden
          />
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 overflow-y-auto">
            <div className="min-h-[min(100vh,400px)] flex items-center justify-center py-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="pointer-events-auto w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#0B1C3D] shadow-2xl shadow-black/50 backdrop-blur-xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="success-modal-title"
              >
                <div className="p-6 sm:p-10 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C5A028] shadow-lg shadow-[#D4AF37]/30"
                  >
                    <svg
                      className="h-8 w-8 sm:h-10 sm:w-10 text-[#0B1C3D]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <h2
                    id="success-modal-title"
                    className="font-display mt-5 sm:mt-6 text-xl font-bold text-white sm:text-3xl"
                  >
                    {title}
                  </h2>
                  <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-300 leading-relaxed px-1">
                    {message}
                  </p>
                  <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center justify-center rounded-full border-2 border-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#D4AF37]/10 min-h-[44px]"
                    >
                      Close
                    </button>
                    <Link
                      href="/"
                      className="gold-gradient inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold text-[#0B1C3D] shadow-lg transition-all hover:scale-105 min-h-[44px]"
                      onClick={onClose}
                    >
                      Back to Home
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
