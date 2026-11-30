/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Project,
  PROJECTS,
  TIMELINE_MILESTONES,
  PROJECT_TYPES,
  MilestoneDefinition
} from '../data/studioData';

export const ProjectsGrid: React.FC = () => {
  const [selectedProjectType, setSelectedProjectType] = useState<string>('tutti_tipi');
  const [activeMilestoneId, setActiveMilestoneId] = useState<string | null>('rilievo');
  const [selectedFilter, setSelectedFilter] = useState<string>('tutti');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const filters = [
    { id: 'tutti', label: 'tutti gli interventi' },
    { id: 'residenziale', label: 'residenziale' },
    { id: 'commerciale', label: 'commerciale' },
    { id: 'topografia', label: 'topografia & laser' },
    { id: 'catasto', label: 'catasto & frazionamenti' }
  ];

  // Active project type config
  const activeTypeConfig = PROJECT_TYPES.find(t => t.id === selectedProjectType) || PROJECT_TYPES[0];
  const activeMilestone: MilestoneDefinition | undefined = TIMELINE_MILESTONES.find(m => m.id === activeMilestoneId);

  // Filter projects by category and optionally by project-type
  const filteredProjects = PROJECTS.filter(project => {
    const matchesCategory = selectedFilter === 'tutti' || project.category === selectedFilter;
    const matchesType = selectedProjectType === 'tutti_tipi' || project.projectType === selectedProjectType;
    return matchesCategory && matchesType;
  });

  return (
    <section id="progetti" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Signature Section Label */}
      <div className="text-center mb-10">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          INTERVENTI RECENTI · ARCHIVIO PROGETTI
        </span>
        <p className="mt-2 text-[13px] text-[#6b6757] max-w-[52ch] mx-auto">
          Rilievi eseguiti, pratiche autorizzate e cantieri seguiti nel Luganese per proprietari privati e imprese.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* PROGETTO-TYPE TIMELINE VISUALIZER (Linear Sequence: Rilievo -> Domanda -> Direzione Lavori) */}
      {/* ========================================================================= */}
      <div className="mb-16 border-t border-b border-[#c0c2c1]/40 py-8 text-left">
        {/* Top Header of the Timeline: Typology Selector & Narrative */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-mono tracking-wider uppercase text-[#6b6757]">
                VISUALIZZATORE ITER PROGETTUALE
              </span>
              <span className="text-[#c0c2c1]">·</span>
              <span className="text-[12px] font-mono text-[#6a93c1]">
                CANTON TICINO (LE/RLE)
              </span>
            </div>
            <h3 className="text-[18px] sm:text-[20px] font-bold text-[#2c2b26] mt-1">
              La sequenza lineare delle milestone: dal rilievo iniziale al collaudo finale
            </h3>
          </div>

          {/* Project-Type Switcher (Unboxed text buttons, no pill enclosures) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
            <span className="text-[#6b6757] font-medium">Tipologia:</span>
            {PROJECT_TYPES.map(pt => (
              <button
                key={pt.id}
                type="button"
                onClick={() => {
                  setSelectedProjectType(pt.id);
                  // Ensure active milestone is relevant to this project type
                  if (!pt.milestoneInEvidenza.includes(activeMilestoneId || '')) {
                    setActiveMilestoneId(pt.milestoneInEvidenza[0] || 'rilievo');
                  }
                }}
                className={`cursor-pointer transition-colors ${
                  selectedProjectType === pt.id
                    ? 'text-[#2c2b26] font-semibold border-b border-[#2c2b26]'
                    : 'text-[#6b6757] hover:text-[#2c2b26]'
                }`}
              >
                {pt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Linear Sequence Track (Hairline connector + milestone nodes) */}
        <div className="relative my-6">
          {/* Continuous Hairline Connector Rule */}
          <div className="absolute top-[17px] left-4 right-4 h-[1px] bg-[#c0c2c1]/50 hidden sm:block pointer-events-none" />

          {/* Sequence Nodes */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative z-10">
            {TIMELINE_MILESTONES.map((milestone) => {
              const isHighlightedForType = activeTypeConfig.milestoneInEvidenza.includes(milestone.id);
              const isSelected = activeMilestoneId === milestone.id;

              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setActiveMilestoneId(milestone.id)}
                  className={`text-left group cursor-pointer transition-all duration-200 p-2 sm:p-0 ${
                    !isHighlightedForType ? 'opacity-40 hover:opacity-75' : 'opacity-100'
                  }`}
                  aria-pressed={isSelected}
                >
                  {/* Node Marker & Number */}
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <div
                      className={`w-[34px] h-[34px] flex items-center justify-center font-mono text-[12px] font-medium transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#2c2b26] text-[#ffffff]'
                          : isHighlightedForType
                            ? 'bg-[#ffffff] text-[#2c2b26] border border-[#2c2b26]'
                            : 'bg-[#ffffff] text-[#6b6757] border border-[#c0c2c1]'
                      }`}
                    >
                      {milestone.number}
                    </div>

                    <div className="hidden sm:block h-[1px] flex-1 bg-[#c0c2c1]/30" />
                  </div>

                  {/* Node Title & Lead Milestone Name */}
                  <div className="flex flex-col">
                    <span className={`text-[14px] sm:text-[15px] font-bold leading-tight transition-colors ${
                      isSelected ? 'text-[#2c2b26] underline decoration-1 underline-offset-4 decoration-[#6a93c1]' : 'text-[#2c2b26] group-hover:text-[#6a93c1]'
                    }`}>
                      {milestone.title}
                    </span>
                    <span className="text-[12px] font-mono text-[#6b6757] mt-0.5">
                      {milestone.tempoStimato}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Milestone Detail Inspector Tray (Quiet unboxed expansion) */}
        <AnimatePresence mode="wait">
          {activeMilestone && (
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="mt-6 pt-5 border-t border-[#c0c2c1]/30 grid grid-cols-1 md:grid-cols-12 gap-6 text-[13px]"
            >
              {/* Left Column: Description & Narrative */}
              <div className="md:col-span-7 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono uppercase text-[#6b6757]">
                  <span>Fase {activeMilestone.number}</span>
                  <span>·</span>
                  <span className="text-[#2c2b26] font-semibold">{activeMilestone.title}</span>
                  <span>·</span>
                  <span>{activeMilestone.riferimentoNormativo}</span>
                </div>

                <p className="text-[14px] text-[#2c2b26] leading-relaxed">
                  {activeMilestone.descrizione}
                </p>

                <div className="pt-2 text-[13px] text-[#6b6757]">
                  <strong className="text-[#2c2b26] font-medium">Elaborato principale fornito:</strong> {activeMilestone.deliverablePrincipale}
                </div>
              </div>

              {/* Right Column: Exact Swiss Surveyor Checklist */}
              <div className="md:col-span-5 bg-[#fcfdfd] p-3.5 border border-[#c0c2c1]/30">
                <span className="text-[12px] font-semibold text-[#2c2b26] uppercase font-mono tracking-wider block mb-2">
                  Punti di controllo e verifiche sul campo:
                </span>
                <ul className="space-y-1.5 text-[13px] text-[#6b6757]">
                  {activeMilestone.chiaviControllo.map((item, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <span className="text-[#6a93c1] font-mono shrink-0">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ========================================================================= */}
      {/* CATEGORY FILTER BAR */}
      {/* ========================================================================= */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px]">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSelectedFilter(f.id)}
            className={`cursor-pointer transition-colors duration-200 lowercase ${
              selectedFilter === f.id
                ? 'text-[#2c2b26] font-semibold border-b border-[#2c2b26]'
                : 'text-[#6b6757] hover:text-[#2c2b26]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* GRID OF ORDERED RECTANGULAR PROJECT CARDS WITH LINEAR TIMELINE PROGRESS */}
      {/* ========================================================================= */}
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
                loading="lazy"
                className="w-full h-auto aspect-[16/10] object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
              />
              <div className="absolute top-3 right-3 text-[11px] font-mono text-[#2c2b26] bg-[#ffffff]/90 px-2 py-0.5 tracking-wider uppercase">
                {project.year}
              </div>
            </div>

            {/* Content & Metadata (Clean unboxed text, typographic separators) */}
            <div className="mt-3 flex items-baseline justify-between text-[12px] text-[#6b6757]">
              <span>{project.location}</span>
              <span className="font-mono">{project.mappale}</span>
            </div>

            <h3 className="mt-1 text-[17px] sm:text-[18px] font-bold text-[#2c2b26] leading-snug group-hover:text-[#6a93c1] transition-colors duration-200">
              {project.title}
            </h3>

            <p className="mt-1.5 text-[13px] text-[#6b6757] line-clamp-2 leading-relaxed">
              {project.description}
            </p>

            {/* Mini Linear Milestone Sequence on the Card */}
            {project.milestones && project.milestones.length > 0 && (
              <div className="mt-3 pt-3 border-t border-[#c0c2c1]/30">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6b6757] mb-1">
                  <span>AVANZAMENTO ITER</span>
                  {project.currentMilestone && (
                    <span className="text-[#2c2b26] font-medium">{project.currentMilestone}</span>
                  )}
                </div>

                {/* Progress Line with milestone dots */}
                <div className="flex items-center gap-1.5 w-full">
                  {project.milestones.map((m, mIdx) => (
                    <div key={mIdx} className="flex-1 flex flex-col items-center">
                      <div
                        className={`w-full h-[2px] transition-colors ${
                          m.status === 'completato'
                            ? 'bg-[#2c2b26]'
                            : m.status === 'in_corso'
                              ? 'bg-[#6a93c1]'
                              : 'bg-[#c0c2c1]/40'
                        }`}
                        title={`${m.stage}: ${m.status}`}
                      />
                      <span className="text-[11px] font-mono text-[#6b6757] mt-1 hidden sm:block truncate">
                        {m.stage === 'Istruttoria' ? 'Modine' : m.stage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action text link */}
            <div className="mt-3 flex items-center gap-2 text-[13px] font-medium text-[#2c2b26] group-hover:text-[#6a93c1] transition-colors">
              <span>esamina dettagli tecnici & milestone</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* LIGHTBOX / MODAL WITH FULL MILESTONE CHRONOLOGY */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2c2b26]/50 backdrop-blur-[2px]"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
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
                  <span className="text-[12px] uppercase font-semibold text-[#6b6757] tracking-[0.15em] block">
                    SCHEDA TECNICA · {activeProject.category.toUpperCase()}
                  </span>
                  <h2 id="project-modal-title" className="text-[20px] sm:text-[24px] font-bold text-[#2c2b26] mt-1">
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
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#c0c2c1]/40 text-[13px]">
                <div>
                  <span className="text-[#6b6757] block text-[12px]">Ubicazione</span>
                  <span className="font-semibold text-[#2c2b26]">{activeProject.location}</span>
                </div>
                <div>
                  <span className="text-[#6b6757] block text-[12px]">Mappale RF</span>
                  <span className="font-mono text-[#2c2b26]">{activeProject.mappale}</span>
                </div>
                <div>
                  <span className="text-[#6b6757] block text-[12px]">Superficie fondo</span>
                  <span className="font-mono text-[#2c2b26]">{activeProject.superficie}</span>
                </div>
                <div>
                  <span className="text-[#6b6757] block text-[12px]">Anno</span>
                  <span className="font-mono text-[#2c2b26]">{activeProject.year}</span>
                </div>
              </div>

              {/* Timeline Sequence Breakdown inside the Modal */}
              {activeProject.milestones && activeProject.milestones.length > 0 && (
                <div className="mt-6 pt-2">
                  <span className="text-[12px] uppercase font-mono tracking-wider text-[#6b6757] block mb-3">
                    Cronoprogramma & Milestone Raggiunte
                  </span>

                  <div className="space-y-2 border-l border-[#c0c2c1]/40 pl-4">
                    {activeProject.milestones.map((milestone, idx) => (
                      <div key={idx} className="relative text-[13px] text-[#2c2b26]">
                        {/* Node bullet */}
                        <div className={`absolute -left-[21px] top-1.5 w-2 h-2 ${
                          milestone.status === 'completato' ? 'bg-[#2c2b26]' : 'bg-[#6a93c1]'
                        }`} />

                        <div className="flex items-baseline justify-between gap-2">
                          <strong className="font-medium text-[#2c2b26]">{milestone.stage}</strong>
                          <span className="text-[12px] font-mono text-[#6b6757]">{milestone.date}</span>
                        </div>
                        <p className="text-[13px] text-[#6b6757] mt-0.5">
                          {milestone.deliverable}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Detailed Narrative */}
              <div className="mt-6 space-y-3 text-[14px] text-[#2c2b26] leading-relaxed border-t border-[#c0c2c1]/30 pt-4">
                <p>{activeProject.description}</p>
                <div className="text-[13px] text-[#6b6757] space-y-1.5 bg-[#fcfdfd] p-4 border border-[#c0c2c1]/30">
                  <p><strong className="text-[#2c2b26]">Procedura edilizia:</strong> {activeProject.procedura}</p>
                  <p><strong className="text-[#2c2b26]">Strumentazione utilizzata:</strong> {activeProject.strumento}</p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="text-[14px] font-medium text-[#2c2b26] hover:text-[#6a93c1] transition-colors cursor-pointer"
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
