"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ABOUT_IMAGE = "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80";

export default function About() {
  return (
    <section id="about" className="relative bg-[#0a1628] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-xl sm:rounded-2xl"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={ABOUT_IMAGE}
                alt="Luxury event decor by Event Blink"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border-2 border-[#D4AF37]/30 rounded-2xl pointer-events-none" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
              About <span className="gold-gradient-text">Event Blink</span>
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-relaxed text-gray-400">
              Event Blink is a premium event organizing company dedicated to delivering elegance and perfection at every celebration. With a passion for creating unforgettable experiences, we transform your vision into reality—from intimate gatherings to grand award ceremonies.
            </p>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-gray-400">
              Our team of experienced professionals handles every detail: venue selection, decor, catering, entertainment, and logistics. We believe that every event deserves to shine, and we are committed to making your special moments extraordinary.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
              <span className="rounded-full bg-[#D4AF37]/20 px-4 py-2 text-sm font-medium text-[#D4AF37]">
                Premium Quality
              </span>
              <span className="rounded-full bg-[#D4AF37]/20 px-4 py-2 text-sm font-medium text-[#D4AF37]">
                Full-Service Planning
              </span>
              <span className="rounded-full bg-[#D4AF37]/20 px-4 py-2 text-sm font-medium text-[#D4AF37]">
                Bespoke Experiences
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
