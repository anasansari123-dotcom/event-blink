"use client";

import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Birthday Parties",
  "Anniversary Celebrations",
  "Award Ceremonies",
  "Corporate Events",
  "Wedding Planning",
  "Private Parties",
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1C3D] border-t border-white/10 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/logo-removebg-preview.png"
                alt="Event Blink - We Drive Your Event"
                width={140}
                height={48}
                className="h-10 w-28 object-contain object-left sm:h-12 sm:w-36"
              />
            </Link>
            <p className="mt-2 text-sm text-gray-400">We Drive Your Event</p>
            <p className="mt-3 sm:mt-4 text-sm text-gray-400">
              Premium event organizing for unforgettable celebrations.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm sm:text-base">Quick Links</h4>
            <ul className="mt-3 sm:mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-[#D4AF37] transition-colors text-sm sm:text-base py-1 block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm sm:text-base">Services</h4>
            <ul className="mt-3 sm:mt-4 space-y-2 text-sm sm:text-base text-gray-400">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm sm:text-base">Contact</h4>
            <ul className="mt-3 sm:mt-4 space-y-1.5 text-gray-400 text-xs sm:text-sm break-words">
              <li>contact@eventblink.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Event Avenue, Suite 100</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-white/10 pt-6 sm:pt-8 text-center">
          <p className="text-xs sm:text-sm text-gray-500">
            © 2026 Event Blink. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
