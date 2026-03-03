import type { Metadata } from "next";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "Testimonials | Event Blink – What Our Clients Say",
  description:
    "Read reviews from corporate directors, wedding clients, and celebration hosts. Event Blink is trusted by hundreds of satisfied clients for their most important events.",
  openGraph: {
    title: "Testimonials | Event Blink – Client Reviews",
    description: "What our clients say about Event Blink.",
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <div className="h-24 shrink-0" aria-hidden />
      <Testimonials />
      <CTA />
    </>
  );
}
