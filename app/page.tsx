'use client';

import { InteractiveFlyerImage } from './components.InteractiveFlyerImage';
import { COLORS } from './lib.constants';

export default function Home() {
  return (
    <main className="w-full min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: COLORS.dark }}>
      <InteractiveFlyerImage />
    </main>
  );
}
