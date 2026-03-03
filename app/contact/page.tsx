import type { Metadata } from "next";
import Contact from "../components/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Event Blink – Book Your Event",
  description:
    "Get in touch with Event Blink. Tell us about your event and we'll help you create something unforgettable. Contact form, map, and social links.",
  openGraph: {
    title: "Contact Event Blink | Book Your Event",
    description: "Get in touch for your next celebration.",
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="h-24 shrink-0" aria-hidden />
      <Contact />
    </>
  );
}
