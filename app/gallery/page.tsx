import type { Metadata } from "next";
import Gallery from "../components/Gallery";
import CTA from "../components/CTA";

export const metadata: Metadata = {
  title: "Gallery | Event Blink – Our Event Portfolio",
  description:
    "A glimpse into the memorable moments Event Blink has created: birthday decorations, stage lighting, award ceremonies, anniversary dinners, corporate events, and celebrations.",
  openGraph: {
    title: "Gallery | Event Blink – Event Portfolio",
    description: "Memorable moments we have created for our clients.",
  },
};

export default function GalleryPage() {
  return (
    <>
      <div className="h-24 shrink-0" aria-hidden />
      <Gallery />
      <CTA />
    </>
  );
}
