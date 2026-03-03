"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative bg-[#0B1C3D] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl px-1">
            Let&apos;s Make Your Event <span className="gold-gradient-text">Extraordinary</span>
          </h2>
          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-gray-400 px-1">
            Partner with Event Blink and experience the difference of premium event planning.
          </p>
          <Link
            href="/contact"
            className="gold-gradient mt-8 sm:mt-10 inline-flex items-center justify-center rounded-full px-8 py-3.5 sm:px-10 sm:py-4 text-base sm:text-lg font-semibold text-[#0B1C3D] shadow-lg transition-all hover:scale-105 hover:shadow-xl min-h-[48px]"
          >
            Book Your Event Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
