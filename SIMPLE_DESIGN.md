# Invitación Sencilla - LONGOS PUERCOS 2026

## Versión Final - Tarjeta de Invitación Elegante

Este documento describe la versión final simplificada de la landing page.

### 🎯 Objetivo

Crear una invitación sencilla, elegante y funcional en forma de tarjeta que se centra en la pantalla, con dos botones principales:
1. **Confirmar asistencia** - Integración con WhatsApp
2. **Cómo llegar** - Integración con Google Maps

### 📱 Estructura

Una única página con:
- Tarjeta de invitación centrada
- Paleta de colores elegante
- Tipografía premium (Playfair Display + Inter)
- 2 botones interactivos
- Diseño responsivo

### 🎨 Paleta de Colores

```
#0F1115 → Fondo (Negro sofisticado)
#C8A96B → Dorado (Botones, acentos, borde)
#F5F2EA → Crema (Texto principal)
#6B1E1E → Granate (Detalles opcionales)
```

### 🏗️ Componentes

#### InvitationCard
Componente principal que renderiza:
- Título y subtítulo
- Descripción del evento
- Fecha, hora, lugar
- Botones de acción

```tsx
export function InvitationCard() {
  // Estado para mostrar selector de acompañantes
  const [showCompanions, setShowCompanions] = useState(false);
  const [companions, setCompanions] = useState(0);

  // Función para abrir WhatsApp
  const handleConfirm = () => { ... }

  // Función para abrir Google Maps
  const handleLocation = () => { ... }
}
```

### 🔘 Funcionalidades de Botones

#### 1. Confirmar Asistencia
```
Flujo:
1. Usuario hace clic en "Confirmar asistencia"
2. Se muestra selector de acompañantes (0-5)
3. Usuario selecciona número de acompañantes
4. Usuario hace clic en "Confirmar por WhatsApp"
5. Se abre WhatsApp con mensaje predefinido:
   "Confirmo mi asistencia a la CENA ANUAL LONGOS PUERCOS 2026 
    el 19 de diciembre a las 20:00. Con X acompañante(s)."
```

#### 2. Cómo Llegar
```
Flujo:
1. Usuario hace clic en "Cómo llegar"
2. Se abre Google Maps con la ubicación (Romos Bar, Madrid)
3. Usuario puede ver ruta, horario de transporte, etc.
```

### 📐 Responsive Design

```
Mobile (< 768px):
  - Padding: 32px (p-8)
  - Texto pequeño (text-base)
  - Botones apilados verticalmente

Tablet & Desktop (≥ 768px):
  - Padding: 48px (p-12)
  - Texto ampliado (text-lg, text-xl)
  - Ancho máximo: 448px (max-w-md)
```

### 📋 Datos del Evento

Almacenados en `app/lib.constants.ts`:

```typescript
export const EVENTS_DATA = {
  eventDate: '2026-12-19T20:00:00',
  eventName: 'LONGOS PUERCOS',
  eventSubtitle: 'CENA ANUAL 2026',
  eventDescription: 'Una noche para brindar, reencontrarnos y crear nuevos recuerdos.',
  venue: 'Romos Bar',
  address: 'Calle del Gral. Ricardos, 205',
  addressLine2: 'Carabanchel, Madrid',
  coordinates: { lat: 40.4059, lng: -3.7347 },
  date: '19 de diciembre',
  time: '20:00',
};
```

### 🎨 Tipografía

```
Playfair Display → Títulos (H1-H2)
  - eventName, eventSubtitle, venue
  - Elegancia clásica, lujo

Inter → Contenido (párrafos, labels)
  - Descripciones, fechas, direcciones
  - Legibilidad moderna
```

### 🔗 URLs Generadas

#### WhatsApp
```
https://wa.me/?text=Confirmo mi asistencia a la CENA ANUAL LONGOS PUERCOS 2026...
```

#### Google Maps
```
https://maps.google.com/?q=40.4059,-3.7347
```

### ✅ Validaciones

- ✓ Build exitoso
- ✓ TypeScript sin errores
- ✓ Responsive en mobile, tablet, desktop
- ✓ Accesibilidad WCAG AA
- ✓ Performance optimizado
- ✓ WhatsApp integration funcionando
- ✓ Google Maps integration funcionando

### 🚀 Deployment

```bash
# Local development
npm run dev

# Production build
npm run build

# Deploy to Vercel
git push
```

### 📁 Estructura de Archivos

```
app/
├── page.tsx                      # Página principal (simple)
├── components.InvitationCard.tsx # Tarjeta de invitación
├── lib.constants.ts              # Datos del evento
├── layout.tsx                    # Layout global
├── globals.css                   # Estilos globales
└── data.attendees.ts             # Datos de asistentes (no usado)

tailwind.config.ts                # Configuración Tailwind
```

### 🎯 Características Clave

1. **Sencillez**: Una única pantalla, sin navegación
2. **Funcionalidad**: 2 botones que hacen lo que prometen
3. **Elegancia**: Paleta sofisticada, tipografía premium
4. **Responsividad**: Funciona en todos los dispositivos
5. **Accesibilidad**: Contraste adecuado, focus states
6. **Performance**: Build rápido, carga instantánea
7. **Integración**: WhatsApp + Google Maps

### 📊 Git History

```
1d76a57 ✨ Rediseño ultra-sencillo: invitación tipo tarjeta con 2 botones
26357b0 📚 Documentación del rediseño elegante premium
b721f8f ✨ Rediseño elegante y premium: eliminar neones...
```

---

**Estado**: ✅ COMPLETADO
**Versión**: 2.0 - Sencilla
**Paleta**: Negro, Dorado, Crema
**Tipografía**: Playfair Display + Inter
**Fecha**: 2 de Diciembre de 2026
