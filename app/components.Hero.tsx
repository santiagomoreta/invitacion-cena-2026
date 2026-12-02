'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Zap, Music, Flame } from 'lucide-react';

export function Hero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('countdown');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse-slow" />
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,0,110,.2)_25%,rgba(255,0,110,.2)_50%,transparent_50%,transparent_75%,rgba(255,0,110,.2)_75%,rgba(255,0,110,.2))] bg-[length:40px_40px]" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-500/50 rounded-full backdrop-blur">
            <Zap className="w-4 h-4 text-pink-500" />
            <span className="text-pink-400 text-sm font-bold tracking-widest uppercase">
              Sábado 19 Diciembre
            </span>
            <Flame className="w-4 h-4 text-yellow-400" />
          </div>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black mb-4 text-white leading-tight tracking-tighter"
        >
          LONGOS
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 leading-tight tracking-tighter"
        >
          PUERCOS 2026
        </motion.h2>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12"
        >
          <p className="text-lg md:text-xl text-cyan-400 font-bold mb-2">
            🎉 FESTIVAL ANUAL 🎉
          </p>
          <p className="text-xl md:text-2xl text-slate-300 mb-3">
            El evento más esperado del año
          </p>
          <p className="text-sm md:text-base text-pink-400 font-semibold">
            Reunión VIP de amigos ecuatorianos en España
          </p>
        </motion.div>

        {/* Event details cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto"
        >
          {/* Time */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-slate-900 rounded-lg p-6 border border-pink-500/30">
              <div className="text-sm text-yellow-400 font-bold mb-2 uppercase tracking-widest">Hora</div>
              <div className="text-3xl font-black text-white">20:00</div>
              <div className="text-xs text-slate-400 mt-2">Entrada VIP</div>
            </div>
          </div>

          {/* Venue */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-slate-900 rounded-lg p-6 border border-cyan-500/30">
              <div className="text-sm text-cyan-400 font-bold mb-2 uppercase tracking-widest">Lugar</div>
              <div className="text-2xl font-black text-white">Romos Bar</div>
              <div className="text-xs text-slate-400 mt-2">Madrid</div>
            </div>
          </div>

          {/* Attendees */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-slate-900 rounded-lg p-6 border border-purple-600/30">
              <div className="text-sm text-lime-400 font-bold mb-2 uppercase tracking-widest">Confirmados</div>
              <div className="text-3xl font-black text-white">9+</div>
              <div className="text-xs text-slate-400 mt-2">Tribu puerquil</div>
            </div>
          </div>
        </motion.div>

        {/* Activities preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex flex-wrap gap-2 justify-center px-4 py-6 bg-gradient-to-r from-slate-900/50 to-slate-900/50 border border-pink-500/20 rounded-2xl backdrop-blur">
            {['Rifas 🎲', 'Subastas 💰', 'Torneo 40 🃏', 'Comida 🍽️', 'Bebida 🍾', 'Reencuentro 🤝'].map((activity, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-yellow-400/20 text-pink-400 font-semibold text-sm border border-pink-500/30 rounded-full whitespace-nowrap"
              >
                {activity}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center mb-12"
        >
          <button
            onClick={() => {
              const rsvp = document.getElementById('rsvp');
              rsvp?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="relative group px-8 py-4 overflow-hidden rounded-lg font-bold text-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-yellow-400 group-hover:scale-110 transition-transform duration-300" />
            <div className="relative flex items-center justify-center gap-2 bg-slate-950 group-hover:bg-opacity-20 h-full px-8 py-4">
              <span>¡QUIERO ENTRAR!</span>
              <Zap className="w-5 h-5" />
            </div>
          </button>

          <button
            onClick={scrollToNext}
            className="px-8 py-4 bg-transparent border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all duration-300"
          >
            Más información
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={scrollToNext}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-pink-500"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
