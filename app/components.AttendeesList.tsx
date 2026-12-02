'use client';

import { motion } from 'framer-motion';
import { mockAttendees, type Attendee } from './data.attendees';
import { Star } from 'lucide-react';

function AttendeeCard({ attendee, index }: { attendee: Attendee; index: number }) {
  const colors = [
    'from-pink-500 to-red-500',
    'from-yellow-400 to-orange-500',
    'from-cyan-500 to-blue-500',
    'from-lime-400 to-green-500',
    'from-purple-600 to-pink-500',
    'from-orange-500 to-yellow-400',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-lime-400',
    'from-rose-500 to-pink-500',
  ];
  
  const gradient = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="relative group"
    >
      {/* Glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-cyan-600 rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-300" />
      
      {/* Card */}
      <div className="relative flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-pink-500/30 hover:border-pink-500/70 transition-all duration-300">
        {/* Avatar */}
        <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-black text-2xl shadow-lg relative`}>
          {attendee.avatar}
          {attendee.role && (
            <div className="absolute -top-2 -right-2">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            </div>
          )}
        </div>

        {/* Name */}
        <h3 className="text-white font-black text-center text-sm md:text-base">
          {attendee.name}
        </h3>

        {/* Role */}
        {attendee.role && (
          <span className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500 uppercase tracking-widest">
            {attendee.role}
          </span>
        )}

        {/* Status */}
        {attendee.confirmed && (
          <div className="flex items-center gap-1 text-xs font-bold text-lime-400 uppercase tracking-wider bg-lime-400/10 px-2 py-1 rounded-full border border-lime-400/30">
            <span>✓</span>
            <span>IN</span>
          </div>
        )}

        {/* Companions */}
        {attendee.companions > 0 && (
          <p className="text-xs text-slate-300 font-bold">+{attendee.companions} 👥</p>
        )}
      </div>
    </motion.div>
  );
}

export function AttendeesList() {
  const confirmed = mockAttendees.filter((a) => a.confirmed);
  const totalPeople = confirmed.reduce((sum, a) => sum + 1 + a.companions, 0);

  return (
    <section className="py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20" />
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
            👥 LA TRIBU CONFIRMADA
          </h2>
          <p className="text-lg text-cyan-400 font-bold mb-6">
            Miembros puerquiles unidos por la adrenalina
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-8">
            <div>
              <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">
                {confirmed.length}
              </p>
              <p className="text-sm text-slate-400 uppercase font-bold tracking-widest">Miembros</p>
            </div>
            <div className="w-px bg-gradient-to-b from-transparent via-pink-500 to-transparent" />
            <div>
              <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-lime-400">
                {totalPeople}
              </p>
              <p className="text-sm text-slate-400 uppercase font-bold tracking-widest">Total en fiesta</p>
            </div>
          </div>
        </motion.div>

        {/* Attendees Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {confirmed.map((attendee, index) => (
            <AttendeeCard key={attendee.id} attendee={attendee} index={index} />
          ))}
        </div>

        {/* Join message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 border-2 border-pink-500/50 rounded-2xl backdrop-blur">
            <p className="text-lg md:text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-500">
              🎊 ¡ÚNETE A LA TRIBU PUERQUIL! 🎊
            </p>
            <p className="text-sm text-slate-300 mt-2">
              Sé parte de la noche más esperada del año
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
