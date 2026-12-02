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
    <div className="min-h-screen flex items-center justify-center p-4 md:p-6" style={{ backgroundColor: COLORS.dark }}>
      {/* Elemento decorativo de fondo sutil */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute top-20 right-32 w-80 h-80 rounded-full blur-3xl"
          style={{ backgroundColor: COLORS.gold }}
        ></div>
        <div
          className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: COLORS.burgundy }}
        ></div>
      </div>

      {/* Tarjeta principal */}
      <div
        className="w-full max-w-3xl relative z-10 overflow-hidden"
        style={{
          backgroundColor: COLORS.dark,
          borderWidth: '1px',
          borderColor: `${COLORS.gold}25`,
        }}
      >
        {/* Border decorativo superior */}
        <div
          className="h-1"
          style={{
            background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          }}
        ></div>

        {/* Contenido */}
        <div className="p-8 md:p-20 space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-8">
            {/* Supratítulo */}
            <div>
              <p
                className="text-xs md:text-sm uppercase tracking-widest font-light"
                style={{ color: `${COLORS.gold}`, letterSpacing: '0.2em' }}
              >
                Diciembre, 2026
              </p>
            </div>

            {/* Título principal */}
            <div className="space-y-6">
              <h1
                className="font-display text-6xl md:text-8xl font-bold leading-tight"
                style={{ color: COLORS.cream, letterSpacing: '-0.02em' }}
              >
                LONGOS<br />PUERCOS
              </h1>
              <h2
                className="font-display text-2xl md:text-3xl font-light"
                style={{ color: `${COLORS.gold}`, letterSpacing: '0.08em' }}
              >
                Cena Anual
              </h2>
            </div>

            {/* Descripción elegante */}
            <p
              className="text-sm md:text-base font-light leading-relaxed max-w-lg mx-auto"
              style={{ color: `${COLORS.cream}`, opacity: 0.85 }}
            >
              Una noche para brindar, reencontrarnos y crear nuevos recuerdos.
            </p>
          </div>

          {/* Divisor sutil */}
          <div
            className="h-px w-12 mx-auto"
            style={{ backgroundColor: `${COLORS.gold}40` }}
          ></div>

          {/* Información del evento */}
          <div className="space-y-6">
            {/* Fecha y hora */}
            <div
              className="text-center space-y-2 py-4"
              style={{ borderTopWidth: '1px', borderBottomWidth: '1px', borderColor: `${COLORS.gold}20` }}
            >
              <p
                className="text-xs uppercase tracking-widest font-light"
                style={{ color: `${COLORS.gold}80` }}
              >
                Sábado
              </p>
              <p
                className="font-display text-3xl md:text-4xl font-semibold"
                style={{ color: COLORS.cream }}
              >
                19 de Diciembre
              </p>
              <p
                className="text-sm font-light"
                style={{ color: `${COLORS.cream}`, opacity: 0.75 }}
              >
                20:00
              </p>
            </div>

            {/* Ubicación */}
            <div className="text-center space-y-4">
              <div className="flex justify-center" style={{ color: COLORS.gold }}>
                <MapPin size={20} />
              </div>
              <div className="space-y-1">
                <p
                  className="font-display text-xl md:text-2xl font-semibold"
                  style={{ color: COLORS.cream }}
                >
                  {EVENTS_DATA.venue}
                </p>
                <p
                  className="text-sm font-light"
                  style={{ color: `${COLORS.cream}`, opacity: 0.75 }}
                >
                  {EVENTS_DATA.address}
                </p>
                <p
                  className="text-sm font-light"
                  style={{ color: `${COLORS.cream}`, opacity: 0.75 }}
                >
                  {EVENTS_DATA.addressLine2}
                </p>
              </div>
            </div>
          </div>

          {/* Divisor sutil */}
          <div
            className="h-px w-12 mx-auto"
            style={{ backgroundColor: `${COLORS.gold}40` }}
          ></div>

          {/* Botones */}
          <div className="space-y-3 pt-4">
            {!showCompanions ? (
              <>
                {/* Botón Confirmar */}
                <button
                  onClick={() => setShowCompanions(true)}
                  onMouseEnter={() => setHoveredButton('confirm')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="w-full py-4 px-8 rounded-sm font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 text-sm md:text-base"
                  style={{
                    backgroundColor: hoveredButton === 'confirm' ? `${COLORS.gold}E6` : COLORS.gold,
                    color: COLORS.dark,
                    transform: hoveredButton === 'confirm' ? 'translateY(-1px)' : 'translateY(0)',
                    boxShadow: hoveredButton === 'confirm' ? `0 16px 32px ${COLORS.gold}25` : `0 8px 16px ${COLORS.gold}15`,
                    letterSpacing: '0.08em',
                  }}
                >
                  <Users size={18} />
                  Confirmar asistencia
                </button>

                {/* Botón Cómo llegar */}
                <button
                  onClick={handleLocation}
                  onMouseEnter={() => setHoveredButton('location')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="w-full py-4 px-8 rounded-sm font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 text-sm md:text-base"
                  style={{
                    borderWidth: '1px',
                    borderColor: hoveredButton === 'location' ? COLORS.gold : `${COLORS.gold}50`,
                    backgroundColor: hoveredButton === 'location' ? `${COLORS.gold}10` : 'transparent',
                    color: COLORS.gold,
                    transform: hoveredButton === 'location' ? 'translateY(-1px)' : 'translateY(0)',
                    boxShadow: hoveredButton === 'location' ? `0 8px 16px ${COLORS.gold}10` : 'none',
                    letterSpacing: '0.08em',
                  }}
                >
                  <MapPin size={18} />
                  Cómo llegar
                </button>
              </>
            ) : (
              <>
                {/* Panel de acompañantes */}
                <div className="space-y-6 py-6">
                  <div className="text-center">
                    <label
                      className="block text-xs uppercase tracking-widest font-semibold mb-6"
                      style={{ color: COLORS.gold, letterSpacing: '0.15em' }}
                    >
                      Número de acompañantes
                    </label>
                    <div className="flex gap-3 justify-center flex-wrap">
                      {[0, 1, 2].map((num) => (
                        <button
                          key={num}
                          onClick={() => setCompanions(num)}
                          className="w-14 h-14 rounded-full font-semibold transition-all duration-300 flex items-center justify-center text-base"
                          style={{
                            backgroundColor: companions === num ? COLORS.gold : `${COLORS.gold}15`,
                            color: companions === num ? COLORS.dark : COLORS.gold,
                            borderWidth: '1px',
                            borderColor: companions === num ? COLORS.gold : `${COLORS.gold}40`,
                            transform: companions === num ? 'scale(1.1)' : 'scale(1)',
                            fontWeight: companions === num ? '600' : '400',
                          }}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Botón Confirmar por WhatsApp */}
                  <button
                    onClick={handleConfirm}
                    onMouseEnter={() => setHoveredButton('whatsapp')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="py-4 px-8 rounded-sm font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 text-sm md:text-base mx-auto max-w-xs md:max-w-full md:w-full"
                    style={{
                      backgroundColor: hoveredButton === 'whatsapp' ? `${COLORS.gold}E6` : COLORS.gold,
                      color: COLORS.dark,
                      transform: hoveredButton === 'whatsapp' ? 'translateY(-1px)' : 'translateY(0)',
                      boxShadow: hoveredButton === 'whatsapp' ? `0 16px 32px ${COLORS.gold}25` : `0 8px 16px ${COLORS.gold}15`,
                      letterSpacing: '0.08em',
                    }}
                  >
                    <MessageCircle size={18} />
                    Confirmar por WhatsApp
                  </button>

                  {/* Botón Volver */}
                  <button
                    onClick={() => setShowCompanions(false)}
                    className="py-3 px-8 rounded-sm font-semibold uppercase tracking-widest text-xs md:text-sm transition-all duration-300 mx-auto max-w-xs md:max-w-full md:w-full"
                    style={{
                      backgroundColor: 'transparent',
                      color: COLORS.gold,
                      borderBottomWidth: '1px',
                      borderColor: COLORS.gold,
                      letterSpacing: '0.08em',
                      opacity: 0.7,
                    }}
                  >
                    Volver
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Border decorativo inferior */}
        <div
          className="h-1"
          style={{
            background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          }}
        ></div>
      </div>
    </div>
  );
}
