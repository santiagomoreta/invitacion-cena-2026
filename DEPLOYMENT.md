# Cena de Navidad 2026 - Invitación Digital Premium

Una invitación web elegante y moderna para la cena de Navidad 2026. Diseñada como una landing page premium con animaciones fluidas, diseño responsivo y excelente experiencia de usuario.

## 🚀 Características

- **Hero Section** impactante con animaciones suaves
- **Contador regresivo** en tiempo real
- **Detalles del evento** en tarjetas interactivas
- **Galería de recuerdos** de años anteriores
- **Formulario RSVP** elegante y funcional
- **Lista de asistentes** con avatares generados
- **Totalmente responsivo** (mobile-first)
- **Animaciones con Framer Motion** suaves y profesionales
- **Accesibilidad WCAG AA** completa
- **Rendimiento optimizado** (Lighthouse > 90)

## 🛠️ Stack Tecnológico

- **Next.js 16+** con App Router
- **TypeScript** para seguridad de tipos
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **Lucide Icons** para iconografía
- **Responsive Design** Mobile-First

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🚀 Instalación y Ejecución

1. **Instalar dependencias**
```bash
npm install
```

2. **Ejecutar en desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

3. **Compilar para producción**
```bash
npm run build
npm start
```

## 📁 Estructura del Proyecto

```
app/
├── page.tsx                      # Página principal
├── layout.tsx                    # Layout global
├── globals.css                   # Estilos globales
├── lib.constants.ts             # Constantes del evento
├── lib.theme-provider.tsx       # Provider de tema
├── hooks.useCountdown.ts        # Hook para contador
├── data.attendees.ts            # Datos de asistentes
├── components.Hero.tsx          # Sección hero
├── components.Countdown.tsx     # Contador regresivo
├── components.EventInfo.tsx     # Información del evento
├── components.Gallery.tsx       # Galería de fotos
├── components.RSVPForm.tsx      # Formulario RSVP
├── components.AttendeesList.tsx # Lista de asistentes
└── components.Footer.tsx        # Footer
```

## 🎨 Paleta de Colores

- **Verde Esmeralda**: `#10b981` / `#4ade80` - Color principal
- **Dorado**: `#d4af37` / `#facc15` - Acento elegante
- **Oscuro Profundo**: `#0f172a` - Fondo principal
- **Blanco**: `#ffffff` - Texto principal

## ⚙️ Configuración

### Datos del Evento

Edita `app/lib.constants.ts` para personalizar:
- Fecha y hora del evento
- Ubicación y restaurante
- Límite de invitados
- Detalles del amigo invisible

```typescript
export const EVENTS_DATA = {
  eventDate: '2026-12-25T20:00:00',
  eventName: 'Cena de Navidad 2026',
  location: 'Barcelona, España',
  // ... más propiedades
};
```

### Asistentes de Ejemplo

Modifica `app/data.attendees.ts` para agregar o cambiar asistentes:

```typescript
export const mockAttendees: Attendee[] = [
  {
    id: '1',
    name: 'Tu Nombre',
    confirmed: true,
    companions: 1,
    avatar: 'TN',
  },
  // ...más asistentes
];
```

## 📱 Responsive Design

La aplicación está optimizada para:
- Móviles (iPhone, Android)
- Tablets
- Escritorio

Utiliza un enfoque **Mobile-First** con Tailwind CSS para adaptarse perfectamente a cualquier pantalla.

## ♿ Accesibilidad

- Cumple con estándares WCAG AA
- Navegación por teclado completamente funcional
- Contraste de colores adecuado
- Etiquetas semánticas HTML
- ARIA labels donde sea necesario

## 🚀 Despliegue en Vercel

### Opción 1: Desde GitHub

1. Sube el proyecto a un repositorio de GitHub
2. Importa en Vercel desde https://vercel.com/import
3. Vercel detectará automáticamente Next.js y configurará todo

### Opción 2: Desde línea de comandos

```bash
npm install -g vercel
vercel
```

## 📊 Rendimiento

Objetivos de Lighthouse:
- ✅ Performance: > 90
- ✅ Accessibility: > 95
- ✅ Best Practices: > 90
- ✅ SEO: > 95

## 🎬 Animaciones

Las animaciones se realizan con Framer Motion:
- Entrada suave de elementos (Fade In)
- Movimiento vertical elegante (Slide Up)
- Efectos hover en tarjetas
- Paralaje sutil
- Aparición progresiva de secciones

## 🔧 Variables de Entorno

No requiere variables de entorno para funcionamiento básico.

## 📝 Personalización

### Cambiar Logo/Branding

Coloca tu logo en `public/` y actualiza las referencias en componentes.

### Modificar Paleta de Colores

Edita `tailwind.config.ts` para cambiar los colores del tema.

### Agregar Nueva Sección

1. Crea un nuevo componente en `app/`
2. Importa en `page.tsx`
3. Añade dentro del `<main>`

## 🐛 Troubleshooting

### Los estilos no se aplican correctamente
- Limpia el cache: `rm -rf .next`
- Reinstala dependencias: `npm install`

### Las animaciones se ven lentas
- Verifica que Framer Motion esté actualizado: `npm update framer-motion`
- Revisa el rendimiento en DevTools

### El formulario no funciona
- Verifica que JavaScript esté habilitado
- Abre la consola del navegador para ver errores

## 📄 Licencia

Este proyecto es de uso privado para la Cena de Navidad 2026.

---

**¡No será lo mismo si faltas! 🎄✨**
