/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface ContactSectionProps {
  initialMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialMessage = '' }) => {
  const [formData, setFormData] = useState({
    nome: '',
    recapito: '',
    comuneMappale: '',
    messaggio: initialMessage,
    richiestaSopralluogo: false
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (initialMessage) {
      setFormData((prev) => ({ ...prev, messaggio: initialMessage }));
      setFormStatus('idle');
    }
  }, [initialMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.recapito.trim()) {
      setFormStatus('error');
      return;
    }

    setFormStatus('success');
  };

  return (
    <section id="contatti" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Signature Section Label */}
      <div className="text-center mb-16">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          CONTATTI & SEDE A LUGANO
        </span>
        <p className="mt-2 text-[13px] text-[#6b6757] max-w-[50ch] mx-auto">
          Discutiamo il vostro progetto edilizio, la perizia di stima o il rilievo catastale. Riceviamo su appuntamento in centro a Lugano o direttamente sul fondo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left">
        {/* Left Column: Studio Info & Editorial Single-Line Form (~md:col-span-6) */}
        <div className="md:col-span-6 flex flex-col space-y-8">
          <div className="space-y-2">
            <h3 className="text-[20px] font-bold text-[#2c2b26]">
              Studio Geometra Solari
            </h3>
            <div className="text-[14px] text-[#6b6757] space-y-1">
              <p>Via Pretorio 14, 6900 Lugano, Svizzera</p>
              <p>Uffici a 250 m dall’autosilo Balestra e dal Municipio di Lugano</p>
              <p className="pt-2 text-[#2c2b26] font-medium font-mono text-[14px]">+41 91 000 00 00</p>
              <p className="text-[#2c2b26]">info@esempio.ch</p>
            </div>
            <div className="pt-2 text-[13px] text-[#6b6757]">
              <p>Orario studio: lunedì–venerdì, 08:00–12:00 / 13:30–18:00</p>
              <p>Iscrizione OTIA n. 0000 · Albo Geometri Cantone Ticino</p>
            </div>
          </div>

          {/* Minimalist Single-Line Form: 1px bottom border only */}
          <form noValidate onSubmit={handleSubmit} className="space-y-6 pt-4 border-t border-[#c0c2c1]/40">
            {/* Field 1: Nome e Cognome */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="nome" className="text-[12px] uppercase tracking-[0.22em] text-[#6b6757] font-medium">
                Nome e Cognome / Ragione Sociale
              </label>
              <input
                id="nome"
                type="text"
                autoComplete="name"
                required
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="es. Marco Rossi o Edilcostruzioni Sagl"
                className="w-full bg-transparent border-b border-[#c0c2c1] py-1.5 text-[15px] text-[#2c2b26] focus:border-[#2c2b26] placeholder-[#8a8778] transition-colors"
              />
            </div>

            {/* Field 2: Recapito telefonico o email */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="recapito" className="text-[12px] uppercase tracking-[0.22em] text-[#6b6757] font-medium">
                Recapito telefonico o Email
              </label>
              <input
                id="recapito"
                type="text"
                required
                value={formData.recapito}
                onChange={(e) => setFormData({ ...formData, recapito: e.target.value })}
                placeholder="es. +41 79 123 45 67 oppure email@esempio.ch"
                className="w-full bg-transparent border-b border-[#c0c2c1] py-1.5 text-[15px] text-[#2c2b26] focus:border-[#2c2b26] placeholder-[#8a8778] transition-colors"
              />
            </div>

            {/* Field 3: Comune dell’immobile / Mappale */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="comuneMappale" className="text-[12px] uppercase tracking-[0.22em] text-[#6b6757] font-medium">
                Comune dell’immobile o Mappale RF (se noto)
              </label>
              <input
                id="comuneMappale"
                type="text"
                value={formData.comuneMappale}
                onChange={(e) => setFormData({ ...formData, comuneMappale: e.target.value })}
                placeholder="es. Castagnola RF 1482 o Collina d’Oro"
                className="w-full bg-transparent border-b border-[#c0c2c1] py-1.5 text-[15px] text-[#2c2b26] focus:border-[#2c2b26] placeholder-[#8a8778] transition-colors"
              />
            </div>

            {/* Field 4: Breve descrizione intervento */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="messaggio" className="text-[12px] uppercase tracking-[0.22em] text-[#6b6757] font-medium">
                Descrizione sintetica dell’intervento o quesito
              </label>
              <textarea
                id="messaggio"
                rows={2}
                value={formData.messaggio}
                onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                placeholder="es. Ristrutturazione villa con ampliamento; richiesta rilievo e domanda di costruzione."
                className="w-full bg-transparent border-b border-[#c0c2c1] py-1.5 text-[15px] text-[#2c2b26] focus:border-[#2c2b26] placeholder-[#8a8778] transition-colors resize-none"
              />
            </div>

            {/* Status Messages */}
            {formStatus === 'error' && (
              <p className="text-[13px] text-red-700 font-medium">
                Compilare i campi obbligatori (Nome e Recapito) per consentire il contatto.
              </p>
            )}

            {formStatus === 'success' ? (
              <div className="py-3 text-[14px] text-[#2c2b26] bg-[#fcfdfd] border border-[#c0c2c1]/40 px-4">
                Richiesta registrata con successo. Il geometra Solari vi contatterà entro 24 ore lavorative per concordare il sopralluogo tecnico (demo: nessun dato viene inviato)
              </div>
            ) : (
              /* No Button Cliché! Plain text link CTA with thin arrow glyph */
              <div className="pt-2">
                <button
                  type="submit"
                  className="text-left text-[15px] font-medium text-[#2c2b26] hover:text-[#6a93c1] transition-colors duration-200 cursor-pointer link-editorial"
                >
                  Invia richiesta di consulenza preliminare →
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Right Column: Minimalist Architectural Vector Map of Lugano (~md:col-span-6) */}
        <div className="md:col-span-6 flex flex-col">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-[12px] uppercase font-mono tracking-wider text-[#6b6757]">
              LOCALIZZAZIONE & DISTRETTO LUGANESE
            </span>
            <span className="text-[11px] font-mono text-[#6b6757]">
              LV95 · E 2’717’450 · N 1’095’820
            </span>
          </div>

          {/* Minimalist Vector Map Canvas */}
          <div className="w-full aspect-[4/3] bg-[#fcfdfd] border border-[#c0c2c1]/50 relative overflow-hidden group">
            {/* SVG Cartographic Rendering of Lugano & Lake */}
            <svg viewBox="0 0 500 375" className="w-full h-full">
              {/* Lake Lugano Shoreline (Ceresio) in quiet muted slate tint */}
              <path
                d="M 0,160 Q 90,175 140,210 T 220,300 T 320,375 L 0,375 Z"
                fill="#f4f7f9"
                stroke="#c0c2c1"
                strokeWidth="1"
              />
              <path
                d="M 230,170 Q 280,210 360,205 T 500,220 L 500,375 L 320,375 Q 260,330 220,270 Z"
                fill="#f4f7f9"
                stroke="#c0c2c1"
                strokeWidth="1"
              />

              {/* Lake Label */}
              <text x="140" y="320" fill="#6a93c1" opacity="0.6" fontSize="12" fontStyle="italic" fontFamily="serif" letterSpacing="0.1em">
                LAGO DI LUGANO (CERESIO)
              </text>

              {/* Monte San Salvatore contour */}
              <path d="M 60,375 Q 110,270 170,375" fill="none" stroke="#c0c2c1" strokeWidth="0.75" strokeDasharray="3 3" />
              <text x="95" y="360" fill="#6b6757" fontSize="8" fontFamily="sans-serif">M.te San Salvatore</text>

              {/* Monte Brè contour */}
              <path d="M 370,120 Q 430,30 490,140" fill="none" stroke="#c0c2c1" strokeWidth="0.75" strokeDasharray="3 3" />
              <text x="420" y="70" fill="#6b6757" fontSize="8" fontFamily="sans-serif">Monte Brè</text>

              {/* Urban Grid Lines (Lugano Centro) */}
              <g stroke="#c0c2c1" strokeWidth="0.75" opacity="0.8">
                {/* Riva Caccia & Lungolago */}
                <path d="M 120,220 Q 180,230 240,210 T 320,185" fill="none" stroke="#6b6757" strokeWidth="1.25" />
                <line x1="210" y1="130" x2="210" y2="215" />
                <line x1="240" y1="120" x2="240" y2="210" />
                <line x1="170" y1="150" x2="260" y2="150" />
                <line x1="160" y1="180" x2="280" y2="180" />
                {/* Corso Pestalozzi / Pretorio */}
                <path d="M 190,140 L 270,140" stroke="#2c2b26" strokeWidth="1.25" />
              </g>

              {/* District Text Labels */}
              <text x="215" y="125" fill="#2c2b26" fontSize="9" fontWeight="bold">LUGANO CENTRO</text>
              <text x="340" y="170" fill="#6b6757" fontSize="8">Castagnola</text>
              <text x="70" y="220" fill="#6b6757" fontSize="8">Paradiso</text>
              <text x="140" y="90" fill="#6b6757" fontSize="8">Massagno</text>
              <text x="30" y="130" fill="#6b6757" fontSize="8">Collina d’Oro →</text>

              {/* Parco Ciani Green Area Outline */}
              <path d="M 270,180 Q 300,165 315,190 T 275,210 Z" fill="#eef2ee" stroke="#c0c2c1" strokeWidth="0.5" />
              <text x="280" y="195" fill="#6b6757" fontSize="7">Parco Ciani</text>

              {/* Studio Location Pin (Via Pretorio 14) */}
              <g transform="translate(235, 142)">
                {/* Subtle indicator ring */}
                <circle cx="0" cy="0" r="10" fill="rgba(106, 147, 193, 0.15)" stroke="#6a93c1" strokeWidth="0.75" />
                <circle cx="0" cy="0" r="3.5" fill="#2c2b26" stroke="#ffffff" strokeWidth="1" />
              </g>
              <text x="248" y="146" fill="#2c2b26" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
                Studio Via Pretorio 14
              </text>
            </svg>

            {/* Floating coordinates badge */}
            <div className="absolute bottom-2 left-2 right-2 bg-[#ffffff]/90 px-3 py-1.5 flex items-center justify-between text-[12px] font-mono text-[#6b6757] border-t border-[#c0c2c1]/40">
              <span>Raggio operativo: Distretto di Lugano e Sottoceneri</span>
              <a
                href="https://maps.google.com/?q=Via+Pretorio+14,+6900+Lugano"
                target="_blank"
                rel="noreferrer"
                className="text-[#2c2b26] hover:text-[#6a93c1] font-sans font-medium"
              >
                apri mappa esterna →
              </a>
            </div>
          </div>

          {/* District Highlights */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-[13px] text-[#6b6757]">
            <div className="border-l border-[#c0c2c1]/50 pl-3">
              <strong className="text-[#2c2b26] block">Accessibilità studio:</strong>
              circa 10 minuti a piedi dalla stazione FFS di Lugano; fermata TPL «Piazza Riforma / Pretorio».
            </div>
            <div className="border-l border-[#c0c2c1]/50 pl-3">
              <strong className="text-[#2c2b26] block">Sopralluoghi in cantiere:</strong>
              Disponibilità tempestiva in tutto il distretto di Lugano, Mendrisiotto e Alto Vedeggio.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
