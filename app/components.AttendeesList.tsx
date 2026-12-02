'use client';

import { ATTENDEES } from './data.attendees';
import { COLORS } from './lib.constants';

export function AttendeesList() {
  return (
    <section
      className="py-20 px-6"
      style={{ backgroundColor: COLORS.dark }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Título */}
        <h2
          className="font-display text-3xl md:text-4xl text-center mb-4"
          style={{ color: COLORS.cream }}
        >
          Miembros Confirmados
        </h2>

        <p
          className="text-center text-lg font-sans mb-12"
          style={{ color: COLORS.cream, opacity: 0.85 }}
        >
          La tribu se reúne
        </p>

        {/* Divisor */}
        <div
          className="w-12 h-px mx-auto mb-12"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        {/* Grid de asistentes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ATTENDEES.map((attendee) => (
            <div
              key={attendee.id}
              className="text-center transition-all duration-300 group"
            >
              {/* Avatar */}
              <div
                className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-4 rounded-full flex items-center justify-center font-display text-3xl md:text-4xl"
                style={{
                  backgroundColor: attendee.avatarColor || COLORS.burgundy,
                  color: COLORS.cream,
                }}
              >
                {attendee.name.charAt(0)}
              </div>

              {/* Nombre */}
              <h3
                className="font-display text-lg md:text-xl mb-1"
                style={{ color: COLORS.cream }}
              >
                {attendee.name}
              </h3>

              {/* Rol */}
              {attendee.role && (
                <p
                  className="text-sm uppercase tracking-widest font-sans"
                  style={{ color: COLORS.gold }}
                >
                  {attendee.role}
                </p>
              )}

              {/* País */}
              <p
                className="text-sm font-sans mt-2"
                style={{ color: COLORS.cream, opacity: 0.7 }}
              >
                {attendee.country}
              </p>
            </div>
          ))}
        </div>

        {/* Total */}
        <div
          className="mt-12 pt-12 text-center border-t"
          style={{ borderColor: COLORS.gold, opacity: 0.3 }}
        >
          <p
            className="text-lg font-sans"
            style={{ color: COLORS.cream, opacity: 0.85 }}
          >
            {ATTENDEES.length} confirmados | Más amigos por venir
          </p>
        </div>
      </div>
    </section>
  );
}
