'use client';

import { useEffect, useState } from 'react';
import { EVENTS_DATA, COLORS } from './lib.constants';

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const eventDate = new Date(EVENTS_DATA.eventDate).getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div
        className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-sm mb-4 font-display text-3xl md:text-4xl"
        style={{
          backgroundColor: COLORS.dark,
          border: `1px solid ${COLORS.gold}`,
          color: COLORS.cream,
        }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <p
        className="text-sm md:text-base uppercase tracking-widest font-sans"
        style={{ color: COLORS.gold }}
      >
        {label}
      </p>
    </div>
  );

  return (
    <section
      className="py-20 px-6"
      style={{ backgroundColor: COLORS.dark }}
      id="countdown"
    >
      <div className="max-w-4xl mx-auto">
        {/* Título */}
        <h2
          className="font-display text-3xl md:text-4xl text-center mb-16"
          style={{ color: COLORS.cream }}
        >
          Faltan
        </h2>

        {/* Contador */}
        <div className="flex justify-center gap-6 md:gap-10 mb-16">
          <TimeUnit value={timeLeft.days} label="Días" />
          <TimeUnit value={timeLeft.hours} label="Horas" />
          <TimeUnit value={timeLeft.minutes} label="Minutos" />
          <TimeUnit value={timeLeft.seconds} label="Segundos" />
        </div>

        {/* Divisor */}
        <div
          className="w-12 h-px mx-auto mb-12"
          style={{ backgroundColor: COLORS.gold }}
        ></div>

        {/* Mensaje final */}
        <p
          className="text-center text-lg md:text-xl font-sans"
          style={{ color: COLORS.cream, opacity: 0.85 }}
        >
          Una noche especial te espera
        </p>
      </div>
    </section>
  );
}
