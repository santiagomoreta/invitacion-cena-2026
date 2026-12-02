'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { saveRSVP } from './lib.supabase';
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
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await saveRSVP({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        companions,
      });

      onSuccess();
      setFormData({ name: '', email: '', phone: '' });
    } catch (err) {
      setError('Error al guardar tu confirmación. Intenta de nuevo.');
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
            Completa tus datos para confirmar tu asistencia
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
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: COLORS.gold }}>
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 rounded-sm border-2 bg-opacity-10"
              style={{
                backgroundColor: `${COLORS.gold}10`,
                borderColor: COLORS.gold,
                color: COLORS.cream,
              }}
              placeholder="tu@email.com"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: COLORS.gold }}>
              Teléfono
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 rounded-sm border-2 bg-opacity-10"
              style={{
                backgroundColor: `${COLORS.gold}10`,
                borderColor: COLORS.gold,
                color: COLORS.cream,
              }}
              placeholder="+34 XXX XXX XXX"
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

          {/* Error message */}
          {error && (
            <div className="p-3 rounded-sm text-sm text-center" style={{ backgroundColor: '#8B1E1E', color: '#FFE5E5' }}>
              {error}
            </div>
          )}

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
            {loading ? 'Guardando...' : 'Confirmar Asistencia'}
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
