/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full max-w-[960px] mx-auto px-6 sm:px-8 pb-12">
      {/* Single 1px #c0c2c1 divider separating strip from footer */}
      <div className="w-full h-[1px] bg-[#c0c2c1]/40 mb-8" />

      {/* Minimal footer content: Left-aligned row of taupe text links and copyright */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 text-left text-[13px] text-[#6b6757]">
        {/* Left: Copyright & Official credentials */}
        <div className="space-y-1">
          <p className="text-[#2c2b26] font-medium">
            © 2026 Studio Geometra Solari — Lugano
          </p>
          <p className="text-[12px]">
            Membro OTIA n. 0000 · Iscritto all’Albo Geometri del Cantone Ticino
          </p>
          <p className="text-[12px]">
            Sito dimostrativo: nome, recapiti, iscrizioni e dati sono fittizi.
          </p>
        </div>

        {/* Right: Small taupe text links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
          <button
            type="button"
            onClick={() => scrollTo('studio')}
            className="hover:text-[#2c2b26] transition-colors cursor-pointer"
          >
            lo studio
          </button>
          <button
            type="button"
            onClick={() => scrollTo('cad-inspector')}
            className="hover:text-[#2c2b26] transition-colors cursor-pointer"
          >
            tavolo cad
          </button>
          <button
            type="button"
            onClick={() => scrollTo('progetti')}
            className="hover:text-[#2c2b26] transition-colors cursor-pointer"
          >
            interventi
          </button>
          <button
            type="button"
            onClick={() => scrollTo('servizi')}
            className="hover:text-[#2c2b26] transition-colors cursor-pointer"
          >
            servizi
          </button>
          <button
            type="button"
            onClick={() => scrollTo('normative')}
            className="hover:text-[#2c2b26] transition-colors cursor-pointer"
          >
            piani regolatori
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contatti')}
            className="hover:text-[#2c2b26] transition-colors cursor-pointer"
          >
            contatti
          </button>
        </div>
      </div>
    </footer>
  );
};
