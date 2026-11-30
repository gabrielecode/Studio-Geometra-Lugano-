/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface HeroProps {
  onContactClick?: () => void;
  onExploreCad?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick, onExploreCad }) => {
  return (
    <section className="w-full pb-16 md:pb-24">
      {/* Full-width background image stage, vertically & horizontally centered */}
      <div className="relative w-full min-h-[72vh] sm:min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#fcfdfd] px-6 sm:px-8">
        {/* Full-bleed architectural background image */}
        <motion.img
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          src="/src/assets/images/hero_architecture_lugano_1796033839161.jpg"
          alt="Ristrutturazione e ampliamento villa sul Lago di Lugano con rilievo topografico di precisione"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Centered text block with 30% dark overlay strictly on the text area */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 max-w-[760px] w-fit mx-auto bg-[#2c2b26]/30 px-7 py-8 sm:px-14 sm:py-12 text-center"
        >
          <span className="block text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-[#fcfdfd]/90 font-semibold mb-3">
            Lugano · Canton Ticino · Rilievi e Pratiche Edilizie
          </span>

          <h1 className="text-[48px] sm:text-[68px] md:text-[84px] font-bold text-[#ffffff] leading-[1.02] tracking-[-0.02em] text-balance">
            Geometra Solari
          </h1>

          <p className="mt-4 mx-auto text-[16px] sm:text-[20px] text-[#fcfdfd]/95 font-normal leading-[1.5] max-w-[44ch]">
            Dalla precisione millimetrica del rilievo alla certezza del permesso di costruire nel Luganese.
          </p>

          {/* Plain text link actions centered (no buttons) */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
            <button
              type="button"
              onClick={onContactClick}
              className="text-[15px] font-medium text-[#ffffff] hover:text-[#a8c5e5] transition-colors duration-200 cursor-pointer link-editorial"
            >
              richiedi una consulenza preliminare →
            </button>

            <button
              type="button"
              onClick={onExploreCad}
              className="text-[13px] font-normal text-[#fcfdfd]/90 hover:text-[#ffffff] transition-colors duration-200 cursor-pointer"
            >
              esplora il rilievo cad vs realtà ↓
            </button>
          </div>
        </motion.div>
      </div>

      {/* Single-column centered caption & studio note beneath the full-width frame */}
      <div className="w-full max-w-[960px] mx-auto px-6 sm:px-8 pt-5 text-center">
        <p className="text-[12px] sm:text-[13px] text-[#6b6757] font-normal tracking-[0.02em]">
          fig. 01 — Ristrutturazione con ampliamento volumetrico su terreno scosceso, Castagnola (Lugano), 2025. Rilievo laser scanner 3D e allestimento domanda di costruzione.
        </p>
      </div>
    </section>
  );
};
