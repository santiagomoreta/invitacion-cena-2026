#!/bin/bash
set -e

PROJECT_DIR="/Users/rb18df/myProjects/invitacion-cena-2026"
cd "$PROJECT_DIR"

# Create directory structure
echo "Creating directory structure..."
mkdir -p lib components data hooks utils types

# Create lib/theme-provider.tsx
cat > lib/theme-provider.tsx << 'EOF'
'use client';

import React, { createContext, useContext } from 'react';

type ThemeContextType = {
  theme: string;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState('dark');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
EOF

echo "✓ Created lib/theme-provider.tsx"

# Create lib/constants.ts
cat > lib/constants.ts << 'EOF'
export const EVENTS_DATA = {
  eventDate: '2026-12-25T20:00:00',
  eventName: 'Cena de Navidad 2026',
  eventTagline: 'Una noche para reencontrarnos',
  location: 'Barcelona, España',
  restaurant: 'Restaurant Premium Barcelona',
  address: 'Passeig de Gràcia 92, 08008 Barcelona',
  coordinates: { lat: 41.3959, lng: 2.1699 },
  dressCode: 'Elegante casual',
  giftExchange: 'Amigo invisible - límite 30€',
  startTime: '20:00',
  endTime: '00:30',
  maxGuests: 25,
};

export const COLORS = {
  primary: '#10b981', // Emerald green
  secondary: '#d4af37', // Gold
  dark: '#0f172a', // Slate-950
  darkLight: '#1e293b', // Slate-800
  accent: '#fbbf24', // Gold-400
};

export const ANIMATIONS = {
  duration: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
  },
  delay: {
    stagger: 0.1,
    item: 0.05,
  },
};
EOF

echo "✓ Created lib/constants.ts"

# Create hooks/useCountdown.ts
cat > hooks/useCountdown.ts << 'EOF'
'use client';

import { useState, useEffect } from 'react';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export function useCountdown(targetDate: string): CountdownTime {
  const [countdown, setCountdown] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const distance = target - now;

      if (distance <= 0) {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true,
        });
        clearInterval(timer);
      } else {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / 1000 / 60) % 60),
          seconds: Math.floor((distance / 1000) % 60),
          isExpired: false,
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return countdown;
}
EOF

echo "✓ Created hooks/useCountdown.ts"

# Create data/attendees.ts
cat > data/attendees.ts << 'EOF'
export interface Attendee {
  id: string;
  name: string;
  confirmed: boolean;
  companions: number;
  comments?: string;
  avatar?: string;
  timestamp?: string;
}

export const mockAttendees: Attendee[] = [
  {
    id: '1',
    name: 'María García',
    confirmed: true,
    companions: 1,
    avatar: 'MG',
  },
  {
    id: '2',
    name: 'Juan López',
    confirmed: true,
    companions: 0,
    avatar: 'JL',
  },
  {
    id: '3',
    name: 'Sofia Rodríguez',
    confirmed: true,
    companions: 2,
    avatar: 'SR',
  },
];
EOF

echo "✓ Created data/attendees.ts"

echo "Setup complete!"
