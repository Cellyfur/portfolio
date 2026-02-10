'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import FloatingDoodles from '@/components/FloatingDoodles';
import LoadingScreen from '@/components/LoadingScreen';
import ScrollToTop from '@/components/ScrollToTop';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import Breadcrumbs from '@/components/Breadcrumbs';
import CustomCursor from '@/components/CustomCursor';
import ParticleEffect from '@/components/ParticleEffect';
import SoundEffects from '@/components/SoundEffects';
import EasterEgg from '@/components/EasterEgg';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

export default function Home() {
  const [activeSection, setActiveSection] = useState('about');
  
  // Enable smooth scrolling
  useSmoothScroll();

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'contact':
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <>
      <LoadingScreen />
      <ScrollProgressBar />
      <CustomCursor />
      <ParticleEffect />
      <FloatingDoodles />
      <SoundEffects />
      <EasterEgg />
      <div className="container">
        <Header />
        <Breadcrumbs currentSection={activeSection} />
        <Navigation onSectionChange={setActiveSection} />
        {renderSection()}
      </div>
      <ScrollToTop />
    </>
  );
}
