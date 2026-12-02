# 🚀 Guía de Despliegue en Vercel

Este proyecto está listo para desplegar en Vercel. Sigue estos pasos:

## Opción 1: Deploy con GitHub (Recomendado)

### 1. Crear repositorio en GitHub

Ve a https://github.com/new y crea un nuevo repositorio. Luego:

```bash
git remote add origin https://github.com/[tu-usuario]/[nombre-repo].git
git branch -M main
git push -u origin main
```

### 2. Conectar con Vercel

1. Ve a https://vercel.com
2. Haz clic en **"Add New..." → "Project"**
3. Selecciona tu repositorio de GitHub
4. Verifica las configuraciones:
   - Framework: **Next.js**
   - Build Command: **npm run build**
5. Haz clic en **"Deploy"**

¡Listo! Tu proyecto se desplegará automáticamente.

---

## Opción 2: Deploy con CLI (Sin GitHub)

```bash
# 1. Instalar Vercel CLI (si no lo tienes)
npm install -g vercel

# 2. Login en tu cuenta Vercel
vercel login

# 3. Desplegar en producción
vercel --prod
```

Vercel te hará preguntas sobre el proyecto. Usa los valores por defecto.

---

## Verificación Post-Deploy

Después de desplegar, verifica que todo funciona:

- ✅ La imagen del flyer se ve completa
- ✅ Botón "CONFIRMAR ASISTENCIA" abre el modal
- ✅ Selector de acompañantes (0, 1, 2)
- ✅ Formulario pide solo el nombre
- ✅ "Confirmar por WhatsApp" abre WhatsApp con mensaje personalizado
- ✅ Botón "ROMOS BAR" abre Google Maps correctamente

---

## Dominio Personalizado (Opcional)

Si tienes un dominio personalizado:

1. Ve a tu proyecto en https://vercel.com/dashboard
2. Settings → Domains
3. Agrega tu dominio
4. Sigue las instrucciones de DNS

---

## Variables de Entorno (Opcional)

Si en el futuro quieres agregar Supabase:

1. Ve a Project Settings → Environment Variables
2. Agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Troubleshooting

| Problema | Solución |
|----------|----------|
| Build falla | Revisa `npm run build` localmente primero |
| Vercel CLI no encontrado | `npm install -g vercel` |
| Caché viejo en navegador | Presiona Ctrl+Shift+R (limpia caché) |
| Los botones no funcionan | Revisa DevTools → Console por errores |

---

**¿Necesitas ayuda?** 
- Dashboard: https://vercel.com/dashboard
- Documentación: https://vercel.com/docs
