/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export const StudioAbout: React.FC = () => {
  return (
    <section id="studio" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Signature Section Label */}
      <div className="text-center mb-16 md:mb-20">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          LO STUDIO & IL METODO
        </span>
        <p className="mt-2 text-[12px] sm:text-[13px] text-[#6b6757] max-w-[48ch] mx-auto">
          Competenza tecnica, rigore svizzero e dialogo costante con gli uffici cantonali e comunali.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        {/* Left Column: Narrative & Values */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="md:col-span-7 flex flex-col space-y-6 text-left"
        >
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#2c2b26] leading-[1.2] tracking-[-0.01em]">
            La certezza geometrica e normativa prima della posa della prima pietra.
          </h2>

          <p className="text-[15px] sm:text-[16px] text-[#2c2b26] leading-[1.7] max-w-[60ch]">
            Con sede in centro a Lugano, lo studio opera come interlocutore fiduciario per committenti privati, artigiani e architetti che devono affrontare una ristrutturazione complessa, un frazionamento ereditario o una nuova edificazione nel Canton Ticino.
          </p>

          <p className="text-[15px] sm:text-[16px] text-[#6b6757] leading-[1.7] max-w-[60ch]">
            Spesso l’avvio di un cantiere nel Luganese si scontra con difformità tra lo stato reale dei luoghi e le vecchie mappe catastali, oppure con vincoli di arretramento dai confini imposti dai Piani Regolatori comunali. Il nostro metodo consiste nell’anticipare ogni criticità: attraverso scansioni 3D ad alta densità e riscontri giuridici al Registro Fondiario, trasformiamo dati complessi in dossier ineccepibili.
          </p>

          <div className="pt-2 text-[13px] text-[#6b6757] space-y-1 border-t border-[#c0c2c1]/40 pt-4">
            <p className="font-semibold text-[#2c2b26]">Abilitazioni e Iscrizioni Ufficiali:</p>
            <p>· Membro OTIA (Ordine Ticinese Ingegneri e Architetti)</p>
            <p>· Iscritto all’Albo Geometri del Cantone Ticino</p>
            <p>· Operatore abilitato per rilievi aerei UAS secondo norme UFAC Svizzera</p>
          </div>
        </motion.div>

        {/* Right Column: Grounded Territorial Metrics & Rigor */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          className="md:col-span-5 flex flex-col space-y-8 md:pl-6 border-l-0 md:border-l border-[#c0c2c1]/30 text-left"
        >
          {/* Metric 1 */}
          <div>
            <div className="font-mono text-[36px] sm:text-[40px] font-bold text-[#2c2b26] leading-none tabular-nums">
              1’840
            </div>
            <div className="mt-1.5 text-[14px] font-medium text-[#2c2b26]">
              Rilievi e perizie nel Luganese
            </div>
            <div className="text-[13px] text-[#6b6757] mt-0.5 leading-relaxed">
              Interventi eseguiti dal 2012 su terreni scoscesi, edifici storici e lotti residenziali.
            </div>
          </div>

          {/* Metric 2 */}
          <div>
            <div className="font-mono text-[36px] sm:text-[40px] font-bold text-[#2c2b26] leading-none tabular-nums">
              98.4%
            </div>
            <div className="mt-1.5 text-[14px] font-medium text-[#2c2b26]">
              Domande di costruzione approvate
            </div>
            <div className="text-[13px] text-[#6b6757] mt-0.5 leading-relaxed">
              Conformità tecnica e documentale in prima istanza presso gli uffici tecnici comunali.
            </div>
          </div>

          {/* Metric 3 */}
          <div>
            <div className="font-mono text-[36px] sm:text-[40px] font-bold text-[#2c2b26] leading-none tabular-nums">
              ±1.2 mm
            </div>
            <div className="mt-1.5 text-[14px] font-medium text-[#2c2b26]">
              Accuratezza di scansione 3D
            </div>
            <div className="text-[13px] text-[#6b6757] mt-0.5 leading-relaxed">
              Strumentazione Leica Geosystems RTC360 e ricevitori GNSS multifrequenza.
            </div>
          </div>

          {/* Metric 4 */}
          <div>
            <div className="font-mono text-[36px] sm:text-[40px] font-bold text-[#2c2b26] leading-none tabular-nums">
              24 Comuni
            </div>
            <div className="mt-1.5 text-[14px] font-medium text-[#2c2b26]">
              Copertura distrettuale
            </div>
            <div className="text-[13px] text-[#6b6757] mt-0.5 leading-relaxed">
              Dal centro di Lugano a Collina d’Oro, Paradiso, Massagno, Vedeggio e Malcantone.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
