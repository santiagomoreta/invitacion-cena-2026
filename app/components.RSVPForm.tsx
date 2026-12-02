'use client';

import { useState } from 'react';
import { COLORS } from './lib.constants';

interface FormData {
  name: string;
  email: string;
  attending: 'yes' | 'no' | '';
  companions: number;
  dietary: string;
}

export function RSVPForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    attending: '',
    companions: 0,
    dietary: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'companions' ? parseInt(value, 10) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.attending) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          attending: '',
          companions: 0,
          dietary: '',
        });
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-20 px-6"
      style={{ backgroundColor: COLORS.dark }}
      id="rsvp-form"
    >
      <div className="max-w-2xl mx-auto">
        {/* Título */}
        <h2
          className="font-display text-3xl md:text-4xl text-center mb-4"
          style={{ color: COLORS.cream }}
        >
          Confirma tu asistencia
        </h2>

        <p
          className="text-center text-lg font-sans mb-12"
          style={{ color: COLORS.cream, opacity: 0.85 }}
        >
          Queremos contar contigo en esta noche especial
        </p>

        {/* Divisor */}
        <div
          className="w-12 h-px mx-auto mb-12"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        {submitted ? (
          <div
            className="p-8 text-center rounded-sm"
            style={{ backgroundColor: COLORS.burgundy, opacity: 0.3 }}
          >
            <p
              className="font-display text-2xl mb-2"
              style={{ color: COLORS.gold }}
            >
              Gracias
            </p>
            <p className="text-lg font-sans" style={{ color: COLORS.cream }}>
              Tu confirmación ha sido registrada. Nos vemos el 19 de diciembre.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombre */}
            <div>
              <label
                className="block text-sm uppercase tracking-widest font-sans mb-2"
                style={{ color: COLORS.gold }}
              >
                Nombre *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 font-sans border-b transition-colors"
                style={{
                  backgroundColor: COLORS.dark,
                  borderBottomColor: COLORS.gold,
                  color: COLORS.cream,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderBottomColor = COLORS.gold;
                }}
              />
            </div>

            {/* Email */}
            <div>
              <label
                className="block text-sm uppercase tracking-widest font-sans mb-2"
                style={{ color: COLORS.gold }}
              >
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 font-sans border-b transition-colors"
                style={{
                  backgroundColor: COLORS.dark,
                  borderBottomColor: COLORS.gold,
                  color: COLORS.cream,
                }}
              />
            </div>

            {/* Asistencia */}
            <div>
              <label
                className="block text-sm uppercase tracking-widest font-sans mb-2"
                style={{ color: COLORS.gold }}
              >
                ¿Asistirás? *
              </label>
              <select
                name="attending"
                value={formData.attending}
                onChange={handleChange}
                className="w-full px-4 py-3 font-sans border-b"
                style={{
                  backgroundColor: COLORS.dark,
                  borderBottomColor: COLORS.gold,
                  color: COLORS.cream,
                }}
              >
                <option value="">Selecciona una opción</option>
                <option value="yes">Sí, confirmo mi asistencia</option>
                <option value="no">No podré asistir</option>
              </select>
            </div>

            {/* Acompañantes */}
            {formData.attending === 'yes' && (
              <div>
                <label
                  className="block text-sm uppercase tracking-widest font-sans mb-2"
                  style={{ color: COLORS.gold }}
                >
                  Acompañantes
                </label>
                <select
                  name="companions"
                  value={formData.companions}
                  onChange={handleChange}
                  className="w-full px-4 py-3 font-sans border-b"
                  style={{
                    backgroundColor: COLORS.dark,
                    borderBottomColor: COLORS.gold,
                    color: COLORS.cream,
                  }}
                >
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'acompañante' : 'acompañantes'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Restricciones dietéticas */}
            {formData.attending === 'yes' && (
              <div>
                <label
                  className="block text-sm uppercase tracking-widest font-sans mb-2"
                  style={{ color: COLORS.gold }}
                >
                  Restricciones dietéticas (opcional)
                </label>
                <textarea
                  name="dietary"
                  value={formData.dietary}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 font-sans border-b resize-none"
                  style={{
                    backgroundColor: COLORS.dark,
                    borderBottomColor: COLORS.gold,
                    color: COLORS.cream,
                  }}
                  placeholder="Alergias, vegetariano, vegano, etc."
                />
              </div>
            )}

            {/* Botón submit */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 text-sm font-medium uppercase tracking-widest transition-all duration-300"
                style={{
                  backgroundColor: COLORS.gold,
                  color: COLORS.dark,
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? 'Enviando...' : 'Confirmar'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
