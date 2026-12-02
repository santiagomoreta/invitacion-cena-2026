# Documentación Técnica - Longos Puercos 2026

## Arquitectura

### Componentes Principales

#### 1. InteractiveFlyerImage (`app/components.InteractiveFlyerImage.tsx`)

**Propósito**: Renderizar un flyer profesional con botones interactivos superpuestos.

**Características**:
- Mantiene aspect ratio 768:1024
- Dos botones interactivos con posicionamiento absoluto
- Modal de selección de acompañantes
- Integración con Supabase

**Posicionamiento de Botones**:
```
Botón 1 (Confirmar Asistencia):
- top: 73% (desde la parte superior)
- left: 50% (centro horizontal)
- width: 50%, height: 7%
- Transform: translate(-50%, -50%) para centrar

Botón 2 (Ubicación/Google Maps):
- top: 56% (desde la parte superior)
- right: 8% (desde la derecha)
- width: 20%, height: 8%
```

**Estados**:
- `showModal`: Controla visibilidad del modal RSVP
- `showCompanions`: Controla panel de selección de acompañantes
- `companions`: Número de acompañantes (0, 1, o 2)
- `containerWidth`: Ancho del contenedor (para cálculos responsivos)

**Event Handlers**:
- `handleConfirmClick()`: Muestra panel de selección de acompañantes
- `handleCompanionSelect(num)`: Abre modal con acompañantes seleccionados
- `handleLocation()`: Abre Google Maps con coordenadas
- `handleModalSuccess()`: Callback cuando RSVP se guarda correctamente

**Responsive Design**:
- Usa porcentajes para posicionamiento (escala automáticamente)
- Listener de resize para actualizar ancho del contenedor
- aspect-ratio mantiene proporción en todos los tamaños

#### 2. ConfirmationModal (`app/components.ConfirmationModal.tsx`)

**Propósito**: Recolectar datos RSVP del usuario y guardar en Supabase.

**Props**:
```typescript
{
  isOpen: boolean,              // Control de visibilidad
  companions: number,           // Acompañantes pre-seleccionados
  onClose: () => void,         // Callback al cerrar
  onSuccess: () => void        // Callback después de guardar
}
```

**Formulario**:
- Nombre (required)
- Email (required, type="email")
- Teléfono (required, type="tel")
- Muestra resumen de acompañantes

**Validación**:
- Todos los campos son requeridos
- Email debe ser válido
- Supabase valida en backend

**Estados**:
- `formData`: {name, email, phone}
- `loading`: true mientras se guarda
- `error`: Mensaje de error si falla

**Integración Supabase**:
- Llama `saveRSVP()` con datos del formulario
- Captura errores y muestra mensaje amigable
- Limpia formulario después de éxito

#### 3. Supabase Client (`app/lib.supabase.ts`)

**Propósito**: Inicializar cliente y proporcionar funciones de base de datos.

**Funciones**:
```typescript
// Crear cliente (null si no hay credenciales)
const supabase = createClient(url, key)

// Guardar RSVP
async saveRSVP(data: RSVPData): Promise<any>
  - Inserta fila en tabla 'rsvps'
  - Agrega timestamp automático
  - Lanza error si falla
```

**Interface RSVPData**:
```typescript
{
  name: string,
  email: string,
  phone: string,
  companions: number,
  created_at?: string
}
```

**Manejo de Errores**:
- Si Supabase no está configurado, lanza error descriptivo
- Registra errores en console
- Propaga excepciones al caller para manejo en UI

#### 4. Constants (`app/lib.constants.ts`)

**Propósito**: Centralizar datos del evento y paleta de colores.

**EVENTS_DATA**:
```javascript
{
  eventDate: '2026-12-19T20:00:00',
  eventName: 'LONGOS PUERCOS',
  eventSubtitle: 'CENA ANUAL 2026',
  venue: 'Romos Bar',
  address: 'Calle del Gral. Ricardos, 205',
  coordinates: { lat: 40.4059, lng: -3.7347 }
  // ... más campos
}
```

**COLORS**:
```javascript
{
  dark: '#0F1115',       // Fondo principal
  gold: '#C8A96B',       // Acentos y botones
  cream: '#F5F2EA',      // Texto principal
  burgundy: '#6B1E1E'    // Acentos secundarios
}
```

### Page Layout (`app/page.tsx`)

**Estructura**:
```
<main> (backgroundColor: dark)
  └── <InteractiveFlyerImage />
      ├── <Image /> (flyer background)
      ├── <button /> (confirm)
      ├── <button /> (location)
      ├── <div /> (companions selector - conditional)
      └── <ConfirmationModal /> (conditional)
```

## Base de Datos

### Schema Supabase

**Tabla: `rsvps`**
```sql
CREATE TABLE rsvps (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  companions INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices recomendados
CREATE INDEX idx_rsvps_email ON rsvps(email);
CREATE INDEX idx_rsvps_created_at ON rsvps(created_at);
```

**Políticas de Acceso (Row Level Security)**:
```sql
-- Permitir inserciones públicas (sin autenticación)
CREATE POLICY "allow_inserts" ON rsvps
  FOR INSERT
  WITH CHECK (true);

-- Permitir lectura solo para autenticados (admin)
CREATE POLICY "allow_authenticated_read" ON rsvps
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

## Configuración de Tailwind

### Custom Colors
```js
{
  colors: {
    dark: '#0F1115',
    gold: '#C8A96B',
    cream: '#F5F2EA',
    burgundy: '#6B1E1E'
  }
}
```

### Custom Typography
```js
{
  fontFamily: {
    display: ['var(--font-playfair-display)', 'serif'],
    sans: ['var(--font-inter)', 'sans-serif']
  }
}
```

### Animations
```js
{
  fadeIn: 'fadeIn 0.5s ease-in-out',
  fadeInUp: 'fadeInUp 0.6s ease-out',
  pulseSoft: 'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
}
```

## Flujo de Interacción

### Confirmación de Asistencia

```
1. Usuario haz clic en área de "Confirmar Asistencia"
   └─> handleConfirmClick()
       └─> setShowCompanions(true)

2. Se muestra panel de selección
   - Usuario selecciona: 0, 1 o 2 acompañantes
   └─> handleCompanionSelect(num)
       ├─> setCompanions(num)
       ├─> setShowCompanions(false)
       └─> setShowModal(true)

3. Se abre ConfirmationModal
   - Usuario completa formulario (nombre, email, teléfono)
   └─> handleSubmit()
       └─> saveRSVP({ name, email, phone, companions })
           ├─> supabase.from('rsvps').insert([...])
           ├─> await respuesta
           └─> onSuccess()
               ├─> setShowModal(false)
               ├─> alert('¡Confirmación guardada!')
               └─> reset state
```

### Ubicación en Google Maps

```
1. Usuario haz clic en área de "Romos Bar"
   └─> handleLocation()
       ├─> Extrae coordenadas: 40.4059, -3.7347
       └─> window.open('https://maps.google.com/?q=40.4059,-3.7347')

2. Se abre Google Maps en nueva pestaña
   └─> Usuario ve ubicación y opciones de navegación
```

## Variables de Entorno

### .env.local
```
# Requeridas para Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...

# Notas:
# - Prefijo NEXT_PUBLIC_ los hace disponibles en cliente
# - Sin estos, Supabase no funciona (guardará en null)
```

## Debug Mode

### Visualización de Botones
En desarrollo (`NODE_ENV === 'development'`):
- Botón confirmar: Borde azul (#3B82F6)
- Botón ubicación: Borde verde (#10B981)
- Opacidad: 30%

En producción:
- Bordes no visibles
- Botones completamente transparentes
- Solo cambia cursor y hover para indicar interactividad

## Responsive Behavior

### Cálculo de Proporciones
```
Container aspect-ratio: 768 / 1024
  = 0.75 (3:4)

En mobile (375px ancho):
  altura = 375 / 0.75 = 500px

En desktop (1200px ancho):
  altura = 1200 / 0.75 = 1600px
  max-width = 1152px (768 * 1.5)
  altura real = 1152 / 0.75 = 1536px
```

### Botón Confirmar
```
top: 73%
  = 0.73 × altura_contenedor

left: 50%, transform: translate(-50%, -50%)
  = Centrado horizontalmente y verticalmente

width: 50%, height: 7%
  = Responsive a tamaño del contenedor
```

## Performance

### Optimizaciones
1. **Image Component de Next.js**: Optimiza redimensionamiento automático
2. **Lazy Loading**: Modal no renderiza hasta necesario
3. **Event Listeners**: Cleanup en useEffect return
4. **CSS Modules**: Compilación de estilos en tiempo de build

### Consideraciones
- Flyer PNG (2.4MB) se redimensiona según viewport
- Usar CDN (ej. Vercel) para servir imágenes más rápido
- Considerar WebP en futuro para mejor compresión

## Testing

### Componentes a Probar

#### InteractiveFlyerImage
- [ ] Botones se posicionan correctamente en diferentes tamaños
- [ ] Modal abre/cierra correctamente
- [ ] Google Maps abre con coordenadas correctas
- [ ] Resize listener funciona

#### ConfirmationModal
- [ ] Validación de formulario
- [ ] Guardado en Supabase
- [ ] Manejo de errores
- [ ] Limpiar formulario después de éxito

#### Supabase Integration
- [ ] saveRSVP() inserta fila correctamente
- [ ] Timestamps se agregan automáticamente
- [ ] Errores se capturan y propagan

## Deployment Checklist

- [ ] Variables de ambiente configuradas en hosting
- [ ] Tabla 'rsvps' creada en Supabase
- [ ] Políticas de RLS configuradas
- [ ] npm run build ejecuta sin errores
- [ ] Testar en móvil y desktop
- [ ] Google Maps abre correctamente
- [ ] Modal guarda datos correctamente
- [ ] Flyer image visible en producción
- [ ] SEO metadata correcta

## Mantenimiento

### Monitoreo
- Revisar tabla 'rsvps' periódicamente
- Verificar errores en logs de Supabase
- Monitorear performance en Vercel Analytics

### Actualizaciones
- Mantener dependencias actualizadas
- Next.js, React, Supabase
- Tailwind CSS

### Mejoras Futuras
- Validación de email
- Sistema de notificaciones
- Dashboard de admin
- Exportar RSVPs a CSV
- Recordatorio por email
