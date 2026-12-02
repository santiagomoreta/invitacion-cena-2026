'use client';

import { useState } from 'react';
import { MapPin, MessageCircle, Users } from 'lucide-react';
import { EVENTS_DATA, COLORS } from './lib.constants';

export function InvitationCard() {
  const [showCompanions, setShowCompanions] = useState(false);
  const [companions, setCompanions] = useState(0);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const handleConfirm = () => {
    const message = `Confirmo mi asistencia a la CENA ANUAL LONGOS PUERCOS 2026 el ${EVENTS_DATA.date} a las ${EVENTS_DATA.time}. ${companions > 0 ? `Con ${companions} acompañante${companions > 1 ? 's' : ''}.` : ''}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  const handleLocation = () => {
    const coords = `${EVENTS_DATA.coordinates.lat},${EVENTS_DATA.coordinates.lng}`;
    window.open(`https://maps.google.com/?q=${coords}`, '_blank');
  };

  return (
    <div className="min-h-screen w-full overflow-hidden relative" style={{ backgroundColor: COLORS.dark }}>
      {/* Premium Background with Cinematic Effect */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Background gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(15, 17, 21, 0.85) 0%, rgba(107, 30, 30, 0.4) 50%, rgba(15, 17, 21, 0.85) 100%)`,
            backdropFilter: 'blur(1px)',
          }}
        ></div>

        {/* Cinematic lighting gradients */}
        <div
          className="absolute -top-40 left-1/4 w-96 h-96 blur-3xl opacity-30"
          style={{
            backgroundColor: COLORS.gold,
          }}
        ></div>
        <div
          className="absolute -bottom-40 right-1/4 w-96 h-96 blur-3xl opacity-20"
          style={{
            backgroundColor: COLORS.burgundy,
          }}
        ></div>

        {/* Bokeh lights */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-3xl"
              style={{
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                left: `${(i * 20) % 100}%`,
                top: `${(i * 15) % 100}%`,
                backgroundColor: COLORS.gold,
                opacity: 0.08 - i * 0.01,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-between px-4 md:px-6 py-8 md:py-16">
        {/* Top Section - Logo & Title */}
        <div className="w-full max-w-4xl mx-auto text-center space-y-6 md:space-y-8 pt-6 md:pt-12">
          {/* Tagline */}
          <div>
            <p
              className="text-xs md:text-sm uppercase tracking-widest font-light"
              style={{ color: COLORS.gold, letterSpacing: '0.15em' }}
            >
              Diciembre 2026
            </p>
          </div>

          {/* Logo with Crown */}
          <div className="space-y-6">
            {/* Crown emoji */}
            <div className="text-6xl md:text-7xl animate-bounce" style={{ animationDuration: '2s' }}>
              👑
            </div>

            {/* Main Title */}
            <div className="space-y-3">
              <h1
                className="font-display text-5xl md:text-7xl font-black leading-tight"
                style={{
                  color: COLORS.cream,
                  letterSpacing: '-0.02em',
                  textShadow: `0 0 30px ${COLORS.gold}60`,
                }}
              >
                LONGOS
              </h1>
              <h1
                className="font-display text-5xl md:text-7xl font-black leading-tight"
                style={{
                  color: COLORS.gold,
                  letterSpacing: '-0.02em',
                  textShadow: `0 0 40px ${COLORS.gold}80`,
                }}
              >
                PUERCOS
              </h1>
            </div>

            {/* Subtitle */}
            <p
              className="font-display text-xl md:text-2xl font-semibold"
              style={{
                color: COLORS.gold,
                letterSpacing: '0.08em',
              }}
            >
              CENA ANUAL 2026
            </p>

            {/* Description */}
            <p
              className="text-sm md:text-base font-light leading-relaxed mx-auto max-w-2xl"
              style={{ color: COLORS.cream, opacity: 0.9 }}
            >
              Una noche para brindar, reencontrarnos y crear nuevos recuerdos.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 my-8 md:my-12">
            {[
              { emoji: '🎁', text: 'Rifas\nExclusivas' },
              { emoji: '🏆', text: 'Premios y\nReconocimientos' },
              { emoji: '🍻', text: 'Cena\ny Copas' },
              { emoji: '🎲', text: 'Juegos\ny Sorpresas' },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="rounded-full p-4 md:p-6 flex flex-col items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  backgroundColor: `${COLORS.gold}15`,
                  borderWidth: '2px',
                  borderColor: COLORS.gold,
                  aspectRatio: '1',
                }}
              >
                <div className="text-3xl md:text-4xl mb-2">{feature.emoji}</div>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wide" style={{ color: COLORS.cream, textAlign: 'center', lineHeight: '1.3' }}>
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Section - Event Details */}
        <div className="w-full max-w-4xl mx-auto my-6 md:my-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Date */}
            <div
              className="p-6 md:p-8 rounded-lg text-center"
              style={{
                backgroundColor: `${COLORS.gold}10`,
                borderWidth: '2px',
                borderColor: COLORS.gold,
              }}
            >
              <p className="text-xs md:text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: COLORS.gold }}>
                📅 Fecha
              </p>
              <p className="font-display text-lg md:text-xl font-bold" style={{ color: COLORS.cream }}>
                Sábado<br />19 Diciembre
              </p>
            </div>

            {/* Time */}
            <div
              className="p-6 md:p-8 rounded-lg text-center"
              style={{
                backgroundColor: `${COLORS.gold}10`,
                borderWidth: '2px',
                borderColor: COLORS.gold,
              }}
            >
              <p className="text-xs md:text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: COLORS.gold }}>
                🕘 Hora
              </p>
              <p className="font-display text-lg md:text-xl font-bold" style={{ color: COLORS.cream }}>
                20:00
              </p>
            </div>

            {/* Location with Button */}
            <div
              className="p-6 md:p-8 rounded-lg relative"
              style={{
                backgroundColor: `${COLORS.gold}10`,
                borderWidth: '2px',
                borderColor: COLORS.gold,
              }}
            >
              <p className="text-xs md:text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: COLORS.gold }}>
                📍 Lugar
              </p>
              <p className="font-display text-lg md:text-xl font-bold mb-4" style={{ color: COLORS.cream }}>
                Romos Bar
              </p>
              <p className="text-xs md:text-sm mb-4" style={{ color: COLORS.cream, opacity: 0.8 }}>
                {EVENTS_DATA.address}
              </p>
              <p className="text-xs md:text-sm mb-4" style={{ color: COLORS.cream, opacity: 0.8 }}>
                {EVENTS_DATA.addressLine2}
              </p>
              <button
                onClick={handleLocation}
                className="w-full py-2 px-4 rounded-sm font-semibold uppercase tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-2"
                style={{
                  backgroundColor: hoveredButton === 'location' ? `${COLORS.gold}E6` : COLORS.gold,
                  color: COLORS.dark,
                  transform: hoveredButton === 'location' ? 'translateY(-2px)' : 'translateY(0)',
                  boxShadow: hoveredButton === 'location' ? `0 8px 16px ${COLORS.gold}30` : '0 4px 8px rgba(0,0,0,0.3)',
                }}
                onMouseEnter={() => setHoveredButton('location')}
                onMouseLeave={() => setHoveredButton(null)}
              >
                <MapPin size={16} />
                Cómo Llegar
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section - CTA Buttons */}
        <div className="w-full max-w-2xl mx-auto space-y-4 md:space-y-6 pb-8 md:pb-12">
          {!showCompanions ? (
            <>
              {/* Main Confirm Button */}
              <button
                onClick={() => setShowCompanions(true)}
                onMouseEnter={() => setHoveredButton('confirm')}
                onMouseLeave={() => setHoveredButton(null)}
                className="w-full py-5 px-8 md:py-6 md:px-12 rounded-sm font-black uppercase tracking-widest text-base md:text-lg transition-all duration-300 flex items-center justify-center gap-3"
                style={{
                  backgroundColor: hoveredButton === 'confirm' ? `${COLORS.gold}E6` : COLORS.gold,
                  color: COLORS.dark,
                  transform: hoveredButton === 'confirm' ? 'translateY(-3px)' : 'translateY(0)',
                  boxShadow: hoveredButton === 'confirm' ? `0 16px 32px ${COLORS.gold}50` : `0 8px 20px ${COLORS.gold}30`,
                }}
              >
                <Users size={22} />
                Confirmar Asistencia
              </button>

              {/* Limited spots info */}
              <p className="text-center text-xs md:text-sm uppercase tracking-widest" style={{ color: COLORS.gold, opacity: 0.7 }}>
                Plazas Limitadas
              </p>
            </>
          ) : (
            <>
              {/* Companions Selection */}
              <div className="bg-opacity-10 backdrop-blur-sm rounded-lg p-6 md:p-8" style={{ backgroundColor: `${COLORS.gold}15`, borderWidth: '1px', borderColor: `${COLORS.gold}40` }}>
                <label
                  className="block text-xs md:text-sm uppercase tracking-widest font-semibold mb-6 text-center"
                  style={{ color: COLORS.gold, letterSpacing: '0.15em' }}
                >
                  Número de Acompañantes
                </label>
                <div className="flex gap-3 justify-center flex-wrap mb-6">
                  {[0, 1, 2].map((num) => (
                    <button
                      key={num}
                      onClick={() => setCompanions(num)}
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full font-semibold transition-all duration-300 flex items-center justify-center text-base md:text-lg"
                      style={{
                        backgroundColor: companions === num ? COLORS.gold : `${COLORS.gold}20`,
                        color: companions === num ? COLORS.dark : COLORS.gold,
                        borderWidth: '2px',
                        borderColor: companions === num ? COLORS.gold : `${COLORS.gold}40`,
                        transform: companions === num ? 'scale(1.1)' : 'scale(1)',
                        boxShadow: companions === num ? `0 0 20px ${COLORS.gold}50` : 'none',
                      }}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                {/* Confirm WhatsApp Button */}
                <button
                  onClick={handleConfirm}
                  onMouseEnter={() => setHoveredButton('whatsapp')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="w-full py-4 px-8 md:py-5 md:px-12 rounded-sm font-black uppercase tracking-widest text-sm md:text-base transition-all duration-300 flex items-center justify-center gap-3"
                  style={{
                    backgroundColor: hoveredButton === 'whatsapp' ? `${COLORS.gold}E6` : COLORS.gold,
                    color: COLORS.dark,
                    transform: hoveredButton === 'whatsapp' ? 'translateY(-3px)' : 'translateY(0)',
                    boxShadow: hoveredButton === 'whatsapp' ? `0 16px 32px ${COLORS.gold}50` : `0 8px 20px ${COLORS.gold}30`,
                  }}
                >
                  <MessageCircle size={20} />
                  Confirmar por WhatsApp
                </button>

                {/* Back Button */}
                <button
                  onClick={() => setShowCompanions(false)}
                  className="w-full mt-4 py-3 px-6 rounded-sm font-semibold uppercase tracking-widest text-xs md:text-sm transition-all duration-300"
                  style={{
                    backgroundColor: 'transparent',
                    color: COLORS.gold,
                    borderBottomWidth: '2px',
                    borderColor: COLORS.gold,
                    opacity: 0.8,
                  }}
                >
                  Volver
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
