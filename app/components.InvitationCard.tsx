'use client';

import { useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { EVENTS_DATA, COLORS } from './lib.constants';

export function InvitationCard() {
  const [showCompanions, setShowCompanions] = useState(false);
  const [companions, setCompanions] = useState(0);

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
    <div
      className="w-full max-w-md p-8 md:p-12 rounded-lg border-2"
      style={{
        backgroundColor: COLORS.dark,
        borderColor: COLORS.gold,
      }}
    >
      {/* Título */}
      <h1
        className="font-display text-4xl md:text-5xl text-center mb-2"
        style={{ color: COLORS.gold, letterSpacing: '0.03em' }}
      >
        {EVENTS_DATA.eventName}
      </h1>

      {/* Subtítulo */}
      <h2
        className="font-display text-xl md:text-2xl text-center mb-8"
        style={{ color: COLORS.cream }}
      >
        {EVENTS_DATA.eventSubtitle}
      </h2>

      {/* Divisor */}
      <div
        className="h-px w-12 mx-auto mb-8"
        style={{ backgroundColor: COLORS.gold }}
      ></div>

      {/* Info evento */}
      <div className="space-y-4 mb-8 font-sans">
        {/* Descripción */}
        <p
          className="text-center text-sm md:text-base"
          style={{ color: COLORS.cream, opacity: 0.9 }}
        >
          {EVENTS_DATA.eventDescription}
        </p>

        {/* Fecha */}
        <div className="text-center">
          <p
            className="text-xs uppercase tracking-widest"
            style={{ color: COLORS.gold }}
          >
            📅 {EVENTS_DATA.date}
          </p>
          <p
            className="text-xs uppercase tracking-widest mt-1"
            style={{ color: COLORS.gold }}
          >
            🕐 {EVENTS_DATA.time}
          </p>
        </div>

        {/* Lugar */}
        <div className="text-center">
          <p
            className="font-display text-lg md:text-xl"
            style={{ color: COLORS.cream }}
          >
            {EVENTS_DATA.venue}
          </p>
          <p
            className="text-xs md:text-sm mt-1"
            style={{ color: COLORS.cream, opacity: 0.75 }}
          >
            {EVENTS_DATA.address}
          </p>
          <p
            className="text-xs md:text-sm"
            style={{ color: COLORS.cream, opacity: 0.75 }}
          >
            {EVENTS_DATA.addressLine2}
          </p>
        </div>
      </div>

      {/* Divisor */}
      <div
        className="h-px w-12 mx-auto mb-8"
        style={{ backgroundColor: COLORS.gold }}
      ></div>

      {/* Botones */}
      <div className="space-y-3">
        {/* Botón Confirmar */}
        {!showCompanions ? (
          <button
            onClick={() => setShowCompanions(true)}
            className="w-full py-3 px-4 font-sans font-medium uppercase tracking-wide transition-all"
            style={{
              backgroundColor: COLORS.gold,
              color: COLORS.dark,
            }}
          >
            Confirmar asistencia
          </button>
        ) : (
          <div className="space-y-3">
            {/* Selector de acompañantes */}
            <div>
              <label
                className="block text-xs uppercase tracking-widest font-sans mb-2"
                style={{ color: COLORS.gold }}
              >
                Acompañantes
              </label>
              <select
                value={companions}
                onChange={(e) => setCompanions(parseInt(e.target.value))}
                className="w-full px-3 py-2 font-sans text-sm"
                style={{
                  backgroundColor: COLORS.dark,
                  borderBottomWidth: '1px',
                  borderColor: COLORS.gold,
                  color: COLORS.cream,
                }}
              >
                <option value="0">Solo</option>
                <option value="1">1 acompañante</option>
                <option value="2">2 acompañantes</option>
                <option value="3">3 acompañantes</option>
                <option value="4">4 acompañantes</option>
                <option value="5">5 acompañantes</option>
              </select>
            </div>

            {/* Botones de acción */}
            <button
              onClick={handleConfirm}
              className="w-full py-3 px-4 font-sans font-medium uppercase tracking-wide transition-all flex items-center justify-center gap-2"
              style={{
                backgroundColor: COLORS.gold,
                color: COLORS.dark,
              }}
            >
              <MessageCircle size={18} />
              Confirmar por WhatsApp
            </button>

            <button
              onClick={() => setShowCompanions(false)}
              className="w-full py-2 px-4 font-sans font-medium uppercase tracking-wide"
              style={{
                backgroundColor: 'transparent',
                color: COLORS.gold,
                borderBottomWidth: '1px',
                borderColor: COLORS.gold,
              }}
            >
              Volver
            </button>
          </div>
        )}

        {/* Botón Cómo llegar */}
        <button
          onClick={handleLocation}
          className="w-full py-3 px-4 font-sans font-medium uppercase tracking-wide transition-all flex items-center justify-center gap-2"
          style={{
            backgroundColor: 'transparent',
            color: COLORS.gold,
            borderBottomWidth: '1px',
            borderColor: COLORS.gold,
          }}
        >
          <MapPin size={18} />
          Cómo llegar
        </button>
      </div>

      {/* Footer */}
      <p
        className="text-center text-xs mt-8"
        style={{ color: COLORS.cream, opacity: 0.6 }}
      >
        LONGOS PUERCOS 2026
      </p>
    </div>
  );
}
