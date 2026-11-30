/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data/studioData';

export const ServicesSection: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="servizi" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Signature Section Label */}
      <div className="text-center mb-16">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          AMBITI DI COMPETENZA & SERVIZI
        </span>
        <p className="mt-2 text-[12px] sm:text-[13px] text-[#6b6757] max-w-[50ch] mx-auto">
          Dalla consulenza preliminare al deposito degli atti cantonali e alla direzione lavori in cantiere.
        </p>
      </div>

      {/* Asymmetric Editorial Stack (No 3 equal cards!) */}
      <div className="space-y-6">
        {SERVICES.map((service, index) => {
          const isExpanded = expandedIndex === index;

          return (
            <div
              key={service.number}
              className="border-b border-[#c0c2c1]/40 pb-6 transition-colors duration-200"
            >
              {/* Header Row */}
              <button
                type="button"
                onClick={() => toggleExpand(index)}
                className="w-full flex items-baseline justify-between text-left py-2 cursor-pointer group"
                aria-expanded={isExpanded}
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-mono text-[14px] text-[#6b6757] font-medium shrink-0">
                    {service.number}.
                  </span>
                  <div className="flex flex-col">
                    <h3 className="text-[18px] sm:text-[21px] font-bold text-[#2c2b26] group-hover:text-[#6a93c1] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-[13px] text-[#6b6757] mt-0.5 font-normal">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                <div className="ml-4 shrink-0 text-[18px] font-mono text-[#6b6757] group-hover:text-[#2c2b26]">
                  {isExpanded ? '—' : '+'}
                </div>
              </button>

              {/* Expandable Technical Detail */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 pl-0 sm:pl-14 grid grid-cols-1 md:grid-cols-12 gap-6 text-left">
                      {/* Description & Benefits (md:col-span-7) */}
                      <div className="md:col-span-7 space-y-3">
                        <p className="text-[14px] sm:text-[15px] text-[#2c2b26] leading-relaxed">
                          {service.description}
                        </p>
                        <div className="pt-2 text-[13px] text-[#6b6757]">
                          <strong className="text-[#2c2b26] font-medium">Vantaggio per il committente:</strong> {service.benefici}
                        </div>
                        <div className="text-[12px] text-[#6b6757] font-mono">
                          Riferimento: {service.normativa}
                        </div>
                      </div>

                      {/* Exact Deliverables (md:col-span-5) */}
                      <div className="md:col-span-5 bg-[#fcfdfd] p-4 border border-[#c0c2c1]/30">
                        <span className="text-[12px] font-semibold tracking-wider text-[#2c2b26] uppercase block mb-2 font-mono">
                          Elaborati forniti al cliente:
                        </span>
                        <ul className="space-y-1.5 text-[13px] text-[#6b6757]">
                          {service.deliverables.map((item, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <span className="text-[#6a93c1] font-mono shrink-0">·</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
