# Longos Puercos 2026 - Landing Page

Una invitación digital elegante y premium para la cena anual de Longos Puercos 2026.

## 🎯 Características

- ✨ **Diseño Premium**: Flyer profesional con elementos interactivos superpuestos
- 📱 **Mobile-First**: Totalmente responsive en todos los dispositivos
- 🗺️ **Google Maps Integration**: Botón para ver ubicación directamente
- 📝 **RSVP Modal**: Confirmación de asistencia con formulario elegante
- 🌐 **Supabase Backend**: Almacenamiento de confirmaciones en base de datos
- 🎨 **Paleta Elegante**: Oro, blanco roto, y fondos oscuros

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd invitacion-cena-2026

# Instalar dependencias
npm install

# Crear .env.local con credenciales de Supabase
cp .env.example .env.local
```

### Configuración de Supabase

1. Ir a [Supabase Console](https://app.supabase.com)
2. Crear un nuevo proyecto o usar uno existente
3. Copiar las credenciales:
   - `NEXT_PUBLIC_SUPABASE_URL`: URL del proyecto
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Clave anónima

4. Actualizar `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

5. Crear tabla en Supabase:
```sql
CREATE TABLE rsvps (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  companions INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000` (o 3001 si 3000 está en uso)

## 📐 Estructura del Proyecto

```
invitacion-cena-2026/
├── app/
│   ├── components.InteractiveFlyerImage.tsx  # Componente principal del flyer
│   ├── components.ConfirmationModal.tsx      # Modal de confirmación RSVP
│   ├── lib.supabase.ts                       # Cliente y funciones de Supabase
│   ├── lib.constants.ts                      # Constantes y datos del evento
│   ├── lib.theme-provider.tsx                # Proveedor de tema
│   ├── layout.tsx                            # Layout global
│   └── page.tsx                              # Página principal
├── public/
│   └── flyer.png                             # Imagen del flyer
├── tailwind.config.ts                        # Configuración de Tailwind
└── package.json
```

## 🎨 Diseño

### Paleta de Colores
- **Fondo Oscuro**: `#0F1115`
- **Dorado**: `#C8A96B`
- **Blanco Roto**: `#F5F2EA`
- **Granate Oscuro**: `#6B1E1E`

### Tipografía
- **Títulos**: Playfair Display (elegante y sofisticada)
- **Cuerpo**: Inter (clara y moderna)

## 🔧 Componentes Principales

### InteractiveFlyerImage
Componente que renderiza el flyer como imagen de fondo con dos botones interactivos superpuestos:

1. **Botón "Confirmar Asistencia"** (73% desde arriba, 50% desde la izquierda)
   - Abre modal para seleccionar acompañantes
   - Formulario para guardar datos personales
   - Almacena confirmación en Supabase

2. **Botón "Ubicación"** (56% desde arriba, derecha 8%)
   - Abre Google Maps con coordenadas del evento
   - Permite navegar a la dirección

### ConfirmationModal
Modal elegante para:
- Seleccionar número de acompañantes (0, 1, o 2)
- Ingresar nombre, email y teléfono
- Enviar datos a Supabase

## 📱 Responsive Design

Los botones interactivos se posicionan usando:
- `position: absolute` para precisión
- Porcentajes (top, left, right, width, height) para escalabilidad
- `aspect-ratio` en el contenedor para mantener proporción

Esto garantiza que los botones se mantengan en las mismas posiciones relativas en cualquier tamaño de pantalla.

## 🐛 Debug Mode

En desarrollo, los botones tienen bordes visuales:
- Azul: Botón de confirmación de asistencia
- Verde: Botón de ubicación

Desaparece en producción (`process.env.NODE_ENV === 'production'`)

## 📦 Build para Producción

```bash
npm run build
npm run start
```

## 🌍 Desplegar

La aplicación está lista para desplegar en:
- Vercel (recomendado para Next.js)
- Netlify
- AWS Amplify
- Cualquier host que soporte Node.js

### Despliegue en Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel
```

**🎉 Sitio en Producción**: https://invitacion-cena-2026.vercel.app

## 📋 Evento

- **Nombre**: LONGOS PUERCOS
- **Fecha**: Sábado 19 de diciembre de 2026
- **Hora**: 20:00
- **Lugar**: Romos Bar
- **Dirección**: Calle del Gral. Ricardos, 205, Carabanchel, 28025 Madrid

## 🤝 Características del Evento

- Cena de bienvenida
- Brindis y toasts
- Entretenimiento y sorpresas
- Música y conversación
- Sobremesa

## 📞 Contacto

Para consultas sobre el evento, contacta con los organizadores de Longos Puercos.

---

Creado con ❤️ para Longos Puercos 2026
