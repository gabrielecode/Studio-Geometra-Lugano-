/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';

interface CollageMosaicProps {
  onSelectImage?: (title: string, info: string) => void;
}

export const CollageMosaic: React.FC<CollageMosaicProps> = () => {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  return (
    <section id="collage" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Standalone Section Label */}
      <div className="text-center mb-16 md:mb-20">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          COMPOSIZIONE & RILIEVI NEL PAESAGGIO
        </span>
        <p className="mt-2 text-[12px] sm:text-[13px] text-[#6b6757] max-w-[50ch] mx-auto">
          La documentazione del cantiere ticinese: rilievo strumentale, materia edificata e disegno catastale in un’unica visione ordinata.
        </p>
      </div>

      {/* Scattered Asymmetric Collage Mosaic */}
      <div className="relative w-full">
        {/* ROW 1 CLUSTER: Tall Portrait (top-left) + Wide Landscape (top-center, overlapping) + Pull Quote (right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-y-0 items-start">
          {/* 1. Tall portrait image near top-left (~1:1.4 ratio, roughly 1/4 canvas width -> col-span-3) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-3 relative z-10"
            onMouseEnter={() => setActiveItem('portrait')}
            onMouseLeave={() => setActiveItem(null)}
          >
            <div className="overflow-hidden bg-[#fcfdfd]">
              <img
                src="/src/assets/images/surveyor_instrument_site_1796033839681.jpg"
                alt="Stazione totale Leica sul cantiere a Paradiso con vista Monte San Salvatore"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto aspect-[1/1.38] object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
              />
            </div>
            <div className="mt-1.5 text-[12px] text-[#6b6757] tracking-[0.02em]">
              fig. 02 — Stazione totale Leica TS16. Stazionamento caposaldo Paradiso.
            </div>
          </motion.div>

          {/* 2. Wide landscape image at top-center, offset right and overlapping portrait's right edge by 10–20px */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-5 md:-ml-4 relative z-20"
            onMouseEnter={() => setActiveItem('landscape-top')}
            onMouseLeave={() => setActiveItem(null)}
          >
            <div className="overflow-hidden bg-[#fcfdfd]">
              <img
                src="/src/assets/images/renovated_ticino_residence_1796033840410.jpg"
                alt="Residenza contemporanea in pietra naturale e intonaco di calce nel Luganese"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto aspect-[16/9] object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
              />
            </div>
            <div className="mt-1.5 text-[12px] text-[#6b6757] tracking-[0.02em]">
              fig. 03 — Residenza monofamiliare a mezza costa. Frazionamento e perizia estimativa.
            </div>
          </motion.div>

          {/* 3. Pull quote in open space to the right of top images, aligned to their top */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-4 md:pl-8 pt-2 flex flex-col justify-start"
          >
            <blockquote className="font-serif italic text-[17px] sm:text-[18px] text-[#2c2b26] leading-[1.6] max-w-[28ch] text-left transition-colors duration-300 hover:text-[#6a93c1]">
              «Il territorio ticinese non ammette approssimazioni: tra vincoli di Piano Regolatore e pendenze di collina, la precisione del rilievo è la sola garanzia per proteggere l’investimento del committente.»
            </blockquote>
            <div className="mt-3 text-[12px] text-[#6b6757] tracking-[0.02em] font-sans not-italic text-left">
              — Luca Solari, Geometra diplomato federale OTIA Lugano
            </div>
          </motion.div>
        </div>

        {/* Generous intentional vertical negative space */}
        <div className="h-16 md:h-24" />

        {/* ROW 2 CLUSTER: Wide horizontal (mid-left) + Small landscape (mid-right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* 4. One wide horizontal image at mid-left, wider than portrait above it (~col-span-7) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-7 relative z-10"
            onMouseEnter={() => setActiveItem('horizontal-mid')}
            onMouseLeave={() => setActiveItem(null)}
          >
            <div className="overflow-hidden bg-[#fcfdfd]">
              <img
                src="/src/assets/images/interior_renovation_oak_1796033842265.jpg"
                alt="Riqualificazione interna attico a Lugano con parquet in rovere chiaro e vista lago"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto aspect-[16/9] object-cover transition-transform duration-500 ease-editorial hover:scale-[1.02]"
              />
            </div>
            <div className="mt-1.5 text-[12px] text-[#6b6757] tracking-[0.02em]">
              fig. 04 — Ristrutturazione interna residenziale. Rilievo d’interni e procedura di notifica art. 6 RLE.
            </div>
          </motion.div>

          {/* 5. One small landscape image at mid-right, noticeably smaller than its neighbors (~col-span-4, offset-1) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-4 md:col-start-9 relative z-10"
            onMouseEnter={() => setActiveItem('detail-small')}
            onMouseLeave={() => setActiveItem(null)}
          >
            <div className="overflow-hidden bg-[#fcfdfd]">
              {/* Detailed stone & timber craftsmanship photo representation */}
              <img
                src="/src/assets/images/renovated_ticino_residence_1796033840410.jpg"
                alt="Dettaglio muratura in pietra di granito locale e travi a vista"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover object-bottom transition-transform duration-500 ease-editorial hover:scale-[1.02]"
              />
            </div>
            <div className="mt-1.5 text-[12px] text-[#6b6757] tracking-[0.02em]">
              fig. 05 — Particolare muratura a secco risanata e rispetto distanze dai confini.
            </div>
          </motion.div>
        </div>

        {/* Generous intentional vertical negative space */}
        <div className="h-16 md:h-24" />

        {/* ROW 3 CLUSTER: Diagrammatic plan-view low-left (pale & recessive) + Dominant anchor low-right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end">
          {/* 6. One small plan-view or diagrammatic image low-left, light and low-contrast (~col-span-4) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-4 relative z-10"
            onMouseEnter={() => setActiveItem('plan-diagram')}
            onMouseLeave={() => setActiveItem(null)}
          >
            <div className="w-full aspect-[4/3] bg-[#fcfdfd] border border-[#c0c2c1]/50 p-4 flex flex-col justify-between overflow-hidden group">
              {/* Architectural CAD Survey Blueprint SVG */}
              <svg viewBox="0 0 320 220" className="w-full h-full opacity-70 group-hover:opacity-95 transition-opacity duration-300">
                {/* Thin grid lines */}
                <line x1="20" y1="20" x2="300" y2="20" stroke="#c0c2c1" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="20" y1="110" x2="300" y2="110" stroke="#c0c2c1" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="20" y1="200" x2="300" y2="200" stroke="#c0c2c1" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="80" y1="10" x2="80" y2="210" stroke="#c0c2c1" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="240" y1="10" x2="240" y2="210" stroke="#c0c2c1" strokeWidth="0.5" strokeDasharray="2 2" />

                {/* Cadastral Lot Boundary */}
                <polygon points="40,190 90,30 270,45 290,180" fill="none" stroke="#6b6757" strokeWidth="1" strokeDasharray="4 2" />

                {/* Architectural Building Walls */}
                <rect x="95" y="60" width="130" height="90" fill="none" stroke="#2c2b26" strokeWidth="1.5" />
                <line x1="95" y1="105" x2="225" y2="105" stroke="#2c2b26" strokeWidth="0.75" />
                <line x1="160" y1="60" x2="160" y2="150" stroke="#2c2b26" strokeWidth="0.75" />

                {/* Dimension marks */}
                <text x="135" y="52" fill="#6b6757" fontSize="7" fontFamily="monospace">14.80 m</text>
                <text x="232" y="110" fill="#6b6757" fontSize="7" fontFamily="monospace">9.60 m</text>
                <text x="50" y="175" fill="#6a93c1" fontSize="7" fontFamily="monospace">RF 1482</text>
                <text x="110" y="90" fill="#2c2b26" fontSize="7" fontFamily="sans-serif">soggiorno</text>
                <text x="175" y="90" fill="#2c2b26" fontSize="7" fontFamily="sans-serif">cucina</text>
                <text x="110" y="135" fill="#6b6757" fontSize="6" fontFamily="sans-serif">h = 2.70 m</text>

                {/* Elevation benchmark pin */}
                <circle cx="95" cy="60" r="2.5" fill="#2c2b26" />
                <text x="70" y="62" fill="#2c2b26" fontSize="7" fontFamily="monospace">+324.50</text>
              </svg>

              <div className="flex items-center justify-between text-[11px] text-[#6b6757] font-mono border-t border-[#c0c2c1]/30 pt-1.5">
                <span>SCALA 1:200</span>
                <span>PIANO REGOLATORE · LUGANO</span>
              </div>
            </div>
            <div className="mt-1.5 text-[12px] text-[#6b6757] tracking-[0.02em]">
              fig. 06 — Rilievo geometrico plano-altimetrico. Disegno d’archivio per domanda di costruzione.
            </div>
          </motion.div>

          {/* 7. Dominant image low-right at roughly double width of small ones — visual anchor (~col-span-8) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
            className="md:col-span-8 relative z-20"
            onMouseEnter={() => setActiveItem('dominant')}
            onMouseLeave={() => setActiveItem(null)}
          >
            <div className="overflow-hidden bg-[#fcfdfd]">
              <img
                src="/src/assets/images/dominant_lake_villa_facade_1796033841745.jpg"
                alt="Facciata villa contemporanea sul lago di Lugano con riflesso delle acque e pietra naturale"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-500 ease-editorial hover:scale-[1.015]"
              />
            </div>
            <div className="mt-1.5 text-[12px] text-[#6b6757] tracking-[0.02em]">
              fig. 07 — Opera compiuta: Villa Castagnola. Monitoraggio geodetico e collaudo finale secondo norme SIA.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
