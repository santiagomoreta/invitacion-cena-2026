'use client';

import { motion } from 'framer-motion';
import { useCountdown } from './hooks.useCountdown';

export function Countdown() {
  const targetDate = '2026-12-19T20:00:00';
  const countdown = useCountdown(targetDate);

  const TimeUnit = ({
    value,
    label,
    delay,
    color,
  }: {
    value: number;
    label: string;
    delay: number;
    color: string;
  }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      <div className={`relative w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-4 shadow-2xl border-2 border-opacity-50 ${
        color.includes('pink') ? 'border-pink-400' : 
        color.includes('yellow') ? 'border-yellow-400' :
        color.includes('cyan') ? 'border-cyan-400' :
        'border-lime-400'
      }`}>
        <span className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs md:text-sm font-black text-slate-300 uppercase tracking-widest">
        {label}
      </span>
    </motion.div>
  );

  return (
    <section
      id="countdown"
      className="py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse-slow" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.2)_25%,rgba(255,255,255,.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.2)_75%,rgba(255,255,255,.2))] bg-[length:40px_40px]" />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-white leading-tight">
            ⏰ FALTA POCO
          </h2>
          <p className="text-lg md:text-xl text-cyan-400 font-bold">
            Para la noche más puerquil del año
          </p>
        </motion.div>

        {!countdown.isExpired ? (
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-10">
            <TimeUnit 
              value={countdown.days} 
              label="Días" 
              delay={0}
              color="from-pink-500 to-pink-600" 
            />
            <TimeUnit 
              value={countdown.hours} 
              label="Horas" 
              delay={0.1}
              color="from-yellow-400 to-orange-500" 
            />
            <TimeUnit 
              value={countdown.minutes} 
              label="Min" 
              delay={0.2}
              color="from-cyan-500 to-blue-600" 
            />
            <TimeUnit 
              value={countdown.seconds} 
              label="Seg" 
              delay={0.3}
              color="from-lime-400 to-green-600" 
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="inline-block px-8 py-6 bg-gradient-to-r from-pink-500/20 to-lime-400/20 border-2 border-pink-500 rounded-2xl">
              <p className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-lime-400">
                ¡LA FIESTA HA COMENZADO! 🎉
              </p>
              <p className="text-cyan-400 font-bold text-lg mt-2">
                ¡BIENVENIDO A LONGOS PUERCOS 2026!
              </p>
            </div>
          </motion.div>
        )}

        {/* Info box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 p-6 md:p-8 bg-gradient-to-r from-slate-900/80 to-slate-900/80 border border-pink-500/30 rounded-2xl backdrop-blur text-center max-w-2xl mx-auto"
        >
          <p className="text-sm md:text-base text-slate-300 mb-3">
            🎊 Todos confirmados se reúnen en:
          </p>
          <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500">
            ROMOS BAR - MADRID
          </p>
          <p className="text-sm text-slate-400 mt-3">
            Calle del Gral. Ricardos, 205 • Carabanchel • 28025
          </p>
        </motion.div>
      </div>
    </section>
  );
}
