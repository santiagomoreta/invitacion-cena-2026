'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { COLORS } from './lib.constants';

interface ConfirmationModalProps {
  isOpen: boolean;
  companions: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function ConfirmationModal({
  isOpen,
  companions,
  onClose,
  onSuccess,
}: ConfirmationModalProps) {
  const [formData, setFormData] = useState({ name: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Crear mensaje personalizado
      const message = `Hola! Confirmo mi asistencia a la cena LONGOS PUERCOS 2026. Mi nombre es *${formData.name}* y voy con *${companions}* acompañante${companions !== 1 ? 's' : ''}.`;
      
      // Codificar el mensaje para URL
      const encodedMessage = encodeURIComponent(message);
      
      // Número de WhatsApp del organizador
      const phoneNumber = '34672180238';
      
      // Abrir WhatsApp con el mensaje al número especificado
      window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
      
      // Limpiar y cerrar modal después de un pequeño delay
      setTimeout(() => {
        setFormData({ name: '' });
        onSuccess();
      }, 500);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
      <div
        className="w-full max-w-md rounded-lg p-8 space-y-6"
        style={{
          backgroundColor: COLORS.dark,
          borderWidth: '2px',
          borderColor: COLORS.gold,
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:opacity-70 transition-opacity"
          style={{ color: COLORS.gold }}
        >
          <X size={24} />
        </button>

        {/* Title */}
        <div>
          <h2 className="font-display text-2xl font-bold" style={{ color: COLORS.cream }}>
            Confirmar Asistencia
          </h2>
          <p className="text-sm mt-2" style={{ color: COLORS.cream, opacity: 0.8 }}>
            Ingresa tu nombre y confirma por WhatsApp
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: COLORS.gold }}>
              Nombre
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 rounded-sm border-2 bg-opacity-10"
              style={{
                backgroundColor: `${COLORS.gold}10`,
                borderColor: COLORS.gold,
                color: COLORS.cream,
              }}
              placeholder="Tu nombre"
              autoFocus
            />
          </div>

          {/* Companions info */}
          <div
            className="p-4 rounded-sm text-sm text-center"
            style={{
              backgroundColor: `${COLORS.gold}15`,
              borderLeftWidth: '3px',
              borderLeftColor: COLORS.gold,
            }}
          >
            <p style={{ color: COLORS.cream }}>
              Acompañantes: <span className="font-bold" style={{ color: COLORS.gold }}>{companions}</span>
            </p>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300 disabled:opacity-50"
            style={{
              backgroundColor: COLORS.gold,
              color: COLORS.dark,
              boxShadow: `0 8px 16px ${COLORS.gold}30`,
            }}
          >
            {loading ? 'Abriendo WhatsApp...' : 'Confirmar por WhatsApp'}
          </button>

          {/* Cancel button */}
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 px-4 rounded-sm font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: 'transparent',
              color: COLORS.gold,
              borderBottomWidth: '2px',
              borderBottomColor: COLORS.gold,
            }}
          >
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}
