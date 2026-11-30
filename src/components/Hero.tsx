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
    <section className="w-full max-w-[960px] mx-auto px-6 sm:px-8 pt-4 pb-16 md:pb-24">
      {/* Two-column split: Left media ~55%, Right copy ~45% */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
        {/* Left Media Column (~55% -> 7 cols on 12-col grid) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="md:col-span-7 flex flex-col"
        >
          <div className="relative overflow-hidden bg-[#fcfdfd] group">
            <img
              src="/src/assets/images/hero_architecture_lugano_1796033839161.jpg"
              alt="Ristrutturazione e ampliamento villa sul Lago di Lugano con rilievo topografico di precisione"
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.015]"
            />
          </div>
          <div className="mt-2.5 text-[11px] sm:text-[12px] text-[#807c6b] font-normal tracking-[0.02em]">
            fig. 01 — Ristrutturazione con ampliamento volumetrico su terreno scosceso, Castagnola (Lugano), 2025. Rilievo laser scanner 3D e allestimento domanda di costruzione.
          </div>
        </motion.div>

        {/* Right Copy Column (~45% -> 5 cols on 12-col grid) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
          className="md:col-span-5 flex flex-col md:pt-4 text-left"
        >
          <h1 className="text-[28px] sm:text-[34px] md:text-[36px] font-bold text-[#2c2b26] leading-[1.15] tracking-[-0.01em] text-balance">
            Dalla precisione millimetrica del rilievo alla certezza del permesso di costruire nel Luganese.
          </h1>

          <p className="mt-5 text-[15px] sm:text-[16px] text-[#2c2b26] leading-[1.7] max-w-[55ch]">
            Accompagniamo proprietari privati e imprese nell’intero iter edilizio: rilievi plano-altimetrici con laser scanner 3D, allestimento domande di costruzione secondo la Legge Edilizia cantonale (LE/RLE), perizie estimative conformi agli standard bancari svizzeri e frazionamenti catastali nel distretto di Lugano.
          </p>

          <p className="mt-3 text-[14px] sm:text-[15px] text-[#807c6b] leading-[1.7] max-w-[55ch]">
            Nessuna incertezza sui confini, nessuna sorpresa con gli uffici tecnici comunali. Conoscenza approfondita dei piani regolatori locali dal centro città a Collina d’Oro, Paradiso e Valli.
          </p>

          {/* Plain text link CTA with arrow */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6">
            <button
              type="button"
              onClick={onContactClick}
              className="text-left text-[15px] font-medium text-[#2c2b26] hover:text-[#6a93c1] transition-colors duration-200 cursor-pointer link-editorial w-fit"
            >
              richiedi una consulenza preliminare →
            </button>

            <button
              type="button"
              onClick={onExploreCad}
              className="text-left text-[13px] font-normal text-[#807c6b] hover:text-[#2c2b26] transition-colors duration-200 cursor-pointer w-fit"
            >
              esplora il rilievo cad vs realtà ↓
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
