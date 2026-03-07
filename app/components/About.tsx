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

        {/* Meet Our Founder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 sm:mt-24 lg:mt-28"
        >
          <div className="text-center mb-12 sm:mb-14">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-[0.2em]">
              The Vision Behind Event Blink
            </p>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl mt-2">
              Meet Our <span className="gold-gradient-text">Founder</span>
            </h2>
            <div className="mx-auto mt-4 w-16 h-0.5 gold-gradient rounded-full" />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative aspect-[3/4] max-h-[520px] overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0B1C3D] shadow-2xl">
                <Image
                  src="/founder.jpeg"
                  alt="Founder of Event Blink"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent pointer-events-none rounded-2xl"
                  aria-hidden
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="order-1 lg:order-2 space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Founder Name
                </h3>
                <p className="mt-1 text-[#D4AF37] font-medium text-sm sm:text-base">
                  Founder &amp; Creative Director
                </p>
              </div>
              <blockquote className="text-lg sm:text-xl text-gray-300 leading-relaxed italic border-l-4 border-[#D4AF37] pl-6 py-2">
                &ldquo;Every celebration deserves to be extraordinary. We don&apos;t just plan events—we create lasting memories that reflect your vision and exceed your expectations.&rdquo;
              </blockquote>
              <p className="text-gray-400 leading-relaxed">
                With a deep passion for elegance and attention to detail, our founder leads the team in delivering seamless, premium experiences—from intimate gatherings to grand celebrations.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="rounded-full bg-[#D4AF37]/15 px-4 py-2 text-sm font-medium text-[#D4AF37] border border-[#D4AF37]/30">
                  Vision &amp; Strategy
                </span>
                <span className="rounded-full bg-[#D4AF37]/15 px-4 py-2 text-sm font-medium text-[#D4AF37] border border-[#D4AF37]/30">
                  Client Relations
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
