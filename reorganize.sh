#!/bin/bash
set -e

PROJECT_DIR="/Users/rb18df/myProjects/invitacion-cena-2026"
cd "$PROJECT_DIR"

# Create directories if they don't exist
mkdir -p lib components hooks data

# Move files to correct locations
echo "Reorganizing files..."

# Move lib files
cp app/lib.theme-provider.tsx lib/theme-provider.tsx 2>/dev/null || true
cp app/lib.constants.ts lib/constants.ts 2>/dev/null || true

# Move hooks
cp app/hooks.useCountdown.ts hooks/useCountdown.ts 2>/dev/null || true

# Move data
cp app/data.attendees.ts data/attendees.ts 2>/dev/null || true

# Move components
cp app/components.Hero.tsx components/Hero.tsx 2>/dev/null || true
cp app/components.Countdown.tsx components/Countdown.tsx 2>/dev/null || true
cp app/components.EventInfo.tsx components/EventInfo.tsx 2>/dev/null || true
cp app/components.Gallery.tsx components/Gallery.tsx 2>/dev/null || true
cp app/components.RSVPForm.tsx components/RSVPForm.tsx 2>/dev/null || true
cp app/components.AttendeesList.tsx components/AttendeesList.tsx 2>/dev/null || true
cp app/components.Footer.tsx components/Footer.tsx 2>/dev/null || true

# Remove temporary files from app directory
rm -f app/lib.*.ts app/hooks.*.ts app/data.*.ts app/components.*.tsx 2>/dev/null || true

echo "✓ Files reorganized"
