/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { TopUtilityBar } from './components/TopUtilityBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ServicesSection } from './components/ServicesSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import type { InquiryType, SectionId } from './data/consultingData';

const OBSERVED_SECTIONS: SectionId[] = [
  'home',
  'about',
  'why-choose-us',
  'services',
  'achievements',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedInquiryType, setSelectedInquiryType] = useState<InquiryType>(
    'General Inquiry'
  );

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (inquiryType: InquiryType) => {
      setSelectedInquiryType(inquiryType);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-body">
        <CustomCursor />
        <TopUtilityBar />
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
        <main className="flex-1">
          <HeroSection onNavigate={scrollToSection} />
          <AboutSection />
          <WhyChooseUsSection />
          <ServicesSection onSelectService={handleSelectService} />
          <AchievementsSection />
          <ContactSection
            selectedInquiryType={selectedInquiryType}
            onInquiryTypeChange={setSelectedInquiryType}
          />
        </main>
        <Footer onNavigate={scrollToSection} onSelectService={handleSelectService} />
      </div>
    </MotionConfig>
  );
}
