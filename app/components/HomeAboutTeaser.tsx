"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ABOUT_IMAGE = "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80";

export default function HomeAboutTeaser() {
  return (
    <section className="relative bg-[#0B1C3D] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl">
              <Image
                src={ABOUT_IMAGE}
                alt="Luxury event by Event Blink"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border-2 border-[#D4AF37]/30 rounded-2xl pointer-events-none" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
              About <span className="gold-gradient-text">Event Blink</span>
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-relaxed text-gray-400">
              Event Blink is a premium event organizing company dedicated to delivering elegance and perfection at every celebration. We transform your vision into reality—from intimate gatherings to grand award ceremonies.
            </p>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-gray-400">
              Our experienced team handles every detail: venue selection, decor, catering, entertainment, and logistics. Every event deserves to shine.
            </p>
            <Link
              href="/about"
              className="mt-6 sm:mt-8 inline-flex items-center gap-2 font-semibold text-[#D4AF37] transition-colors hover:text-[#C5A028] py-2"
            >
              Learn more about us
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
