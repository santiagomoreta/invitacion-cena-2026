'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ConfirmationModal } from './components.ConfirmationModal';
import { EVENTS_DATA, COLORS } from './lib.constants';

export function InteractiveFlyerImage() {
  const [showModal, setShowModal] = useState(false);
  const [companions, setCompanions] = useState(0);
  const [showCompanions, setShowCompanions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Actualizar el ancho del contenedor cuando cambie
  const handleResize = () => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLocation = () => {
    const coords = `${EVENTS_DATA.coordinates.lat},${EVENTS_DATA.coordinates.lng}`;
    window.open(`https://maps.google.com/?q=${coords}`, '_blank');
  };

  const handleConfirmClick = () => {
    setShowCompanions(true);
  };

  const handleCompanionSelect = (num: number) => {
    setCompanions(num);
    setShowCompanions(false);
    setShowModal(true);
  };

  const handleModalSuccess = () => {
    setShowModal(false);
    setShowCompanions(false);
    setCompanions(0);
    alert('¡Confirmación guardada! Te veremos en la cena. 🎉');
  };

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full max-w-6xl mx-auto"
        style={{
          aspectRatio: '768 / 1024', // Proporción de la imagen
          backgroundColor: COLORS.dark,
        }}
      >
        {/* Imagen del flyer */}
        <Image
          src="/flyer.png"
          alt="LONGOS PUERCOS Cena Anual 2026"
          fill
          priority
          className="object-cover"
        />

        {/* BOTÓN 1: CONFIRMAR ASISTENCIA */}
        {/* Posicionado sobre el botón dorado "CONFIRMAR ASISTENCIA" */}
        {/* Aproximadamente en el centro-bajo del flyer */}
        <button
          onClick={handleConfirmClick}
          className="absolute cursor-pointer transition-opacity hover:opacity-50 group"
          style={{
            /* Posición responsiva basada en porcentajes */
            /* El botón está aproximadamente en: 70% desde arriba, 50% desde la izquierda */
            top: '73%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '50%',
            height: '7%',
            backgroundColor: 'transparent',
            border: 'none',
            zIndex: 20,
          }}
          title="Haz clic para confirmar tu asistencia"
        >
          {/* Overlay visual para debug (opcional) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="w-full h-full border-2 border-blue-500 opacity-30" />
          )}
        </button>

        {/* BOTÓN 2: ROMOS BAR / CÓMO LLEGAR */}
        {/* Posicionado sobre la dirección "ROMOS BAR" */}
        {/* Aproximadamente en la tercera parte inferior del flyer */}
        <button
          onClick={handleLocation}
          className="absolute cursor-pointer transition-opacity hover:opacity-50 group"
          style={{
            /* Ubicación en el info box de dirección */
            /* Aproximadamente 55% desde arriba, 80% desde la izquierda */
            top: '56%',
            right: '8%',
            width: '20%',
            height: '8%',
            backgroundColor: 'transparent',
            border: 'none',
            zIndex: 20,
          }}
          title="Haz clic para ver ubicación en Google Maps"
        >
          {/* Overlay visual para debug (opcional) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="w-full h-full border-2 border-green-500 opacity-30" />
          )}
        </button>

        {/* Panel de selección de acompañantes */}
        {showCompanions && (
          <div
            className="absolute inset-0 flex items-center justify-center backdrop-blur-sm z-30"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            onClick={() => setShowCompanions(false)}
          >
            <div
              className="bg-opacity-95 rounded-lg p-8 space-y-6 max-w-sm"
              style={{
                backgroundColor: COLORS.dark,
                borderWidth: '2px',
                borderColor: COLORS.gold,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display text-2xl font-bold" style={{ color: COLORS.cream }}>
                  Acompañantes
                </h3>
                <p className="text-sm mt-2" style={{ color: COLORS.cream, opacity: 0.8 }}>
                  ¿Cuántos acompañantes traerás?
                </p>
              </div>

              <div className="flex gap-4 justify-center">
                {[0, 1, 2].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleCompanionSelect(num)}
                    className="w-16 h-16 rounded-full font-bold text-lg transition-all duration-300"
                    style={{
                      backgroundColor: COLORS.gold,
                      color: COLORS.dark,
                      boxShadow: `0 0 20px ${COLORS.gold}50`,
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowCompanions(false)}
                className="w-full py-2 font-semibold uppercase"
                style={{
                  color: COLORS.gold,
                  borderBottomWidth: '2px',
                  borderBottomColor: COLORS.gold,
                  backgroundColor: 'transparent',
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal de confirmación */}
      <ConfirmationModal
        isOpen={showModal}
        companions={companions}
        onClose={() => setShowModal(false)}
        onSuccess={handleModalSuccess}
      />
    </>
  );
}
