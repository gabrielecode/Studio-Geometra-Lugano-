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
      {/* Full-width background image stage */}
      <div className="relative w-full min-h-[70vh] sm:min-h-[78vh] flex items-end overflow-hidden bg-[#2c2b26]">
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

        {/* Measured editorial contrast scrim for guaranteed WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2c2b26]/85 via-[#2c2b26]/40 to-[#2c2b26]/15"
        />

        {/* Foreground Typography aligned to the 960px editorial canvas */}
        <div className="relative z-10 w-full max-w-[960px] mx-auto px-6 sm:px-8 pt-24 pb-12 sm:pb-16 md:pb-20 text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-[680px]"
          >
            <span className="block text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-[#fcfdfd]/85 font-semibold mb-3">
              Lugano · Canton Ticino · Rilievi e Pratiche Edilizie
            </span>

            <h1 className="text-[42px] sm:text-[58px] md:text-[68px] font-bold text-[#fcfdfd] leading-[1.02] tracking-[-0.02em] text-balance">
              Geometra Solari
            </h1>

            <p className="mt-4 text-[17px] sm:text-[21px] text-[#fcfdfd]/95 font-normal leading-[1.45] max-w-[46ch]">
              Dalla precisione millimetrica del rilievo alla certezza del permesso di costruire nel Luganese.
            </p>

            {/* Plain text link actions (zero buttons, editorial underline) */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
              <button
                type="button"
                onClick={onContactClick}
                className="text-left text-[15px] font-medium text-[#fcfdfd] hover:text-[#a8c5e5] transition-colors duration-200 cursor-pointer link-editorial w-fit"
              >
                richiedi una consulenza preliminare →
              </button>

              <button
                type="button"
                onClick={onExploreCad}
                className="text-left text-[13px] font-normal text-[#fcfdfd]/80 hover:text-[#fcfdfd] transition-colors duration-200 cursor-pointer w-fit"
              >
                esplora il rilievo cad vs realtà ↓
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial caption & studio introduction beneath the full-width frame */}
      <div className="w-full max-w-[960px] mx-auto px-6 sm:px-8 pt-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline border-b border-[#c0c2c1]/35 pb-8">
          <div className="md:col-span-5 text-[11px] sm:text-[12px] text-[#6b6757] font-normal tracking-[0.02em] text-left">
            fig. 01 — Ristrutturazione con ampliamento volumetrico su terreno scosceso, Castagnola (Lugano), 2025. Rilievo laser scanner 3D e allestimento domanda di costruzione.
          </div>

          <div className="md:col-span-7 text-left">
            <p className="text-[15px] text-[#2c2b26] leading-[1.7] max-w-[60ch]">
              Accompagniamo proprietari privati e imprese nell’intero iter edilizio: rilievi plano-altimetrici con laser scanner 3D, allestimento domande di costruzione secondo la Legge Edilizia cantonale (LE/RLE), perizie estimative e frazionamenti catastali nel distretto di Lugano.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
