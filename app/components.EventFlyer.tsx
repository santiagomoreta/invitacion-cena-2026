'use client';

import { EVENTS_DATA, COLORS } from './lib.constants';

export function EventFlyer() {
  return (
    <div className="min-h-screen w-full overflow-hidden relative" style={{ backgroundColor: COLORS.dark }}>
      {/* Premium Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${COLORS.dark} 0%, rgba(107, 30, 30, 0.3) 50%, ${COLORS.dark} 100%)`,
          }}
        ></div>

        {/* Accent shapes */}
        <div
          className="absolute -top-20 right-0 w-96 h-96 opacity-20"
          style={{
            backgroundColor: COLORS.gold,
            clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
            filter: 'blur(60px)',
          }}
        ></div>
        <div
          className="absolute -bottom-32 left-0 w-96 h-96 opacity-15"
          style={{
            backgroundColor: COLORS.burgundy,
            clipPath: 'polygon(0 0, 100% 50%, 100% 100%, 0 100%)',
            filter: 'blur(60px)',
          }}
        ></div>

        {/* Decorative lines */}
        <div className="absolute top-20 left-0 w-96 h-1 opacity-30" style={{ background: `linear-gradient(90deg, ${COLORS.gold}, transparent)` }}></div>
        <div className="absolute bottom-32 right-0 w-96 h-1 opacity-20" style={{ background: `linear-gradient(270deg, ${COLORS.gold}, transparent)` }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col p-6 md:p-12 pb-8 md:pb-12 justify-between">
        {/* Top Section - Main Title */}
        <div className="space-y-6 md:space-y-8">
          {/* Year/Month */}
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 max-w-32" style={{ backgroundColor: COLORS.gold }}></div>
            <span className="text-xs md:text-sm uppercase tracking-widest font-light" style={{ color: COLORS.gold }}>
              Diciembre 2026
            </span>
          </div>

          {/* Main Title - Large & Bold */}
          <div className="space-y-2">
            <h1
              className="font-display text-6xl md:text-8xl font-black leading-none"
              style={{
                color: COLORS.cream,
                letterSpacing: '-0.03em',
              }}
            >
              LONGOS
            </h1>
            <h1
              className="font-display text-6xl md:text-8xl font-black leading-none"
              style={{
                color: COLORS.gold,
                letterSpacing: '-0.03em',
                textShadow: `0 0 20px ${COLORS.gold}40`,
              }}
            >
              PUERCOS
            </h1>
          </div>

          {/* Subtitle */}
          <div className="space-y-3">
            <p className="font-display text-2xl md:text-3xl font-light" style={{ color: COLORS.gold, letterSpacing: '0.08em' }}>
              CENA ANUAL 2026
            </p>
            <p className="text-sm md:text-base font-light leading-relaxed max-w-md" style={{ color: COLORS.cream, opacity: 0.85 }}>
              Una noche de celebración, brindis y reencuentro. La cena más esperada del año.
            </p>
          </div>
        </div>

        {/* Middle Section - Event Features Grid (3 cols) */}
        <div className="my-8 md:my-12 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { emoji: '🎁', label: 'Rifas', sub: 'Exclusivas' },
              { emoji: '🏆', label: 'Premios', sub: 'Sorpresas' },
              { emoji: '🍽️', label: 'Cena', sub: 'Premium' },
              { emoji: '🥂', label: 'Brindis', sub: 'Especial' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="text-center py-6 md:py-8 px-3 md:px-4 rounded-sm transition-all duration-300 hover:scale-110 cursor-pointer"
                style={{
                  backgroundColor: `${COLORS.gold}08`,
                  borderTopWidth: '2px',
                  borderTopColor: COLORS.gold,
                  borderBottomWidth: '2px',
                  borderBottomColor: `${COLORS.gold}40`,
                }}
              >
                <div className="text-4xl md:text-5xl mb-3">{item.emoji}</div>
                <p className="font-display text-sm md:text-base font-semibold" style={{ color: COLORS.cream }}>
                  {item.label}
                </p>
                <p className="text-xs uppercase tracking-widest mt-1" style={{ color: COLORS.gold, opacity: 0.8 }}>
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section - Event Details & CTA */}
        <div className="space-y-6 md:space-y-8">
          {/* Event Details - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Date */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: COLORS.gold, opacity: 0.8 }}>
                📅 Fecha
              </p>
              <p className="font-display text-lg md:text-xl font-bold" style={{ color: COLORS.cream }}>
                Sábado<br />19 Diciembre
              </p>
            </div>

            {/* Time */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: COLORS.gold, opacity: 0.8 }}>
                🕘 Hora
              </p>
              <p className="font-display text-lg md:text-xl font-bold" style={{ color: COLORS.cream }}>
                20:00
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: COLORS.gold, opacity: 0.8 }}>
                📍 Lugar
              </p>
              <p className="font-display text-lg md:text-xl font-bold" style={{ color: COLORS.cream }}>
                Romos Bar
              </p>
              <p className="text-xs" style={{ color: COLORS.cream, opacity: 0.75 }}>
                Carabanchel, Madrid
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8 pt-6 md:pt-8 border-t" style={{ borderColor: `${COLORS.gold}30` }}>
            <div>
              <p className="text-xs md:text-sm uppercase tracking-widest font-light mb-2" style={{ color: COLORS.gold, opacity: 0.7 }}>
                9 amigos + invitados
              </p>
              <p className="font-display text-sm md:text-base" style={{ color: COLORS.cream, opacity: 0.9 }}>
                Una noche excepcional
              </p>
            </div>

            <a
              href="/"
              className="inline-flex items-center justify-center gap-3 py-4 px-8 md:py-5 md:px-12 font-black uppercase tracking-widest text-sm md:text-base rounded-sm transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: COLORS.gold,
                color: COLORS.dark,
                boxShadow: `0 10px 30px ${COLORS.gold}30`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 15px 40px ${COLORS.gold}50`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 10px 30px ${COLORS.gold}30`;
              }}
            >
              Confirmar Asistencia
              <span style={{ fontSize: '20px' }}>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
