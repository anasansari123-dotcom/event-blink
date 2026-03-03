import type { Metadata } from "next";
import About from "../components/About";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "About Us | Event Blink – We Drive Your Event",
  description:
    "Event Blink is a premium event organizing company delivering elegance and perfection. Learn about our team, values, and commitment to unforgettable celebrations.",
  openGraph: {
    title: "About Event Blink | Premium Event Organizer",
    description: "Premium event organizing with elegance and perfection.",
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="h-24 shrink-0" aria-hidden />
      <About />
      <CTA />
    </>
  );
}
