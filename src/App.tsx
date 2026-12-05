/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { MobileCallButton } from './components/MobileCallButton';

export default function App() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F7F5] text-[#191919] flex flex-col">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <GallerySection />
          <ContactSection selectedService={selectedService} />
        </main>
        <MobileCallButton />
      </div>
    </MotionConfig>
  );
}
