/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ClosingStripProps {
  onThumbnailClick?: (index: number) => void;
}

export const ClosingStrip: React.FC<ClosingStripProps> = () => {
  const [activeThumb, setActiveThumb] = useState<number | null>(null);

  // 10 small square thumbnails (~34-36px), treated as small notes of color and material
  const thumbnails = [
    { src: '/src/assets/images/hero_architecture_lugano_1796033839161.jpg', note: 'Castagnola — Villa Lago' },
    { src: '/src/assets/images/surveyor_instrument_site_1796033839681.jpg', note: 'Paradiso — Rilievo TS16' },
    { src: '/src/assets/images/renovated_ticino_residence_1796033840410.jpg', note: 'Collina d’Oro — Pietra & Calce' },
    { src: '/src/assets/images/interior_renovation_oak_1796033842265.jpg', note: 'Riva Caccia — Interni' },
    { src: '/src/assets/images/dominant_lake_villa_facade_1796033841745.jpg', note: 'Castagnola — Facciata' },
    { src: '/src/assets/images/hero_architecture_lugano_1796033839161.jpg', note: 'Castagnola — Terrazza' },
    { src: '/src/assets/images/surveyor_instrument_site_1796033839681.jpg', note: 'San Salvatore — Monitoraggio' },
    { src: '/src/assets/images/renovated_ticino_residence_1796033840410.jpg', note: 'Montagnola — Mappale 891' },
    { src: '/src/assets/images/interior_renovation_oak_1796033842265.jpg', note: 'Lugano Centro — Riconversione' },
    { src: '/src/assets/images/dominant_lake_villa_facade_1796033841745.jpg', note: 'Lugano — Lago Ceresio' },
  ];

  return (
    <section className="w-full max-w-[960px] mx-auto px-6 sm:px-8">
      {/* Generous isolation: at least 80px white above and below */}
      <div className="pt-20 md:pt-28 pb-10 text-center">
        {/* Signature wide-tracked centered section label */}
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          GEOMETRIA · TERRITORIO · LUGANO
        </span>
      </div>

      {/* Horizontal row of 10 small square thumbnails (~34-36px), centered on desktop, scrollable on mobile */}
      <div className="pb-20 md:pb-28">
        <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto py-2 no-scrollbar">
          {thumbnails.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveThumb(activeThumb === index ? null : index)}
              className="relative shrink-0 cursor-pointer group"
              title={item.note}
              aria-label={item.note}
              aria-pressed={activeThumb === index}
            >
              <img
                src={item.src}
                alt={item.note}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-8 h-8 sm:w-9 sm:h-9 object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300 ease-editorial group-hover:scale-110"
              />
            </button>
          ))}
        </div>

        {/* Micro note on click */}
        <AnimatePresence>
          {activeThumb !== null && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.2 }}
              className="mt-3 text-center text-[12px] font-mono text-[#6b6757]"
            >
              archivio frammento #{activeThumb + 1}: {thumbnails[activeThumb].note}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
