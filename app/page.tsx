'use client';

// Import components from app directory (temporary structure)
import { Hero } from './components.Hero';
import { Countdown } from './components.Countdown';
import { EventInfo } from './components.EventInfo';
import { EventMap } from './components.EventMap';
import { Gallery } from './components.Gallery';
import { AttendeesList } from './components.AttendeesList';
import { RSVPForm } from './components.RSVPForm';
import { Footer } from './components.Footer';

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Hero />
      <Countdown />
      <EventInfo />
      <EventMap />
      <Gallery />
      <AttendeesList />
      <RSVPForm />
      <Footer />
    </main>
  );
}
