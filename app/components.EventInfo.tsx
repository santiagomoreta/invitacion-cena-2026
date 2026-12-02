'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Dice5,
  Hammer,
  Users,
  Wine,
  Flame,
} from 'lucide-react';
import { EVENTS_DATA } from './lib.constants';

interface ActivityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  gradient: string;
  borderColor: string;
}

function ActivityCard({ icon, title, description, delay, gradient, borderColor }: ActivityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`bg-gradient-to-br ${gradient} rounded-xl p-6 backdrop-blur-sm border ${borderColor} hover:shadow-2xl transition-all duration-300 cursor-pointer group`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${borderColor.replace('border', 'bg').replace('/30', '/20')} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div>
          <h3 className="text-base font-black uppercase tracking-wider mb-2">
            {title}
          </h3>
          <p className="text-sm text-slate-200">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function InfoBadge({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center gap-2"
    >
      <div className="text-pink-500">
        {icon}
      </div>
      <div className="text-center">
        <p className="text-xs text-slate-400 uppercase font-bold">{label}</p>
        <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">
          {value}
        </p>
      </div>
    </motion.div>
  );
}

export function EventInfo() {
  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-white">
            🎪 LO QUE TE ESPERA
          </h2>
          <p className="text-lg text-cyan-400 font-bold">
            Una noche de pura adrenalina y diversión
          </p>
        </motion.div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <InfoBadge 
            label="Fecha" 
            value="19 DIC" 
            icon={<Calendar className="w-8 h-8" />}
          />
          <InfoBadge 
            label="Hora" 
            value="20:00" 
            icon={<Clock className="w-8 h-8" />}
          />
          <InfoBadge 
            label="Lugar" 
            value="ROMOS" 
            icon={<MapPin className="w-8 h-8" />}
          />
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          <ActivityCard
            icon={<Dice5 className="w-6 h-6 text-yellow-400" />}
            title="🎲 Rifas Épicas"
            description="Participa en rifas con premios sorpresa. ¡Tu suerte espera!"
            delay={0}
            gradient="from-slate-800/50 to-slate-900/50"
            borderColor="border-yellow-400/30 hover:border-yellow-400/70"
          />
          <ActivityCard
            icon={<Hammer className="w-6 h-6 text-orange-400" />}
            title="💰 Subastas Sorpresa"
            description="Subastas dinámicas con objetos misteriosos. ¡A ver quién puja más!"
            delay={0.1}
            gradient="from-slate-800/50 to-slate-900/50"
            borderColor="border-orange-400/30 hover:border-orange-400/70"
          />
          <ActivityCard
            icon={<Dice5 className="w-6 h-6 text-pink-400" />}
            title="🃏 Torneo de 40"
            description="El clásico juego de cartas ecuatoriano. ¡Que gane el mejor!"
            delay={0.2}
            gradient="from-slate-800/50 to-slate-900/50"
            borderColor="border-pink-400/30 hover:border-pink-400/70"
          />
          <ActivityCard
            icon={<Wine className="w-6 h-6 text-cyan-400" />}
            title="🍽️ Comida & Bebida"
            description="Delicias gastronómicas y bebidas sin límite. ¡A disfrutar!"
            delay={0.3}
            gradient="from-slate-800/50 to-slate-900/50"
            borderColor="border-cyan-400/30 hover:border-cyan-400/70"
          />
          <ActivityCard
            icon={<Users className="w-6 h-6 text-lime-400" />}
            title="🤝 Reencuentro"
            description="Reencontrarse con la tribu. Historias, risas y nostalgia."
            delay={0.4}
            gradient="from-slate-800/50 to-slate-900/50"
            borderColor="border-lime-400/30 hover:border-lime-400/70"
          />
          <ActivityCard
            icon={<Flame className="w-6 h-6 text-red-400" />}
            title="🔥 Sorpresas"
            description="Eventos especiales y momentos inesperados. ¡Quién sabe qué pasará!"
            delay={0.5}
            gradient="from-slate-800/50 to-slate-900/50"
            borderColor="border-red-400/30 hover:border-red-400/70"
          />
        </div>

        {/* Address Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-pink-500/20 via-purple-600/20 to-cyan-500/20 rounded-2xl p-8 md:p-12 border-2 border-pink-500/50 backdrop-blur text-center"
        >
          <p className="text-sm text-slate-300 uppercase font-bold mb-4 tracking-widest">
            🎊 Únete a nosotros en
          </p>
          <h3 className="text-3xl md:text-5xl font-black text-white mb-2">
            ROMOS BAR
          </h3>
          <p className="text-lg text-cyan-400 font-bold mb-4">
            Madrid, España
          </p>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            📍 Calle del Gral. Ricardos, 205 • Carabanchel • 28025<br/>
            <span className="text-pink-400 font-bold">Entrada: 20:00h</span> • <span className="text-cyan-400 font-bold">Hasta el amanecer</span>
          </p>
        </motion.div>

        {/* Vibe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm md:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500 uppercase tracking-widest">
            💪 Festival VIP • 🌍 Amigos ecuatorianos • 🎉 Noche de Locura
          </p>
        </motion.div>
      </div>
    </section>
  );
}
