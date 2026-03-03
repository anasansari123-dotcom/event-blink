"use client";

import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B1C3D] text-white overflow-x-hidden">
        {children}
      </main>
      <Footer />
    </>
  );
}
