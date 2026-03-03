"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const featuredServices = [
  {
    id: "birthday",
    title: "Birthday Parties",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
  },
  {
    id: "wedding",
    title: "Wedding Planning",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
  },
];

export default function HomeServicesTeaser() {
  return (
    <section className="relative bg-[#0B1C3D] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Our <span className="gold-gradient-text">Services</span>
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg text-gray-400 px-1">
            From intimate gatherings to large-scale celebrations, we deliver excellence at every turn.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 sm:grid-cols-3">
          {featuredServices.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0f2744] transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37]/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C3D] via-[#0B1C3D]/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#D4AF37] px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-[#D4AF37]/10 min-h-[48px]"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
