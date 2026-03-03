import type { Metadata } from "next";
import Services from "../components/Services";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "Our Services | Event Blink – Birthday, Wedding, Corporate Events",
  description:
    "From birthday parties to award ceremonies, corporate events to weddings. Event Blink offers full-service event planning: Birthday Parties, Anniversary, Award Ceremonies, Corporate Events, Wedding Planning, Private Parties.",
  openGraph: {
    title: "Services | Event Blink – Premium Event Planning",
    description: "Full-service event planning for every celebration.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <div className="h-24 shrink-0" aria-hidden />
      <Services />
      <CTA />
    </>
  );
}
