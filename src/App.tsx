/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from "motion/react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { RealGallerySection } from "./components/RealGallerySection";
import { DecorationsSection } from "./components/DecorationsSection";
import { KitsSection } from "./components/KitsSection";
import { DifferentialsSection } from "./components/DifferentialsSection";
import { ProcessSection } from "./components/ProcessSection";
import { CtaBanner } from "./components/CtaBanner";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F0E8] text-[#49382F]">
        <Header />
        <main>
          <Hero />
          <AboutSection />
          <RealGallerySection />
          <DecorationsSection />
          <KitsSection />
          <DifferentialsSection />
          <ProcessSection />
          <CtaBanner />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
