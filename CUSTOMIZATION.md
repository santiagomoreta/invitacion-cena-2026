# 🎄 Guía Rápida de Personalización

## Cambios Inmediatos Recomendados

### 1. Actualizar Datos del Evento

Edita `app/lib.constants.ts`:

```typescript
export const EVENTS_DATA = {
  eventDate: '2026-12-25T20:00:00',           // Cambiar fecha/hora
  eventName: 'Cena de Navidad 2026',          // Nombre del evento
  eventTagline: 'Una noche para reencontrarnos', // Tagline
  location: 'Barcelona, España',              // Ciudad
  restaurant: 'Restaurant Premium Barcelona',  // Nombre del restaurante
  address: 'Passeig de Gràcia 92, 08008 Barcelona', // Dirección completa
  coordinates: { lat: 41.3959, lng: 2.1699 }, // Coordenadas (para mapa)
  dressCode: 'Elegante casual',               // Código de vestimenta
  giftExchange: 'Amigo invisible - límite 30€', // Info regalo
  startTime: '20:00',                         // Hora inicio
  endTime: '00:30',                           // Hora fin
  maxGuests: 25,                              // Máximo de invitados
};
```

### 2. Agregar Asistentes de Ejemplo

Edita `app/data.attendees.ts`:

```typescript
export const mockAttendees: Attendee[] = [
  {
    id: '1',
    name: 'Tu Nombre',
    confirmed: true,
    companions: 0,
    avatar: 'TN',  // Iniciales
  },
  {
    id: '2',
    name: 'Otro Amigo',
    confirmed: true,
    companions: 1,
    avatar: 'OA',
  },
  // Agregar más asistentes aquí
];
```

### 3. Cambiar Colores de la Paleta

#### Opción A: Tailwind Config

Edita `tailwind.config.ts`:

```typescript
colors: {
  emerald: {
    400: '#tu-color-claro',   // Verde principal
    500: '#tu-color-medio',   // Verde secundario
    600: '#tu-color-oscuro',  // Verde oscuro
  },
  yellow: {
    400: '#tu-dorado-claro',
    500: '#tu-dorado-medio',
  },
}
```

#### Opción B: CSS Variables

Edita `app/globals.css`:

```css
:root {
  --color-emerald-400: #tu-color-aqui;
  --color-yellow-400: #tu-color-aqui;
  /* ... más colores */
}
```

### 4. Actualizar Favicon y Metadatos

Reemplaza:
- `public/favicon.ico` - Tu logo/icono
- `app/layout.tsx` - Title, description, OpenGraph

```typescript
export const metadata: Metadata = {
  title: "Tu Título Aquí",
  description: "Tu descripción aquí",
  // ...
};
```

### 5. Cambiar Texto del Footer

Edita `app/components.Footer.tsx`:

```typescript
<p className="text-lg text-slate-300 italic">
  Tu mensaje personalizado aquí
</p>
```

### 6. Personalizar Galería

Edita `app/components.Gallery.tsx` - Reemplaza los datos de las imágenes:

```typescript
const galleryImages = [
  {
    id: 1,
    title: 'Tu Título',
    src: 'URL-de-tu-imagen',  // Puedes usar URLs externas
  },
  // ...
];
```

## Cambios de Estilo

### Cambiar Tipografía

En `app/layout.tsx`, importa diferentes fuentes de Google Fonts:

```typescript
import { Playfair_Display, Poppins } from "next/font/google";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});
```

### Ajustar Espaciado

Modifica las clases Tailwind en componentes:

```typescript
className="py-24"  // Cambiar a py-32, py-16, etc.
```

### Cambiar Efectos de Hover

En componentes, modifica animaciones de Framer Motion:

```typescript
whileHover={{ scale: 1.05, y: -10 }}
```

## Funcionalidades Avanzadas

### Agregar Integración con Backend

1. Crea un API endpoint
2. Modifica `RSVPForm.tsx` para hacer POST a tu API:

```typescript
const response = await fetch('/api/rsvp', {
  method: 'POST',
  body: JSON.stringify(formData),
});
```

### Enviar Emails de Confirmación

Integra un servicio como:
- SendGrid
- Brevo (Sendinblue)
- Resend
- Mailgun

### Crear Página de Admin

Añade una ruta protegida `/admin` para:
- Ver confirmaciones
- Gestionar lista de asistentes
- Descargar PDF con asistentes

## Testing Local

```bash
# Desarrollo
npm run dev

# Compilación
npm run build

# Linting
npm run lint

# Verificar tipos TypeScript
npm run type-check
```

## Despliegue

### Con Vercel (Recomendado)

```bash
npm install -g vercel
vercel login
vercel
```

### Con Docker

Crea `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Notas Importantes

1. **Accesibilidad**: Mantén el contraste de colores > 4.5:1
2. **Rendimiento**: Verifica Lighthouse después de cambios
3. **Mobile First**: Prueba siempre en dispositivos móviles
4. **Responsive**: Usa `md:`, `lg:` para breakpoints
5. **Animaciones**: No abuses de ellas, mantén fluidez

## Ayuda Rápida

| Pregunta | Respuesta |
|----------|-----------|
| ¿Cómo cambio las fechas? | Edita `lib.constants.ts` |
| ¿Cómo agrego asistentes? | Edita `data.attendees.ts` |
| ¿Cómo cambio colores? | Edita `tailwind.config.ts` |
| ¿Dónde va el logo? | `public/` y referencia en `layout.tsx` |
| ¿Cómo añado imágenes? | Coloca en `public/` o usa URLs externas |
| ¿Cómo personalizo el formulario? | Edita `components.RSVPForm.tsx` |

---

**¡Felicidades! 🎉 Tu invitación está lista para personalizar**
