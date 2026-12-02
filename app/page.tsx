'use client';

import { Hero } from './components.Hero';
import { Countdown } from './components.Countdown';
import { EventInfo } from './components.EventInfo';
import { AttendeesList } from './components.AttendeesList';
import { RSVPForm } from './components.RSVPForm';
import { Footer } from './components.Footer';

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Hero />
      <Countdown />
      <EventInfo />
      <AttendeesList />
      <RSVPForm />
      <Footer />
    </main>
  );
}
