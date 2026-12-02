'use client';

import { EVENTS_DATA, COLORS } from './lib.constants';

export function EventInfo() {
  return (
    <section
      className="py-20 px-6"
      style={{ backgroundColor: COLORS.dark }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Título */}
        <h2
          className="font-display text-3xl md:text-4xl text-center mb-16"
          style={{ color: COLORS.cream }}
        >
          La Noche
        </h2>

        {/* Grid de actividades */}
        <div className="space-y-6">
          {EVENTS_DATA.activities.map((activity, idx) => (
            <div
              key={idx}
              className="border-b transition-all duration-300 hover:opacity-100 pb-6 last:border-b-0"
              style={{ borderColor: COLORS.gold, opacity: 0.85 }}
            >
              <h3
                className="font-display text-xl md:text-2xl mb-2"
                style={{ color: COLORS.gold }}
              >
                {activity.name}
              </h3>
              <p
                className="text-base font-sans"
                style={{ color: COLORS.cream, opacity: 0.8 }}
              >
                {activity.description}
              </p>
            </div>
          ))}
        </div>

        {/* Divisor */}
        <div
          className="w-12 h-px mx-auto my-12"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        {/* Info adicional */}
        <div className="text-center">
          <p
            className="text-lg font-sans"
            style={{ color: COLORS.cream, opacity: 0.85 }}
          >
            Un evento pensado para celebrar la amistad
          </p>
        </div>
      </div>
    </section>
  );
}
