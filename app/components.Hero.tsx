'use client';

import { EVENTS_DATA, COLORS } from './lib.constants';

export function Hero() {
  const handleRSVP = () => {
    const element = document.getElementById('rsvp-form');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20"
      style={{ backgroundColor: COLORS.dark }}
    >
      {/* Separador superior subtle */}
      <div
        className="mb-16 w-12 h-px"
        style={{ backgroundColor: COLORS.gold }}
      ></div>

      {/* Título principal */}
      <h1
        className="font-display text-5xl md:text-7xl text-center leading-tight mb-2"
        style={{ color: COLORS.cream, letterSpacing: '0.02em' }}
      >
        {EVENTS_DATA.eventName}
      </h1>

      {/* Subtítulo */}
      <h2
        className="font-display text-2xl md:text-3xl text-center mb-8"
        style={{ color: COLORS.gold, letterSpacing: '0.03em', fontWeight: 500 }}
      >
        {EVENTS_DATA.eventSubtitle}
      </h2>

      {/* Divisor */}
      <div
        className="mb-12 w-12 h-px"
        style={{ backgroundColor: COLORS.gold }}
      ></div>

      {/* Descripción */}
      <p
        className="text-center max-w-2xl text-lg md:text-xl mb-16 leading-relaxed font-sans"
        style={{ color: COLORS.cream, opacity: 0.85 }}
      >
        {EVENTS_DATA.eventDescription}
      </p>

      {/* Info del evento */}
      <div className="text-center mb-16 space-y-6 font-sans">
        {/* Fecha y hora */}
        <div>
          <p
            className="text-sm uppercase tracking-widest"
            style={{ color: COLORS.gold, letterSpacing: '0.08em' }}
          >
            {EVENTS_DATA.date} • {EVENTS_DATA.time}
          </p>
        </div>

        {/* Lugar */}
        <div>
          <p
            className="font-display text-2xl md:text-3xl mb-3"
            style={{ color: COLORS.cream }}
          >
            {EVENTS_DATA.venue}
          </p>
          <p
            className="text-base md:text-lg"
            style={{ color: COLORS.cream, opacity: 0.75 }}
          >
            {EVENTS_DATA.address}
          </p>
          <p
            className="text-base md:text-lg"
            style={{ color: COLORS.cream, opacity: 0.75 }}
          >
            {EVENTS_DATA.addressLine2}
          </p>
        </div>
      </div>

      {/* Botón CTA */}
      <button
        onClick={handleRSVP}
        className="px-12 py-4 text-sm font-medium transition-all duration-300 uppercase tracking-widest font-sans hover:opacity-90"
        style={{
          backgroundColor: COLORS.gold,
          color: COLORS.dark,
        }}
      >
        Confirmar asistencia
      </button>

      {/* Separador inferior */}
      <div
        className="mt-16 w-12 h-px"
        style={{ backgroundColor: COLORS.gold }}
      ></div>
    </section>
  );
}
