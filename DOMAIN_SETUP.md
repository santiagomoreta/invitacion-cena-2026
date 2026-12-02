# 🌐 Configuración de Dominios en Vercel

## Dominios Registrados

✅ Todos tus dominios están registrados en Vercel:

- **longospuercos.com** (Principal)
- **longospuercos.es**
- **longospuercos.info**
- **longospuercos.net**

---

## 📋 Instrucciones de Configuración DNS

Necesitas actualizar la configuración DNS en tu proveedor de dominios (donde compraste los dominios).

### OPCIÓN 1: Usar Nameservers de Vercel (Recomendado)

Esta es la opción más fácil. Reemplaza los nameservers actuales con los de Vercel:

```
Nameserver 1: ns1.vercel-dns.com
Nameserver 2: ns2.vercel-dns.com
```

**Pasos:**

1. Ve a tu proveedor de dominios (ej: Registro.com, Namecheap, etc.)
2. Busca la sección "DNS" o "Nameservers"
3. Reemplaza los nameservers actuales por los de Vercel
4. Guarda los cambios

**⏱️ Tiempo de propagación:** 24-48 horas

---

### OPCIÓN 2: Configurar Registros DNS Individuales

Si prefieres no cambiar los nameservers, puedes configurar registros DNS específicos:

#### Para: longospuercos.com

```
Tipo    Nombre       Valor
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A       @            76.76.21.21
CNAME   www          cname.vercel-dns.com.
```

#### Para: longospuercos.es

```
Tipo    Nombre       Valor
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A       @            76.76.21.21
CNAME   www          cname.vercel-dns.com.
```

#### Para: longospuercos.info

```
Tipo    Nombre       Valor
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A       @            76.76.21.21
CNAME   www          cname.vercel-dns.com.
```

#### Para: longospuercos.net

```
Tipo    Nombre       Valor
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A       @            76.76.21.21
CNAME   www          cname.vercel-dns.com.
```

---

## ✅ Verificar Configuración

Una vez hayas actualizado los DNS, puedes verificar que todo está configurado correctamente:

```bash
# Verificar un dominio específico
vercel domains verify longospuercos.com
vercel domains verify longospuercos.es
vercel domains verify longospuercos.info
vercel domains verify longospuercos.net

# Ver el estado actual de todos los dominios
vercel domains list
vercel domains inspect longospuercos.com
```

---

## 🔗 URLs Disponibles Después de la Configuración

Una vez completada la configuración DNS, tu sitio estará disponible en:

- 🌐 https://longospuercos.com
- 🌐 https://longospuercos.es
- 🌐 https://longospuercos.info
- 🌐 https://longospuercos.net

También funcionarán con `www`:
- 🌐 https://www.longospuercos.com
- 🌐 https://www.longospuercos.es
- 🌐 https://www.longospuercos.info
- 🌐 https://www.longospuercos.net

---

## 📞 Resueltas Comunes

### ¿Cuánto tarda en funcionar?
- Nameservers: 24-48 horas
- Registros DNS: 15 minutos a 2 horas

### ¿Mi dominio anterior sigue funcionando?
Sí, durante el tiempo de propagación ambos funcionarán. Luego solo funcionarán los que apunten a Vercel.

### ¿Dónde configuro los DNS?
En el panel de control de tu proveedor de dominios:
- Registro.com → Gestionar Dominio → DNS
- Namecheap → Manage → Nameservers o Advanced DNS
- GoDaddy → Configuración del Dominio → DNS

### ¿Cómo sé si está funcionando?
Puedes usar cualquiera de estas herramientas:
- https://www.nslookup.io/
- https://mxtoolbox.com/
- Comando: `nslookup longospuercos.com`

---

## 🔒 SSL/HTTPS

✅ Vercel provee certificados SSL automáticos para todos los dominios.

Los certificados se generarán automáticamente una vez la configuración DNS sea validada.

---

## 📊 Dashboard

Ver tu configuración en Vercel:
👉 https://vercel.com/travel-app20/invitacion-cena-2026/settings/domains

---

## 💡 Próximos Pasos

1. ✅ Actualizar DNS con tu proveedor (hoy)
2. ⏳ Esperar propagación (24-48 horas)
3. 🔍 Verificar con `vercel domains verify`
4. 🎉 ¡Disfrutar tu dominio personalizado!

---

**Cualquier duda, estoy aquí para ayudarte.** 🚀
