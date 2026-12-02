'use client';

import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { EVENTS_DATA, COLORS } from './lib.constants';

export function EventFlyer() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen w-full overflow-hidden relative" style={{ backgroundColor: COLORS.dark }}>
      {/* Geometric background pattern */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Grid pattern subtle */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke={COLORS.gold} strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Large geometric shapes */}
        <div
          className="absolute -top-40 -right-40 w-96 h-96 opacity-10 mix-blend-screen"
          style={{
            backgroundColor: COLORS.gold,
            clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 85%)',
          }}
        ></div>
        <div
          className="absolute -bottom-32 -left-32 w-80 h-80 opacity-10 mix-blend-screen"
          style={{
            backgroundColor: COLORS.burgundy,
            clipPath: 'polygon(15% 0, 100% 15%, 100% 100%, 0 100%)',
          }}
        ></div>

        {/* Gradient lines */}
        <div
          className="absolute top-1/3 left-0 w-96 h-1 opacity-30"
          style={{
            background: `linear-gradient(90deg, ${COLORS.gold}, transparent)`,
          }}
        ></div>
        <div
          className="absolute bottom-1/4 right-0 w-96 h-1 opacity-20"
          style={{
            background: `linear-gradient(270deg, ${COLORS.gold}, transparent)`,
          }}
        ></div>
      </div>

      {/* Main Content - Asymmetric Layout */}
      <div className="relative z-10 min-h-screen flex flex-col md:flex-row items-stretch">
        {/* Left Section - Text Heavy */}
        <div className="w-full md:w-1/2 flex flex-col justify-between p-8 md:p-16 py-12 md:py-20">
          {/* Top Content */}
          <div className="space-y-8 md:space-y-12">
            {/* Tagline */}
            <div>
              <p
                className="text-xs md:text-sm uppercase tracking-widest font-light mb-6"
                style={{ color: `${COLORS.gold}` }}
              >
                Diciembre 2026
              </p>
              <div className="h-1 w-16" style={{ backgroundColor: COLORS.gold }}></div>
            </div>

            {/* Main Title - Stacked */}
            <div className="space-y-3">
              <h1
                className="font-display text-5xl md:text-6xl font-black leading-tight"
                style={{
                  color: COLORS.cream,
                  letterSpacing: '-0.02em',
                }}
              >
                LONGOS
              </h1>
              <h1
                className="font-display text-5xl md:text-6xl font-black leading-tight"
                style={{
                  color: COLORS.gold,
                  letterSpacing: '-0.02em',
                }}
              >
                PUERCOS
              </h1>
              <p
                className="font-display text-xl md:text-2xl font-light mt-4"
                style={{
                  color: `${COLORS.cream}`,
                  opacity: 0.75,
                  letterSpacing: '0.08em',
                }}
              >
                CENA ANUAL
              </p>
            </div>

            {/* Description */}
            <p
              className="text-sm md:text-base font-light leading-relaxed max-w-sm"
              style={{ color: COLORS.cream, opacity: 0.85 }}
            >
              Una noche de celebración, brindis y reencuentro. La cena más esperada del año para los Longos Puercos.
            </p>

            {/* Key Details */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ backgroundColor: `${COLORS.gold}20`, borderWidth: '1px', borderColor: COLORS.gold }}
                >
                  <span style={{ color: COLORS.gold, fontSize: '18px' }}>📅</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest" style={{ color: COLORS.gold, opacity: 0.7 }}>
                    Fecha
                  </p>
                  <p className="font-semibold text-sm md:text-base" style={{ color: COLORS.cream }}>
                    Sábado, 19 Diciembre
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ backgroundColor: `${COLORS.gold}20`, borderWidth: '1px', borderColor: COLORS.gold }}
                >
                  <span style={{ color: COLORS.gold, fontSize: '18px' }}>🕘</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest" style={{ color: COLORS.gold, opacity: 0.7 }}>
                    Hora
                  </p>
                  <p className="font-semibold text-sm md:text-base" style={{ color: COLORS.cream }}>
                    20:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ backgroundColor: `${COLORS.gold}20`, borderWidth: '1px', borderColor: COLORS.gold }}
                >
                  <span style={{ color: COLORS.gold, fontSize: '18px' }}>📍</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest" style={{ color: COLORS.gold, opacity: 0.7 }}>
                    Lugar
                  </p>
                  <p className="font-semibold text-sm md:text-base" style={{ color: COLORS.cream }}>
                    {EVENTS_DATA.venue}
                  </p>
                  <p className="text-xs" style={{ color: COLORS.cream, opacity: 0.7 }}>
                    {EVENTS_DATA.addressLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 md:mt-0">
            <a
              href="/"
              className="inline-flex items-center gap-3 py-3 px-6 md:py-4 md:px-8 font-semibold uppercase tracking-widest text-sm md:text-base transition-all duration-300 group"
              style={{
                backgroundColor: COLORS.gold,
                color: COLORS.dark,
                borderRadius: '2px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              Confirmar
              <ChevronRight size={20} />
            </a>
          </div>
        </div>

        {/* Right Section - Visual Grid */}
        <div className="w-full md:w-1/2 relative flex flex-col p-8 md:p-16 py-12 md:py-20">
          {/* Background accent */}
          <div
            className="absolute top-0 right-0 w-full h-full opacity-20"
            style={{
              background: `linear-gradient(135deg, ${COLORS.gold}, transparent)`,
            }}
          ></div>

          {/* Grid of event features */}
          <div className="relative z-10 grid grid-cols-2 gap-4 md:gap-6 h-full">
            {[
              { title: 'Rifas', subtitle: 'Exclusivas', icon: '🎁' },
              { title: 'Premios', subtitle: 'Sorpresas', icon: '🏆' },
              { title: 'Cena', subtitle: 'Premium', icon: '🍽️' },
              { title: 'Brindis', subtitle: 'Especial', icon: '🥂' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative group cursor-pointer"
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card background */}
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    backgroundColor: `${COLORS.gold}10`,
                    borderWidth: '1px',
                    borderColor: hoveredCard === idx ? COLORS.gold : `${COLORS.gold}30`,
                  }}
                ></div>

                {/* Card content */}
                <div className="relative p-6 md:p-8 flex flex-col items-center justify-center text-center h-full space-y-3 md:space-y-4 transition-all duration-300 group-hover:translate-y-[-4px]">
                  <div className="text-4xl md:text-5xl">{item.icon}</div>
                  <div>
                    <p className="font-display text-lg md:text-xl font-bold" style={{ color: COLORS.cream }}>
                      {item.title}
                    </p>
                    <p
                      className="text-xs md:text-sm uppercase tracking-widest font-light"
                      style={{ color: COLORS.gold, opacity: 0.8 }}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Border animation on hover */}
                <div
                  className="absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300"
                  style={{
                    borderWidth: '2px',
                    borderColor: hoveredCard === idx ? COLORS.gold : 'transparent',
                    opacity: hoveredCard === idx ? 1 : 0,
                  }}
                ></div>
              </div>
            ))}
          </div>

          {/* Bottom accent text */}
          <div className="relative z-10 mt-auto pt-8 md:pt-12">
            <p
              className="text-xs md:text-sm uppercase tracking-widest font-light"
              style={{ color: `${COLORS.gold}`, opacity: 0.6 }}
            >
              Una noche excepcional
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Divider */}
      <div
        className="md:hidden h-px w-full"
        style={{ backgroundColor: `${COLORS.gold}20` }}
      ></div>
    </div>
  );
}
