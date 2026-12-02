'use client';

import { motion } from 'framer-motion';
import { Heart, Music, MessageCircle, Share2 } from 'lucide-react';

export function Footer() {
  const scrollToRSVP = () => {
    const rsvp = document.getElementById('rsvp');
    rsvp?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-t from-slate-950 via-slate-900 to-slate-950 py-20 relative overflow-hidden border-t-2 border-pink-500/30">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl -translate-x-1/2" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Main sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Venue Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-black mb-4 text-pink-500">
              📍 LUGAR
            </h3>
            <p className="text-xl font-bold text-white mb-2">Romos Bar</p>
            <p className="text-slate-400 text-sm mb-2">
              Calle del Gral. Ricardos, 205
            </p>
            <p className="text-slate-400 text-sm">
              Carabanchel, 28025 Madrid
            </p>
          </motion.div>

          {/* Time Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-black mb-4 text-cyan-400">
              🕐 HORA
            </h3>
            <p className="text-3xl font-black text-white mb-2">20:00</p>
            <p className="text-slate-400 text-sm mb-2">
              Sábado, 19 de Diciembre
            </p>
            <p className="text-slate-400 text-sm">
              Hasta el amanecer 🌅
            </p>
          </motion.div>

          {/* Event Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-black mb-4 text-yellow-400">
              🎉 EVENTO
            </h3>
            <p className="text-xl font-black text-white mb-2">
              LONGOS PUERCOS
            </p>
            <p className="text-slate-400 text-sm mb-2">
              Festival Anual 2026
            </p>
            <p className="text-pink-400 text-sm font-bold">
              🎊 El más esperado del año
            </p>
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center border-t border-pink-500/20 pt-12 mb-12"
        >
          <div className="flex justify-center items-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500 animate-pulse" />
            <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 italic">
              NO SERÁ LO MISMO SI FALTAS
            </p>
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500 animate-pulse" />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToRSVP}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-yellow-400 text-slate-900 font-black rounded-lg hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 uppercase tracking-widest mb-6"
          >
            <Music className="w-5 h-5" />
            ¡CONFIRMA AHORA!
            <Music className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Social & Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-pink-500/20 pt-12"
        >
          <div className="text-center mb-8">
            <p className="text-sm uppercase font-black text-cyan-400 tracking-widest mb-6">
              Comparte la emoción
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { icon: MessageCircle, label: 'Whatsapp', color: 'from-green-500 to-emerald-500' },
                { icon: Share2, label: 'Telegram', color: 'from-blue-500 to-cyan-500' },
                { icon: Heart, label: 'Instagram', color: 'from-pink-500 to-rose-500' },
              ].map(({ icon: Icon, label, color }) => (
                <motion.button
                  key={label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${color} text-white font-bold text-sm rounded-lg hover:shadow-lg transition-all duration-300`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center border-t border-slate-800 pt-8">
            <p className="text-slate-500 text-sm flex justify-center items-center gap-2 mb-2">
              Hecho con <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> para la tribu ecuatoriana en España
            </p>
            <p className="text-slate-600 text-xs">
              © 2026 LONGOS PUERCOS. Todos los derechos reservados. 🎊
            </p>
          </div>
        </motion.div>
      </div>

      {/* Floating emojis animation */}
      <motion.div className="absolute top-10 left-10 text-4xl opacity-20 animate-pulse">🎉</motion.div>
      <motion.div className="absolute bottom-10 right-10 text-4xl opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}>🎊</motion.div>
    </footer>
  );
}
