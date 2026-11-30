/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MUNICIPALITIES, MunicipalityRule } from '../data/studioData';

interface LuganoRegulationsToolProps {
  onDirectContact?: (prefillNote: string) => void;
}

export const LuganoRegulationsTool: React.FC<LuganoRegulationsToolProps> = ({ onDirectContact }) => {
  const [selectedMunicipalityId, setSelectedMunicipalityId] = useState<string>('castagnola');
  const [interventionType, setInterventionType] = useState<string>('ristrutturazione');

  const selectedMunicipality: MunicipalityRule = MUNICIPALITIES.find(m => m.id === selectedMunicipalityId) || MUNICIPALITIES[0];

  const interventionDetails: Record<string, {
    label: string;
    procedura: string;
    tempi: string;
    modine: string;
    documenti: string[];
  }> = {
    ristrutturazione: {
      label: 'Ristrutturazione interna o riqualificazione rustico',
      procedura: 'Procedura di notifica (art. 6 RLE) o domanda ordinaria se modifica facciate',
      tempi: '30–45 giorni per notifica; 60–90 giorni se con preavvisi cantonali',
      modine: 'Non richieste per modifiche interne; obbligatorie se si alterano sagoma o altezze',
      documenti: [
        'Planimetrie stato di fatto e di progetto (scala 1:100 o 1:50)',
        'Estratto aggiornato della mappa catastale del Registro Fondiario',
        'Formulario di notifica firmato da proprietario e progettista iscritto OTIA',
        'Relazione tecnica ed eventuale perizia fonica o energetica'
      ]
    },
    nuova_costruzione: {
      label: 'Nuova costruzione o ampliamento volumetrico',
      procedura: 'Domanda di costruzione ordinaria con pubblicazione all’albo comunale (30 giorni)',
      tempi: '3–5 mesi (istruttoria municipale e preavvisi cantonali)',
      modine: 'Posa obbligatoria prima dell’inizio della pubblicazione con collaudo geometra',
      documenti: [
        'Rilievo plano-altimetrico con quote e curve di livello georeferenziate',
        'Calcolo analitico degli indici IS (Sfruttamento) e IO (Occupazione)',
        'Planimetrie, sezioni del terreno naturale e di progetto, prospetti quotati',
        'Schema allacciamenti canalizzazioni, piano smaltimento acque e bilancio alberi'
      ]
    },
    confini_frazionamento: {
      label: 'Frazionamento terreno o verifica confini contestati',
      procedura: 'Atto di mutazione ufficiale con deposito al Registro Fondiario di Lugano',
      tempi: '20–30 giorni per il rilievo e la formalizzazione dell’atto',
      modine: 'Picchetti in ferro e termini in granito posati con testimoni ufficiali',
      documenti: [
        'Estratto registro fondiario con elenco proprietà e servitù attive/passive',
        'Piano di mutazione redatto dal geometra revisore abilitato',
        'Verbale di riconoscimento confini sottoscritto dalle parti confinanti'
      ]
    },
    stima_mutuo: {
      label: 'Perizia estimativa per acquisto o ipoteca bancaria',
      procedura: 'Perizia asseverata secondo standard SVI (Associazione Svizzera Esperti Immobiliari)',
      tempi: '7–10 giorni lavorativi dal sopralluogo in loco',
      modine: 'Non previste',
      documenti: [
        'Estratto del registro fondiario non anteriore a 3 mesi',
        'Piani catastali e planimetrie quotate dell’immobile',
        'Conteggio volumetrico secondo norma SIA 416 e polizza assicurazione fabbricato'
      ]
    }
  };

  const activeIntervention = interventionDetails[interventionType];

  const handleStartConsultation = () => {
    if (onDirectContact) {
      onDirectContact(`Richiesta verifica per ${activeIntervention.label} nel comune di ${selectedMunicipality.name}.`);
    } else {
      const contactEl = document.getElementById('contatti');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="normative" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Signature Section Label */}
      <div className="text-center mb-12">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          VERIFICA REQUISITI & PIANI REGOLATORI
        </span>
        <p className="mt-2 text-[13px] text-[#6b6757] max-w-[50ch] mx-auto">
          Consulta i parametri orientativi del Piano Regolatore per il vostro comune nel Luganese e scopri la procedura necessaria.
        </p>
      </div>

      {/* Selector Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 text-left">
        {/* Intervention selector */}
        <div>
          <label className="text-[12px] uppercase tracking-[0.22em] text-[#6b6757] font-semibold block mb-2">
            1. Tipologia di intervento
          </label>
          <div className="flex flex-col space-y-1.5">
            {Object.entries(interventionDetails).map(([key, val]) => (
              <button
                key={key}
                type="button"
                aria-pressed={interventionType === key}
                onClick={() => setInterventionType(key)}
                className={`text-left text-[14px] py-1.5 px-2 transition-colors cursor-pointer ${
                  interventionType === key
                    ? 'font-semibold text-[#2c2b26] border-l border-[#2c2b26] pl-3'
                    : 'text-[#6b6757] hover:text-[#2c2b26]'
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        {/* Municipality selector */}
        <div>
          <label className="text-[12px] uppercase tracking-[0.22em] text-[#6b6757] font-semibold block mb-2">
            2. Comune o quartiere dell’immobile
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {MUNICIPALITIES.map((mun) => (
              <button
                key={mun.id}
                type="button"
                aria-pressed={selectedMunicipalityId === mun.id}
                onClick={() => setSelectedMunicipalityId(mun.id)}
                className={`text-left text-[13px] py-1.5 px-2 transition-colors cursor-pointer ${
                  selectedMunicipalityId === mun.id
                    ? 'font-semibold text-[#2c2b26] border-l border-[#2c2b26] pl-2.5'
                    : 'text-[#6b6757] hover:text-[#2c2b26]'
                }`}
              >
                {mun.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Matrix: Clean unboxed layout */}
      <div className="border-t border-b border-[#c0c2c1]/40 py-8 text-left grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left: Administrative Procedure Summary */}
        <div className="md:col-span-7 space-y-4">
          <div>
            <span className="text-[12px] uppercase font-mono tracking-wider text-[#6b6757] block">
              Procedura autorizzativa cantonale (LE / RLE)
            </span>
            <h4 className="text-[17px] font-bold text-[#2c2b26] mt-1">
              {activeIntervention.procedura}
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-4 text-[13px] pt-2 border-t border-[#c0c2c1]/30">
            <div>
              <span className="text-[#6b6757] block text-[12px]">Tempi medi istruttoria</span>
              <span className="font-semibold text-[#2c2b26]">{activeIntervention.tempi}</span>
            </div>
            <div>
              <span className="text-[#6b6757] block text-[12px]">Modine di cantiere</span>
              <span className="font-medium text-[#2c2b26]">{activeIntervention.modine}</span>
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[12px] font-semibold text-[#2c2b26] uppercase tracking-wider block mb-2 font-mono">
              Elaborati obbligatori per il comune di {selectedMunicipality.name}:
            </span>
            <ul className="space-y-1 text-[13px] text-[#6b6757]">
              {activeIntervention.documenti.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#6a93c1] font-mono shrink-0">·</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Typical PR zone indices for the selected municipality */}
        <div className="md:col-span-5 bg-[#fcfdfd] p-5 border border-[#c0c2c1]/30 flex flex-col justify-between">
          <div>
            <span className="text-[12px] font-mono uppercase text-[#6b6757] block">
              Parametri orientativi (demo)
            </span>
            <div className="text-[15px] font-bold text-[#2c2b26] mt-0.5">
              {selectedMunicipality.name}
            </div>
            <div className="text-[13px] text-[#6b6757] mt-0.5 mb-4">
              {selectedMunicipality.zoneInfo}
            </div>

            <div className="space-y-2 text-[13px] font-mono tabular-nums">
              <div className="flex justify-between border-b border-[#c0c2c1]/20 pb-1">
                <span className="text-[#6b6757]">Indice Sfruttamento (IS):</span>
                <span className="font-semibold text-[#2c2b26]">{selectedMunicipality.typicalIS}</span>
              </div>
              <div className="flex justify-between border-b border-[#c0c2c1]/20 pb-1">
                <span className="text-[#6b6757]">Indice Occupazione (IO):</span>
                <span className="font-semibold text-[#2c2b26]">{selectedMunicipality.typicalIO}</span>
              </div>
              <div className="flex justify-between border-b border-[#c0c2c1]/20 pb-1">
                <span className="text-[#6b6757]">Altezza max gronda:</span>
                <span className="font-semibold text-[#2c2b26]">{selectedMunicipality.altezzaGronda}</span>
              </div>
              <div className="flex justify-between border-b border-[#c0c2c1]/20 pb-1">
                <span className="text-[#6b6757]">Distanza dai confini:</span>
                <span className="font-semibold text-[#2c2b26]">{selectedMunicipality.distanzaConfine}</span>
              </div>
            </div>

            <p className="mt-3 text-[12px] text-[#6b6757] leading-relaxed">
              Nota specifica: {selectedMunicipality.note}
            </p>
            <p className="mt-2 text-[12px] text-[#6b6757] leading-relaxed">
              Valori indicativi e fittizi, non sostituiscono il Piano Regolatore vigente.
            </p>
          </div>

          <div className="mt-6 pt-3 border-t border-[#c0c2c1]/30">
            <button
              type="button"
              onClick={handleStartConsultation}
              className="text-[13px] font-medium text-[#2c2b26] hover:text-[#6a93c1] transition-colors cursor-pointer link-editorial"
            >
              richiedi verifica sul vostro mappale →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
