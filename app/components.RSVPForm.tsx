'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Zap } from 'lucide-react';

interface FormData {
  name: string;
  attending: 'yes' | 'no' | '';
  companions: number;
  comments: string;
}

export function RSVPForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    attending: '',
    companions: 0,
    comments: '',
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
      [name]:
        name === 'companions' ? parseInt(value, 10) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.attending) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          attending: '',
          companions: 0,
          comments: '',
        });
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-white">
            🎫 ¡QUIERO ENTRAR!
          </h2>
          <p className="text-lg text-cyan-400 font-bold">
            Confirma tu presencia en el evento del año
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-lime-400/20 via-pink-500/20 to-cyan-500/20 border-2 border-lime-400 rounded-2xl p-12 text-center backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="mb-6 flex justify-center"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-lime-400 to-green-500 rounded-full flex items-center justify-center shadow-2xl">
                <Check className="w-12 h-12 text-slate-900 font-black" />
              </div>
            </motion.div>

            <h3 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-cyan-500 mb-4">
              ¡CONFIRMADO!
            </h3>
            <p className="text-lg text-slate-300 mb-6">
              Tu entrada está garantizada para
            </p>
            <p className="text-2xl font-black text-pink-500 mb-6">
              LONGOS PUERCOS 2026
            </p>
            <p className="text-sm text-slate-400 italic">
              Revisa tu email para más detalles. ¡Prepárate para la fiesta más épica del año! 🎉
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 pt-8 border-t border-pink-500/30"
            >
              <p className="text-xs uppercase font-bold text-cyan-400 tracking-widest mb-4">
                ¡Comparte la emoción!
              </p>
              <div className="flex justify-center gap-3">
                {['Whatsapp', 'Insta', 'Telegram'].map((social) => (
                  <button
                    key={social}
                    className="px-4 py-2 bg-pink-500/20 border border-pink-500/50 text-pink-400 font-bold text-sm rounded-lg hover:bg-pink-500/30 transition"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-2xl p-8 md:p-12 backdrop-blur-sm border-2 border-pink-500/30 hover:border-pink-500/50 transition-all duration-300"
          >
            {/* Name Field */}
            <div className="mb-8">
              <label className="block text-sm font-black text-pink-500 uppercase tracking-widest mb-3">
                👤 Tu Nombre *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-700/50 border-2 border-pink-500/30 rounded-lg px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all duration-300 font-semibold"
                placeholder="Ej: Diego López"
                required
              />
            </div>

            {/* Attending Question */}
            <div className="mb-8">
              <label className="block text-sm font-black text-cyan-400 uppercase tracking-widest mb-4">
                🎊 ¿Vas a Estar Allá? *
              </label>
              <div className="grid grid-cols-2 gap-4">
                {(['yes', 'no'] as const).map((option) => (
                  <label
                    key={option}
                    className={`relative flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-all duration-300 border-2 ${
                      formData.attending === option
                        ? 'bg-pink-500/20 border-pink-500 shadow-lg shadow-pink-500/30'
                        : 'bg-slate-700/30 border-slate-600/50 hover:border-pink-500/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value={option}
                      checked={formData.attending === option}
                      onChange={handleChange}
                      className="w-5 h-5 cursor-pointer accent-pink-500"
                      required
                    />
                    <span className="font-bold text-white">
                      {option === 'yes' ? '✅ Sí, claro!' : '❌ No puedo'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Companions field */}
            {formData.attending === 'yes' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <label className="block text-sm font-black text-yellow-400 uppercase tracking-widest mb-3">
                  👥 Acompañantes
                </label>
                <select
                  name="companions"
                  value={formData.companions}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 border-2 border-yellow-400/30 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 transition-all duration-300 font-semibold"
                >
                  {[0, 1, 2, 3, 4].map((num) => (
                    <option key={num} value={num} className="bg-slate-800 text-white">
                      {num === 0 ? '😎 Voy solo' : num === 1 ? '👫 1 acompañante' : `👥 ${num} acompañantes`}
                    </option>
                  ))}
                </select>
              </motion.div>
            )}

            {/* Comments Field */}
            <div className="mb-8">
              <label className="block text-sm font-black text-lime-400 uppercase tracking-widest mb-3">
                💬 Comentarios (Opcional)
              </label>
              <textarea
                name="comments"
                value={formData.comments}
                onChange={handleChange}
                className="w-full bg-slate-700/50 border-2 border-lime-400/30 rounded-lg px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/30 transition-all duration-300 resize-none h-24 font-semibold"
                placeholder="Alérgenos, restricciones, o algo que quieras compartir..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 text-slate-900 font-black text-lg rounded-lg hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              {loading ? 'Registrando entrada...' : '¡CONFIRMAR MI ENTRADA!'}
              <Zap className="w-5 h-5" />
            </motion.button>

            {/* Legal text */}
            <p className="text-xs text-slate-400 text-center mt-6">
              Al confirmar, aceptas recibir información del evento. Tu privacidad es importante. 🔒
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}
