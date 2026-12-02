'use client';

import { EVENTS_DATA, COLORS } from './lib.constants';

export function Footer() {
  return (
    <footer
      className="py-16 px-6 border-t"
      style={{ backgroundColor: COLORS.dark, borderColor: COLORS.gold, borderTopWidth: '1px', opacity: 0.3 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Título */}
        <h3
          className="font-display text-2xl text-center mb-8"
          style={{ color: COLORS.cream }}
        >
          {EVENTS_DATA.eventName}
        </h3>

        {/* Grid de información */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Fecha */}
          <div className="text-center">
            <p
              className="text-sm uppercase tracking-widest font-sans mb-2"
              style={{ color: COLORS.gold }}
            >
              Fecha
            </p>
            <p className="font-sans" style={{ color: COLORS.cream }}>
              {EVENTS_DATA.date}
            </p>
            <p className="font-sans text-sm mt-1" style={{ color: COLORS.cream, opacity: 0.7 }}>
              {EVENTS_DATA.time}
            </p>
          </div>

          {/* Lugar */}
          <div className="text-center">
            <p
              className="text-sm uppercase tracking-widest font-sans mb-2"
              style={{ color: COLORS.gold }}
            >
              Lugar
            </p>
            <p className="font-sans" style={{ color: COLORS.cream }}>
              {EVENTS_DATA.venue}
            </p>
            <p className="font-sans text-sm mt-1" style={{ color: COLORS.cream, opacity: 0.7 }}>
              {EVENTS_DATA.address}
            </p>
          </div>

          {/* Contacto */}
          <div className="text-center">
            <p
              className="text-sm uppercase tracking-widest font-sans mb-2"
              style={{ color: COLORS.gold }}
            >
              Consultas
            </p>
            <p className="font-sans text-sm" style={{ color: COLORS.cream, opacity: 0.7 }}>
              Contacta con los organizadores
            </p>
          </div>
        </div>

        {/* Divisor */}
        <div
          className="w-12 h-px mx-auto mb-8"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        {/* Copyright */}
        <p
          className="text-center text-sm font-sans"
          style={{ color: COLORS.cream, opacity: 0.6 }}
        >
          © 2026 Longos Puercos. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
