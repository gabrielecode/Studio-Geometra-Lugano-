/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavigate?: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: '01. tavolo cad interattivo', id: 'cad-inspector' },
    { label: '02. composizione & rilievi', id: 'collage' },
    { label: '03. lo studio & il metodo', id: 'studio' },
    { label: '04. interventi selezionati', id: 'progetti' },
    { label: '05. ambiti di competenza', id: 'servizi' },
    { label: '06. requisiti e regolamenti lugano', id: 'normative' },
    { label: '07. contatti & localizzazione', id: 'contatti' }
  ];

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleLinkClick = (id: string) => {
    setIsMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="relative w-full max-w-[960px] mx-auto pt-8 pb-8 md:pt-12 md:pb-12 min-h-[120px] flex items-baseline justify-between z-40 px-6 sm:px-8">
      {/* Zone 1: Wordmark & Whisper Descriptor */}
      <div className="flex flex-col text-left">
        <a
          href="#"
          className="group block select-none"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="text-[26px] sm:text-[28px] font-bold text-[#2c2b26] leading-[1.05] tracking-[-0.01em] lowercase">
            studio
          </div>
          <div className="text-[22px] sm:text-[24px] font-bold text-[#2c2b26] leading-[1.05] tracking-[-0.01em] lowercase">
            geometra solari
          </div>
        </a>
        <div className="mt-2 text-[11px] text-[#6b6757] font-normal tracking-[0.08em] lowercase max-w-[280px] sm:max-w-none">
          rilievi di precisione, pratiche edilizie, perizie estimative, direzione lavori — lugano
        </div>
      </div>

      {/* Zone 2: Centered Circular Mark */}
      <div className="hidden sm:flex items-center justify-center self-center">
        <div
          className="w-12 h-12 rounded-full bg-[#2c2b26] flex items-center justify-center transition-transform duration-500 ease-editorial hover:scale-[1.04]"
          title="Studio Geometra Solari — Lugano (OTIA)"
        >
          <span className="text-[#fcfdfd] text-base font-medium tracking-tight select-none">
            S
          </span>
        </div>
      </div>

      {/* Zone 3: Navigation / Menu Trigger */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="group flex items-center gap-1.5 text-[17px] sm:text-[18px] font-medium text-[#2c2b26] lowercase transition-colors duration-200 hover:text-[#6a93c1] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#6a93c1] cursor-pointer"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
        >
          <span>menu</span>
          <motion.span
            animate={{ rotate: isMenuOpen ? 45 : 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="inline-block text-[18px] leading-none"
          >
            +
          </motion.span>
        </button>
      </div>

      {/* Full-width editorial white overlay menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            className="absolute top-full left-0 right-0 w-full bg-[#ffffff] border-b border-[#c0c2c1]/40 py-10 px-6 sm:px-12 z-50 shadow-none"
          >
            <div className="max-w-[800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-8 flex flex-col space-y-4">
                <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6b6757] uppercase">
                  indice sezioni
                </span>
                <nav className="flex flex-col space-y-3">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      className="text-left text-[20px] sm:text-[22px] font-semibold text-[#2c2b26] lowercase hover:text-[#6a93c1] transition-colors duration-200 cursor-pointer w-fit"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="md:col-span-4 flex flex-col space-y-4 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#c0c2c1]/30 md:pl-8 text-left">
                <span className="text-[12px] font-semibold tracking-[0.22em] text-[#6b6757] uppercase">
                  recapiti studio
                </span>
                <div className="text-[13px] text-[#6b6757] leading-relaxed space-y-1">
                  <p className="font-medium text-[#2c2b26]">Studio Geometra Solari</p>
                  <p>Via Pretorio 14, 6900 Lugano</p>
                  <p>Distretto di Lugano, Canton Ticino</p>
                  <p className="pt-2 text-[#2c2b26]">+41 91 000 00 00</p>
                  <p>info@esempio.ch</p>
                  <p className="pt-2 text-[12px]">Iscrizione OTIA n. 0000 · Albo Geometri Ticino</p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('contatti')}
                    className="text-[14px] text-[#2c2b26] hover:text-[#6a93c1] font-medium transition-colors cursor-pointer"
                  >
                    richiedi sopralluogo →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
