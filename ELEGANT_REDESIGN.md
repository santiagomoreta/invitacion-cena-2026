# Rediseño Elegante - LONGOS PUERCOS 2026

## Visión General

Transformación completa de una landing page con estética gaming/festival EDM a una **invitación premium a un evento privado distinguido**.

La nueva dirección visual transmite:
- ✨ **Elegancia**
- 👑 **Exclusividad**
- 🎩 **Madurez**
- 🏛️ **Tradición**
- 🤝 **Amistad**
- 🎊 **Reencuentro**

## Paleta de Colores

### Colores Base
```
Fondo:        #0F1115 (Negra sofisticada)
Dorado:       #C8A96B (Acento premium)
Blanco roto:  #F5F2EA (Contenido)
Granate:      #6B1E1E (Detalles)
```

### Principios de Uso
- **Moderación**: Los colores se utilizan con sobriedad
- **Contraste**: Alto contraste para legibilidad
- **Sutileza**: Bordes sutiles, sombras suaves
- **Espacio**: Mucho espacio en blanco

## Tipografía

| Uso | Familia | Peso | Notas |
|-----|---------|------|-------|
| Títulos (H1-H6) | Playfair Display | 400-700 | Elegancia clásica |
| Contenido | Inter | 400-600 | Legibilidad moderna |

## Componentes Rediseñados

### 1. Hero Section
**Antes**: Título arcoíris, fondos degradados, efectos glow
**Después**: Minimalista, líneas divisoras de oro, espaciado generoso

```
LONGOS PUERCOS
─────
CENA ANUAL 2026

Una noche para brindar, reencontrarnos y crear nuevos recuerdos.

19 de diciembre · 20:00
Romos Bar
Calle del Gral. Ricardos, 205
Carabanchel, Madrid

[Confirmar asistencia] ← Botón elegante
─────
```

**Características**:
- Tipografía Playfair Display prominente
- Divisores sutiles en dorado
- Botón principal: fondo dorado, texto oscuro
- Hover effect: opacidad suave

### 2. Countdown
**Antes**: Boxes con bordes fluorescentes, múltiples colores
**Después**: Grid limpio con bordes dorados sutiles

```
Faltan

┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐
│ 00   │  │ 00   │  │ 00   │  │ 00   │
└──────┘  └──────┘  └──────┘  └──────┘
  Días     Horas   Minutos  Segundos

─────
Una noche especial te espera
```

**Características**:
- Boxes simples con borde de oro
- Tipografía Playfair Display en números
- Labels en Inter uppercase
- Mensaje inspirador

### 3. Event Info
**Antes**: 6 tarjetas con colores diferentes y hover glow
**Después**: Lista elegante con separadores

```
La Noche

Cena de bienvenida
Comida de calidad en ambiente exclusivo

Brindis y toasts
Momento de celebración entre amigos

Entretenimiento
Juegos y sorpresas

─────
Un evento pensado para celebrar la amistad
```

**Características**:
- Títulos en Playfair Display con color dorado
- Descripciones en Inter gris claro
- Separadores horizontales sutiles
- Hover effect: cambio de opacidad

### 4. Attendees List
**Antes**: Avatares con gradientes fluorescentes, roles destacados en color
**Después**: Avatares con tonos tierra, diseño sofisticado

```
Miembros Confirmados
La tribu se reúne

[D]  [C]  [M]
Diego López    Carlos Mendoza    Manuel Rodríguez
Co-fundador    Co-fundador
Ecuador        Ecuador           Ecuador
```

**Características**:
- Avatares circulares con colores tierra (#8B7355, #7A6B5D, etc.)
- Nombre en Playfair Display
- Rol en uppercase (si aplica)
- País en gris claro
- Grid responsive: 1 col mobile, 2 col tablet, 3 col desktop

### 5. RSVP Form
**Antes**: Inputs coloridos, confirmación con emojis
**Después**: Inputs minimalistas con bordes inferiores

```
Confirma tu asistencia
Queremos contar contigo en esta noche especial

─────

Nombre *
[─────────────────────────────────────]

Email *
[─────────────────────────────────────]

¿Asistirás? *
[─────────────────────────────────────]

              [Confirmar]
```

**Características**:
- Labels en uppercase tracking ancho
- Inputs con solo borde inferior (dorado)
- Foco: cambio de borde sin fondo
- Validación simple
- Mensaje de éxito: "Gracias. Tu confirmación ha sido registrada."

### 6. Footer
**Antes**: Información dispersa con colores neón
**Después**: Grid limpio con información organizada

```
LONGOS PUERCOS
─────

Fecha              Lugar             Consultas
19 de diciembre    Romos Bar         Contacta con
20:00              Calle Gral...     los organizadores

─────
© 2026 Longos Puercos. Todos los derechos reservados.
```

**Características**:
- 3 columnas de información
- Separadores sutiles
- Copyright al pie

## Componentes Eliminados

### Gallery
- **Razón**: No necesaria para invitación elegante
- **Alternativa**: Dejar que la experiencia sea minimalista

### EventMap
- **Razón**: Reemplazada por dirección clara en texto
- **Alternativa**: Información textual integrada en componentes

## Cambios Técnicos

### Tailwind Config
```typescript
colors: {
  elegant: {
    dark: '#0F1115',
    gold: '#C8A96B',
    cream: '#F5F2EA',
    burgundy: '#6B1E1E',
  }
}
```

### Fuentes
```typescript
// layout.tsx
const playfair = Playfair_Display({...})
const inter = Inter({...})
```

### Animaciones
- Eliminadas: glow, float, pulse-slow (neón)
- Mantenidas: fadeIn, fadeInUp (sutiles)

## Paleta de Colores Tierra para Avatares

| Color | Hex | Uso |
|-------|-----|-----|
| Marrón 1 | #8B7355 | Avatares |
| Marrón 2 | #7A6B5D | Avatares |
| Marrón 3 | #6B5D4F | Avatares |

## Inspiración Visual

- **Four Seasons Hotels**: Lujo discreto
- **Soho House**: Exclusividad privada
- **Apple**: Minimalismo sofisticado
- **Notion**: Tipografía elegante
- **Restaurantes de alta calidad**: Presentación refinada

## Resultado Final

✅ Invitación a evento privado distinguido
✅ Aspecto sofisticado y premium
✅ Fácil de leer y navegar
✅ Elegancia sin excesos
✅ Accesibilidad WCAG AA mantenida
✅ Performance optimizado

## Próximos Pasos

1. ✅ Rediseño completado
2. ✅ Build exitoso sin errores
3. ✅ Dev server ejecutándose
4. ⏭️ Validar en navegador
5. ⏭️ Ajustes finales si es necesario
6. ⏭️ Desplegar en Vercel

---

**Estado**: ✨ COMPLETADO - Proyecto transformado a diseño elegante premium
**Fecha**: 2 de Diciembre de 2026
**Paleta**: Elegante, minimalista, premium
**Tipografía**: Playfair Display + Inter
