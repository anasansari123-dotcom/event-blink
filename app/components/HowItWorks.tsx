"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Consult",
    description: "Share your vision, date, and preferences. We listen and align with your goals.",
  },
  {
    number: "02",
    title: "Plan",
    description: "We design a tailored proposal: venue, theme, catering, and every detail.",
  },
  {
    number: "03",
    title: "Execute",
    description: "Our team handles setup, coordination, and on-the-day management seamlessly.",
  },
  {
    number: "04",
    title: "Celebrate",
    description: "You enjoy your event while we ensure everything runs flawlessly.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-[#0a1628] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            How It <span className="gold-gradient-text">Works</span>
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg text-gray-400 px-1">
            From first call to last dance—we make the process simple and stress-free.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="absolute left-1/2 top-10 sm:top-12 hidden h-0.5 w-full bg-gradient-to-r from-[#D4AF37]/40 to-transparent lg:block" aria-hidden />
              )}
              <div className="relative z-10 mx-auto flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[#D4AF37]/50 bg-[#0B1C3D] font-display text-xl sm:text-2xl font-bold text-[#D4AF37]">
                {step.number}
              </div>
              <h3 className="mt-4 sm:mt-6 font-display text-lg sm:text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-14 text-center"
        >
          <Link
            href="/contact"
            className="gold-gradient inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold text-[#0B1C3D] shadow-lg transition-all hover:scale-105 min-h-[48px]"
          >
            Start Planning
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
