/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, PROJECTS } from '../data/studioData';

export const ProjectsGrid: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('tutti');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filters = [
    { id: 'tutti', label: 'tutti gli interventi' },
    { id: 'residenziale', label: 'residenziale' },
    { id: 'commerciale', label: 'commerciale' },
    { id: 'topografia', label: 'topografia & laser' },
    { id: 'catasto', label: 'catasto & frazionamenti' }
  ];

  const filteredProjects = selectedFilter === 'tutti'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <section id="progetti" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Signature Section Label */}
      <div className="text-center mb-12">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          INTERVENTI RECENTI · ARCHIVIO PROGETTI
        </span>
        <p className="mt-2 text-[12px] sm:text-[13px] text-[#807c6b] max-w-[50ch] mx-auto">
          Rilievi eseguiti, pratiche autorizzate e cantieri seguiti nel Luganese per proprietari privati e imprese.
        </p>

        {/* Clean Filter Controls (Unboxed text buttons, no pill enclosures) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px]">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedFilter(f.id)}
              className={`cursor-pointer transition-colors duration-200 lowercase ${
                selectedFilter === f.id
                  ? 'text-[#2c2b26] font-semibold border-b border-[#2c2b26]'
                  : 'text-[#807c6b] hover:text-[#2c2b26]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Ordered Rectangular Project Cards (No borders, no shadow, no radius) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.4, 0, 0.2, 1] }}
            className="group flex flex-col cursor-pointer text-left"
            onClick={() => setActiveProject(project)}
          >
            {/* Bare Rectangle Image on White */}
            <div className="overflow-hidden bg-[#fcfdfd] relative">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-[16/10] object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
              />
              <div className="absolute top-3 right-3 text-[10px] font-mono text-[#2c2b26] bg-[#ffffff]/90 px-2 py-0.5 tracking-wider uppercase">
                {project.year}
              </div>
            </div>

            {/* Content & Metadata (Clean unboxed text, typographic separators) */}
            <div className="mt-3 flex items-baseline justify-between text-[11px] text-[#807c6b]">
              <span>{project.location}</span>
              <span className="font-mono">{project.mappale}</span>
            </div>

            <h3 className="mt-1 text-[17px] sm:text-[18px] font-bold text-[#2c2b26] leading-snug group-hover:text-[#6a93c1] transition-colors duration-200">
              {project.title}
            </h3>

            <p className="mt-1.5 text-[13px] text-[#807c6b] line-clamp-2 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-3 flex items-center gap-2 text-[12px] font-medium text-[#2c2b26] group-hover:text-[#6a93c1] transition-colors">
              <span>esamina dettagli tecnici</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Lightbox / Modal for Project Technical Deep-Dive */}
      <AnimatePresence>
        {activeProject && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2c2b26]/50 backdrop-blur-[2px]"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[760px] max-h-[90vh] overflow-y-auto bg-[#ffffff] p-6 sm:p-10 text-left"
            >
              {/* Top Bar inside modal */}
              <div className="flex items-start justify-between border-b border-[#c0c2c1]/40 pb-4">
                <div>
                  <span className="text-[11px] uppercase font-semibold text-[#807c6b] tracking-[0.15em] block">
                    SCHEDA TECNICA · {activeProject.category.toUpperCase()}
                  </span>
                  <h2 className="text-[20px] sm:text-[24px] font-bold text-[#2c2b26] mt-1">
                    {activeProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="text-[20px] leading-none text-[#2c2b26] hover:text-[#6a93c1] transition-colors p-1 cursor-pointer"
                  aria-label="Chiudi finestra modale"
                >
                  ✕
                </button>
              </div>

              {/* Modal Image */}
              <div className="mt-6 overflow-hidden bg-[#fcfdfd]">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[16/9] object-cover"
                />
              </div>

              {/* Technical Specifications Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#c0c2c1]/40 text-[12px]">
                <div>
                  <span className="text-[#807c6b] block text-[11px]">Ubicazione</span>
                  <span className="font-semibold text-[#2c2b26]">{activeProject.location}</span>
                </div>
                <div>
                  <span className="text-[#807c6b] block text-[11px]">Mappale RF</span>
                  <span className="font-mono text-[#2c2b26]">{activeProject.mappale}</span>
                </div>
                <div>
                  <span className="text-[#807c6b] block text-[11px]">Superficie fondo</span>
                  <span className="font-mono text-[#2c2b26]">{activeProject.superficie}</span>
                </div>
                <div>
                  <span className="text-[#807c6b] block text-[11px]">Anno collaudo</span>
                  <span className="font-mono text-[#2c2b26]">{activeProject.year}</span>
                </div>
              </div>

              {/* Detailed Narrative */}
              <div className="mt-6 space-y-3 text-[14px] text-[#2c2b26] leading-relaxed">
                <p>{activeProject.description}</p>
                <div className="pt-2 text-[13px] text-[#807c6b] space-y-1.5 bg-[#fcfdfd] p-4 border border-[#c0c2c1]/30">
                  <p><strong className="text-[#2c2b26]">Procedura edilizia:</strong> {activeProject.procedura}</p>
                  <p><strong className="text-[#2c2b26]">Strumentazione utilizzata:</strong> {activeProject.strumento}</p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="text-[14px] font-medium text-[#2c2b26] hover:text-[#6a93c1] transition-colors"
                >
                  chiudi scheda [esc] ←
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
