'use client';

import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { EVENTS_DATA, COLORS } from './lib.constants';

export function EventFlyer() {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    // Generate confetti particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-hidden relative" style={{ backgroundColor: COLORS.dark }}>
      {/* Premium Background with Cinematic Gradient */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Dark overlay base */}
        <div className="absolute inset-0" style={{ backgroundColor: COLORS.dark }}></div>

        {/* Cinematic lighting gradients */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 blur-3xl opacity-30"
          style={{
            backgroundColor: COLORS.gold,
            animation: 'pulse 6s ease-in-out infinite',
          }}
        ></div>
        <div
          className="absolute -top-20 right-1/3 w-80 h-80 blur-3xl opacity-20"
          style={{
            backgroundColor: '#FF6B35',
            animation: 'pulse 8s ease-in-out infinite 1s',
          }}
        ></div>
        <div
          className="absolute bottom-0 left-0 w-96 h-96 blur-3xl opacity-25"
          style={{
            backgroundColor: COLORS.burgundy,
            animation: 'pulse 7s ease-in-out infinite 2s',
          }}
        ></div>

        {/* Bokeh lights effect */}
        <div className="absolute inset-0 opacity-50">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-2xl"
              style={{
                width: `${80 + i * 30}px`,
                height: `${80 + i * 30}px`,
                left: `${(i * 15) % 100}%`,
                top: `${(i * 20) % 100}%`,
                backgroundColor: COLORS.gold,
                opacity: 0.1 - i * 0.01,
                animation: `float ${8 + i}s ease-in-out infinite`,
              }}
            ></div>
          ))}
        </div>

        {/* Animated confetti/particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: '-10px',
              backgroundColor: particle.id % 3 === 0 ? COLORS.gold : COLORS.cream,
              opacity: 0.6,
              animation: `fall ${3 + Math.random() * 2}s linear infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 md:px-6 py-12 md:py-20">
        {/* Decorative top element */}
        <div className="mb-8 md:mb-12 flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: `${COLORS.gold}60` }}></div>
          <Sparkles size={24} style={{ color: COLORS.gold }} />
          <div className="h-px flex-1" style={{ backgroundColor: `${COLORS.gold}60` }}></div>
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-6 md:space-y-8 max-w-4xl mx-auto">
          {/* Main Headline - Extra Large */}
          <div className="space-y-4">
            <h1
              className="font-display text-7xl md:text-9xl font-black leading-tight tracking-tighter"
              style={{
                color: COLORS.cream,
                textShadow: `0 0 30px ${COLORS.gold}60, 0 0 60px ${COLORS.gold}30`,
                letterSpacing: '-0.03em',
              }}
            >
              LONGOS
            </h1>
            <h1
              className="font-display text-7xl md:text-9xl font-black leading-tight tracking-tighter"
              style={{
                background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.cream})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: `0 0 20px ${COLORS.gold}40`,
                letterSpacing: '-0.03em',
              }}
            >
              PUERCOS
            </h1>
          </div>

          {/* Subtitle */}
          <div className="space-y-3 py-4 md:py-6">
            <p
              className="font-display text-3xl md:text-5xl font-light"
              style={{ color: COLORS.gold, letterSpacing: '0.08em' }}
            >
              CENA ANUAL
            </p>
            <p
              className="font-display text-2xl md:text-4xl font-semibold"
              style={{
                color: COLORS.cream,
                opacity: 0.95,
              }}
            >
              2026
            </p>
          </div>

          {/* Divider */}
          <div
            className="h-px w-20 mx-auto my-4 md:my-6"
            style={{ backgroundColor: `${COLORS.gold}80` }}
          ></div>

          {/* Event Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 my-8 md:my-12 px-4">
            {[
              { emoji: '🎁', text: 'Rifas\nExclusivas' },
              { emoji: '🏆', text: 'Premios' },
              { emoji: '🍻', text: 'Cena y\nCopas' },
              { emoji: '🎉', text: 'Juegos y\nSorpresas' },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="backdrop-blur-md rounded-lg p-4 md:p-6 border transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: `rgba(200, 169, 107, 0.08)`,
                  borderColor: `${COLORS.gold}40`,
                  borderWidth: '1px',
                }}
              >
                <div className="text-3xl md:text-4xl mb-2">{feature.emoji}</div>
                <p
                  className="font-semibold text-sm md:text-base uppercase tracking-wide"
                  style={{ color: COLORS.cream, lineHeight: '1.4' }}
                >
                  {feature.text}
                </p>
              </div>
            ))}
          </div>

          {/* Event Details */}
          <div className="space-y-6 md:space-y-8 my-12 md:my-16">
            {/* Date & Time */}
            <div
              className="backdrop-blur-xl rounded-2xl p-8 md:p-10 border mx-auto max-w-2xl"
              style={{
                backgroundColor: `rgba(107, 30, 30, 0.15)`,
                borderColor: `${COLORS.gold}50`,
                borderWidth: '1px',
                boxShadow: `0 8px 32px ${COLORS.gold}15`,
              }}
            >
              <div className="space-y-4">
                <p
                  className="font-display text-2xl md:text-3xl font-bold"
                  style={{
                    color: COLORS.gold,
                    textShadow: `0 0 20px ${COLORS.gold}30`,
                  }}
                >
                  Sábado, 19 de Diciembre
                </p>
                <p
                  className="font-display text-5xl md:text-6xl font-black"
                  style={{
                    color: COLORS.cream,
                    textShadow: `0 0 30px ${COLORS.gold}40`,
                  }}
                >
                  20:00
                </p>
              </div>
            </div>

            {/* Location */}
            <div
              className="backdrop-blur-xl rounded-2xl p-8 md:p-10 border mx-auto max-w-2xl"
              style={{
                backgroundColor: `rgba(200, 169, 107, 0.08)`,
                borderColor: `${COLORS.gold}40`,
                borderWidth: '1px',
                boxShadow: `0 8px 32px ${COLORS.gold}10`,
              }}
            >
              <div className="space-y-3">
                <p
                  className="font-semibold text-sm uppercase tracking-widest"
                  style={{ color: COLORS.gold, opacity: 0.8 }}
                >
                  Ubicación
                </p>
                <p
                  className="font-display text-2xl md:text-3xl font-bold"
                  style={{ color: COLORS.cream }}
                >
                  {EVENTS_DATA.venue}
                </p>
                <p
                  className="text-sm md:text-base font-light"
                  style={{ color: COLORS.cream, opacity: 0.8 }}
                >
                  {EVENTS_DATA.address}
                </p>
                <p
                  className="text-sm md:text-base font-light"
                  style={{ color: COLORS.cream, opacity: 0.8 }}
                >
                  {EVENTS_DATA.addressLine2}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-12 md:mt-16">
            <a
              href="/"
              className="inline-block py-5 px-12 md:px-16 rounded-sm font-black uppercase tracking-widest text-base md:text-lg transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: COLORS.gold,
                color: COLORS.dark,
                boxShadow: `0 0 40px ${COLORS.gold}50, 0 20px 40px ${COLORS.gold}25`,
                textShadow: `0 0 10px ${COLORS.gold}30`,
              }}
            >
              Confirmar Asistencia
            </a>
          </div>
        </div>

        {/* Decorative bottom element */}
        <div className="mt-16 md:mt-24 flex items-center gap-4">
          <div className="h-px flex-1" style={{ backgroundColor: `${COLORS.gold}60` }}></div>
          <Sparkles size={20} style={{ color: COLORS.gold }} />
          <div className="h-px flex-1" style={{ backgroundColor: `${COLORS.gold}60` }}></div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.1;
          }
          25% {
            transform: translateY(-25vh) translateX(20px);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-50vh) translateX(-20px);
            opacity: 0.1;
          }
          75% {
            transform: translateY(-75vh) translateX(10px);
            opacity: 0.15;
          }
          100% {
            transform: translateY(-100vh) translateX(0);
            opacity: 0;
          }
        }

        @keyframes fall {
          0% {
            transform: translateY(0) rotateZ(0deg);
            opacity: 0.8;
          }
          100% {
            transform: translateY(100vh) rotateZ(360deg);
            opacity: 0;
          }
        }

        @media (max-width: 768px) {
          @keyframes fall {
            0% {
              transform: translateY(0) rotateZ(0deg);
              opacity: 0.6;
            }
            100% {
              transform: translateY(100vh) rotateZ(360deg);
              opacity: 0;
            }
          }
        }
      `}</style>
    </div>
  );
}
