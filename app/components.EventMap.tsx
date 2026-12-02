'use client';

import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import { EVENTS_DATA } from './lib.constants';

export function EventMap() {
  const { coordinates, address } = EVENTS_DATA;
  const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(address)}`;
  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBu-916DdpKAjTmJKPpZsNaV3l-4z5gx10&q=${encodeURIComponent(address)}`;

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Ubicación del Evento
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-emerald-500/20"
          >
            <div className="flex items-start gap-4 mb-6">
              <MapPin className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {EVENTS_DATA.venue}
                </h3>
                <p className="text-slate-300 text-lg">{address}</p>
              </div>
            </div>

            <div className="space-y-4 mb-6 pt-6 border-t border-emerald-500/20">
              <div>
                <p className="text-sm text-slate-400 uppercase font-semibold mb-1">
                  Coordenadas
                </p>
                <p className="text-white font-mono text-sm">
                  {coordinates.lat.toFixed(4)}°, {coordinates.lng.toFixed(4)}°
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400 uppercase font-semibold mb-1">
                  Ciudad
                </p>
                <p className="text-white">{EVENTS_DATA.location}</p>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-yellow-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 w-full justify-center md:w-auto"
            >
              <MapPin className="w-5 h-5" />
              Abrir en Google Maps
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden border border-emerald-500/20 shadow-lg h-80 md:h-96"
          >
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen={true}
              referrerPolicy="no-referrer-when-downgrade"
              src={embedUrl}
              title="Mapa del Evento"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
