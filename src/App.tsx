/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CadInspector } from './components/CadInspector';
import { CollageMosaic } from './components/CollageMosaic';
import { StudioAbout } from './components/StudioAbout';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ServicesSection } from './components/ServicesSection';
import { LuganoRegulationsTool } from './components/LuganoRegulationsTool';
import { ContactSection } from './components/ContactSection';
import { ClosingStrip } from './components/ClosingStrip';
import { Footer } from './components/Footer';

export default function App() {
  const [contactInitialNote, setContactInitialNote] = useState<string>('');

  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartConsultationWithPrefill = (note: string) => {
    setContactInitialNote(note);
    handleScrollTo('contatti');
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#2c2b26] font-sans antialiased selection:bg-[#6a93c1]/20 selection:text-[#2c2b26]">
      {/* Editorial Header (Zone 1: Wordmark & whisper, Zone 2: Mark, Zone 3: Menu trigger) */}
      <Header onNavigate={handleScrollTo} />

      <main className="w-full">
        {/* 1. Hero: Two-column split (media ~55% left, headline and copy ~45% right) */}
        <Hero 
          onContactClick={() => handleScrollTo('contatti')}
          onExploreCad={() => handleScrollTo('cad-inspector')}
        />

        {/* 2. Signature Interactive Component: CadInspector (CAD Survey vs Physical Reality) */}
        <CadInspector />

        {/* 3. Core Gesture: Scattered Asymmetric Collage Mosaic with deliberate 12-col grid breaks */}
        <CollageMosaic />

        {/* 4. Lo Studio & Il Metodo: Narrative & Swiss OTIA Credentials */}
        <StudioAbout />

        {/* 5. Interventi Recenti: Ordered rectangular project archive with inspection modal */}
        <ProjectsGrid />

        {/* 6. Ambiti di Competenza: Editorial service accordion with deliverables & Swiss standards */}
        <ServicesSection />

        {/* 7. Guida Pratica Piani Regolatori nel Luganese & Requisiti Edilizi */}
        <LuganoRegulationsTool onDirectContact={handleStartConsultationWithPrefill} />

        {/* 8. Contatti & Localizzazione a Lugano: Single-line inputs + Vector Map */}
        <ContactSection initialMessage={contactInitialNote} />

        {/* 9. Isolated Centered Wide-Tracked Label & Thumbnail Strip */}
        <ClosingStrip />
      </main>

      {/* 10. Minimalist Editorial Footer with 1px hairline rule */}
      <Footer />
    </div>
  );
}
