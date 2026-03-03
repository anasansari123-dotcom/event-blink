"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import GoldParticles from "./GoldParticles";

const HERO_IMAGE = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y }} className="absolute inset-0 h-[120%] w-full -top-[10%]">
          <Image
            src={HERO_IMAGE}
            alt="Luxury event setup"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#0B1C3D]/60 z-[1]" aria-hidden />
      </div>
      <GoldParticles />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:py-24 sm:px-6 lg:px-8 text-center pt-[max(4rem,env(safe-area-inset-top))]">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
        >
          Creating Unforgettable
          <br />
          <span className="gold-gradient-text">Celebrations</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-gray-300 sm:text-xl px-1"
        >
          From Birthday Parties to Award Ceremonies, We Make Every Moment Shine.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <Link
            href="/contact"
            className="gold-gradient inline-flex items-center justify-center rounded-full px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-[#0B1C3D] shadow-lg transition-all hover:scale-105 hover:shadow-xl w-full sm:w-auto min-h-[48px]"
          >
            Book Now
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#D4AF37] px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white transition-all hover:bg-[#D4AF37]/10 w-full sm:w-auto min-h-[48px]"
          >
            Explore Services
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 pb-[env(safe-area-inset-bottom)]"
      >
        <Link href="/services" className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg className="h-6 w-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </Link>
      </motion.div>
    </section>
  );
}
