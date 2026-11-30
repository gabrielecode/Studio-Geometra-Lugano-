/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useCallback } from 'react';

export const CadInspector: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(52); // Percentage
  const [isDragging, setIsDragging] = useState(false);
  const [mouseCoords, setMouseCoords] = useState({
    easting: '2’717’480.25',
    northing: '1’095’821.60',
    height: '328.40',
    slope: '22.4'
  });

  const [activeLayers, setActiveLayers] = useState({
    contours: true,
    boundaries: true,
    heights: true,
    grid: true
  });

  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientPoint = useCallback(
    (clientX: number, clientY: number, shouldUpdateSlider: boolean) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const y = Math.max(0, Math.min(clientY - rect.top, rect.height));
      const percent = (x / rect.width) * 100;

      if (shouldUpdateSlider) {
        setSliderPosition(Math.round(percent));
      }

      // Compute realistic Swiss LV95 coordinates based on cursor offset
      const baseE = 2717450 + (x / rect.width) * 60;
      const baseN = 1095800 + ((rect.height - y) / rect.height) * 45;
      const baseH = 318.5 + ((rect.height - y) / rect.height) * 16.5;
      const slopeVal = 18.5 + (y / rect.height) * 8.2;

      setMouseCoords({
        easting: baseE
          .toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          .replace(/'/g, '’'),
        northing: baseN
          .toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          .replace(/'/g, '’'),
        height: baseH.toFixed(2),
        slope: slopeVal.toFixed(1)
      });
    },
    []
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
      updateFromClientPoint(e.clientX, e.clientY, true);
    },
    [updateFromClientPoint]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture is unavailable
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      updateFromClientPoint(e.clientX, e.clientY, isDragging);
    },
    [isDragging, updateFromClientPoint]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  }, []);

  const toggleLayer = (layer: keyof typeof activeLayers) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <section id="cad-inspector" className="w-full max-w-[960px] mx-auto px-6 sm:px-8 py-16 md:py-20">
      {/* Signature Section Label */}
      <div className="text-center mb-8">
        <span className="text-[13px] sm:text-[14px] uppercase font-semibold text-[#2c2b26] tracking-signature block">
          TAVOLO DA RILIEVO · CAD & REALTÀ
        </span>
        <p className="mt-2 text-[13px] text-[#6b6757] max-w-[50ch] mx-auto">
          Trascina il cursore orizzontale per confrontare la fotografia dell’intervento con il rilievo topografico vettoriale e i limiti catastali di Lugano.
        </p>
      </div>

      {/* Main Interactive Comparison Stage */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Confronto fotografia e rilievo CAD"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={sliderPosition}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerMove={handlePointerMove}
        style={{ touchAction: 'pan-y' }}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#ffffff] select-none cursor-ew-resize overflow-hidden focus-visible:outline-2 focus-visible:outline-[#6a93c1] focus-visible:outline-offset-3"
      >
        {/* Layer 1: Photographic Reality (Underneath) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <img
            src="/src/assets/images/dominant_lake_villa_facade_1796033841745.jpg"
            alt="Stato di fatto - Villa con affaccio sul lago di Lugano"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 text-[11px] text-[#ffffff] bg-[#2c2b26]/75 px-2 py-0.5 tracking-wider font-mono">
            FOTOGRAFIA STATO DI FATTO
          </div>
        </div>

        {/* Layer 2: Precision CAD Vector Overlay (Clipped via clipPath, no width resize) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden bg-[#fcfdfd] pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          {/* Faint background architectural paper grid */}
          <div className="absolute inset-0 w-full h-full opacity-35 bg-[linear-gradient(to_right,#c0c2c1_1px,transparent_1px),linear-gradient(to_bottom,#c0c2c1_1px,transparent_1px)] bg-[size:32px_32px]" />

          {/* SVG Vector Cadastral Survey */}
          <svg
            viewBox="0 0 960 540"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Coordinate Grid (LV95) */}
            {activeLayers.grid && (
              <g stroke="#c0c2c1" strokeWidth="0.75" strokeDasharray="3 3">
                <line x1="160" y1="0" x2="160" y2="540" />
                <line x1="380" y1="0" x2="380" y2="540" />
                <line x1="620" y1="0" x2="620" y2="540" />
                <line x1="840" y1="0" x2="840" y2="540" />
                <line x1="0" y1="140" x2="960" y2="140" />
                <line x1="0" y1="320" x2="960" y2="320" />
                <line x1="0" y1="460" x2="960" y2="460" />
                <text x="165" y="24" fill="#6b6757" fontSize="9" fontFamily="monospace">E 2’717’460</text>
                <text x="385" y="24" fill="#6b6757" fontSize="9" fontFamily="monospace">E 2’717’480</text>
                <text x="625" y="24" fill="#6b6757" fontSize="9" fontFamily="monospace">E 2’717’500</text>
                <text x="12" y="136" fill="#6b6757" fontSize="9" fontFamily="monospace">N 1’095’830</text>
                <text x="12" y="316" fill="#6b6757" fontSize="9" fontFamily="monospace">N 1’095’810</text>
              </g>
            )}

            {/* Topographic Contour Lines (Isoipse) */}
            {activeLayers.contours && (
              <g fill="none" stroke="#6b6757" strokeWidth="1" opacity="0.7">
                <path d="M 0,480 Q 240,430 480,450 T 960,420" />
                <text x="70" y="468" fill="#6b6757" fontSize="8" fontFamily="monospace">315.00 m</text>

                <path d="M 0,390 Q 280,340 540,360 T 960,330" />
                <text x="70" y="378" fill="#6b6757" fontSize="8" fontFamily="monospace">320.00 m</text>

                <path d="M 0,290 Q 220,250 500,270 T 960,230" strokeWidth="1.25" stroke="#2c2b26" />
                <text x="70" y="280" fill="#2c2b26" fontSize="9" fontFamily="monospace" fontWeight="bold">325.00 m (Direttrice)</text>

                <path d="M 0,190 Q 260,160 520,180 T 960,140" />
                <text x="70" y="180" fill="#6b6757" fontSize="8" fontFamily="monospace">330.00 m</text>

                <path d="M 0,100 Q 240,80 500,90 T 960,60" />
                <text x="70" y="92" fill="#6b6757" fontSize="8" fontFamily="monospace">335.00 m</text>
              </g>
            )}

            {/* Cadastral Boundaries (RF Lugano - Mappale 1482) */}
            {activeLayers.boundaries && (
              <g>
                {/* Parcel Boundary Polygon */}
                <polygon
                  points="140,510 260,110 740,85 860,490"
                  fill="rgba(106, 147, 193, 0.04)"
                  stroke="#6a93c1"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />

                {/* Boundary Terminal Pins */}
                <circle cx="140" cy="510" r="4" fill="#2c2b26" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="260" cy="110" r="4" fill="#2c2b26" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="740" cy="85" r="4" fill="#2c2b26" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="860" cy="490" r="4" fill="#2c2b26" stroke="#ffffff" strokeWidth="1.5" />

                <text x="270" y="130" fill="#6a93c1" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  TERMINE RF T-104 [CONFINANTE MAP. 1481]
                </text>
                <text x="460" y="210" fill="#2c2b26" fontSize="14" fontWeight="bold" letterSpacing="0.1em">
                  RF MAPPALE 1482 · CASTAGNOLA
                </text>
                <text x="460" y="228" fill="#6b6757" fontSize="10" fontFamily="monospace">
                  Superficie nominale: 1’420.50 m² · R2
                </text>

                {/* Legal distance from border limit (arretramento 4.00 m) */}
                <polygon
                  points="180,480 290,140 700,120 810,460"
                  fill="none"
                  stroke="#c0c2c1"
                  strokeWidth="1"
                  strokeDasharray="4 2"
                />
                <text x="300" y="160" fill="#6b6757" fontSize="8" fontFamily="monospace">
                  LINEA ARRETRAMENTO MIN. 4.00 m (ART. 32 PR LUGANO)
                </text>
              </g>
            )}

            {/* Architectural Building Outlines & Height Elevations */}
            {activeLayers.heights && (
              <g>
                {/* Main building surveyed volumetric outline */}
                <rect x="310" y="165" width="370" height="260" fill="none" stroke="#2c2b26" strokeWidth="2" />
                <line x1="310" y1="285" x2="680" y2="285" stroke="#2c2b26" strokeWidth="1" strokeDasharray="2 2" />

                {/* Precision Survey Points */}
                <g fill="#2c2b26">
                  <path d="M 305,165 L 315,165 M 310,160 L 310,170" stroke="#2c2b26" strokeWidth="1.5" />
                  <text x="320" y="162" fontSize="9" fontFamily="monospace">P1: +336.20 m (Quota Colmo)</text>

                  <path d="M 675,165 L 685,165 M 680,160 L 680,170" stroke="#2c2b26" strokeWidth="1.5" />
                  <text x="690" y="162" fontSize="9" fontFamily="monospace">P2: +336.20 m</text>

                  <path d="M 305,285 L 315,285 M 310,280 L 310,290" stroke="#2c2b26" strokeWidth="1.5" />
                  <text x="210" y="288" fontSize="9" fontFamily="monospace">P3: +329.80 m (Gronda)</text>

                  <path d="M 305,425 L 315,425 M 310,420 L 310,430" stroke="#2c2b26" strokeWidth="1.5" />
                  <text x="320" y="440" fontSize="9" fontFamily="monospace">P4: +322.40 m (Marciapiede)</text>
                </g>

                {/* Laser Cloud Density Badge */}
                <text x="560" y="520" fill="#6b6757" fontSize="9" fontFamily="monospace">
                  SCANSIONE 3D RTC360 · 4.2M PUNTI · PRECISIONE ±1.2 mm
                </text>
              </g>
            )}
          </svg>

          {/* Badge indicator on top-left of CAD side */}
          <div className="absolute top-4 left-4 text-[11px] text-[#2c2b26] bg-[#ffffff] border border-[#c0c2c1]/60 px-2 py-0.5 tracking-wider font-mono">
            RILIEVO TOPOGRAFICO VETTORIALE (DWG/BIM)
          </div>
        </div>

        {/* Vertical Hairline Divider & Thumb Handle */}
        <div
          className="absolute top-0 bottom-0 w-[1px] bg-[#2c2b26] pointer-events-none z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-[#ffffff] border border-[#2c2b26] flex items-center justify-center text-[11px] font-mono text-[#2c2b26] shadow-none">
            ↔
          </div>
        </div>
      </div>

      {/* Surveyor Metadata Readout & Layer Controls */}
      <div className="mt-4 pt-4 border-t border-[#c0c2c1]/40 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px]">
        {/* Layer Toggles (Unboxed text buttons, no pill enclosures) */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#6b6757]">
          <span className="text-[#2c2b26] font-medium text-[12px] uppercase tracking-wider">
            Layer visibili:
          </span>
          <button
            type="button"
            aria-pressed={activeLayers.contours}
            onClick={() => toggleLayer('contours')}
            className={`cursor-pointer transition-colors ${activeLayers.contours ? 'text-[#2c2b26] font-medium' : 'text-[#6b6757] line-through'}`}
          >
            isoipse & quote
          </button>
          <span className="text-[#c0c2c1]">·</span>
          <button
            type="button"
            aria-pressed={activeLayers.boundaries}
            onClick={() => toggleLayer('boundaries')}
            className={`cursor-pointer transition-colors ${activeLayers.boundaries ? 'text-[#2c2b26] font-medium' : 'text-[#6b6757] line-through'}`}
          >
            confini rf 1482
          </button>
          <span className="text-[#c0c2c1]">·</span>
          <button
            type="button"
            aria-pressed={activeLayers.heights}
            onClick={() => toggleLayer('heights')}
            className={`cursor-pointer transition-colors ${activeLayers.heights ? 'text-[#2c2b26] font-medium' : 'text-[#6b6757] line-through'}`}
          >
            quote di colmo
          </button>
          <span className="text-[#c0c2c1]">·</span>
          <button
            type="button"
            aria-pressed={activeLayers.grid}
            onClick={() => toggleLayer('grid')}
            className={`cursor-pointer transition-colors ${activeLayers.grid ? 'text-[#2c2b26] font-medium' : 'text-[#6b6757] line-through'}`}
          >
            rete lv95
          </button>
        </div>

        {/* Tabular Coordinates Telemetry */}
        <div className="font-mono tabular-nums text-[12px] text-[#6b6757] flex flex-wrap items-center gap-3">
          <span>CH1903+ / LV95:</span>
          <span className="text-[#2c2b26]">E {mouseCoords.easting}</span>
          <span className="text-[#2c2b26]">N {mouseCoords.northing}</span>
          <span>Quota: <strong className="font-medium text-[#2c2b26]">+{mouseCoords.height} m</strong></span>
          <span>Pendenza: <strong className="font-medium text-[#2c2b26]">{mouseCoords.slope}%</strong></span>
        </div>
      </div>
    </section>
  );
};
