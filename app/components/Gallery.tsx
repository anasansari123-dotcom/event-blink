"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80", alt: "Birthday decoration" },
  { src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&q=80", alt: "Stage lighting" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", alt: "Award ceremony" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80", alt: "Anniversary dinner" },
  { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80", alt: "Corporate event" },
  { src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80", alt: "Crowd celebration" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-[#0B1C3D] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Our <span className="gold-gradient-text">Gallery</span>
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg text-gray-400 px-1">
            A glimpse into the memorable moments we have created for our clients.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-[#0B1C3D]/0 group-hover:bg-[#0B1C3D]/30 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-medium">{item.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
