#!/bin/bash

# 🎄 Script de Verificación del Proyecto
# Verifica que todo esté configurado correctamente

echo ""
echo "🎄 ========================================== 🎄"
echo "   Verificación del Proyecto - Cena 2026"
echo "🎄 ========================================== 🎄"
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PASSED=0
FAILED=0

# Función para verificar
check() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} $1"
        ((FAILED++))
    fi
}

# Verificar Node.js
echo -e "${YELLOW}📋 Verificando requisitos:${NC}"
node --version > /dev/null 2>&1
check "Node.js instalado"

npm --version > /dev/null 2>&1
check "npm instalado"

# Verificar archivos principales
echo ""
echo -e "${YELLOW}📂 Verificando archivos principales:${NC}"

test -f "package.json"
check "package.json existe"

test -f "tsconfig.json"
check "tsconfig.json existe"

test -f "tailwind.config.ts"
check "tailwind.config.ts existe"

test -f "next.config.ts"
check "next.config.ts existe"

test -f "app/page.tsx"
check "app/page.tsx existe"

test -f "app/layout.tsx"
check "app/layout.tsx existe"

# Verificar componentes
echo ""
echo -e "${YELLOW}🎨 Verificando componentes:${NC}"

for component in Hero Countdown EventInfo EventMap Gallery RSVPForm AttendeesList Footer; do
    test -f "app/components.${component}.tsx"
    check "Component: ${component}"
done

# Verificar archivos de lógica
echo ""
echo -e "${YELLOW}🔧 Verificando archivos de lógica:${NC}"

test -f "app/hooks.useCountdown.ts"
check "Hook: useCountdown"

test -f "app/lib.constants.ts"
check "Constants: lib.constants"

test -f "app/lib.theme-provider.tsx"
check "Provider: ThemeProvider"

test -f "app/data.attendees.ts"
check "Data: attendees"

test -f "app/utils.helpers.ts"
check "Utils: helpers"

# Verificar documentación
echo ""
echo -e "${YELLOW}📚 Verificando documentación:${NC}"

test -f "README.md"
check "README.md existe"

test -f "QUICK_START.md"
check "QUICK_START.md existe"

test -f "CUSTOMIZATION.md"
check "CUSTOMIZATION.md existe"

test -f "DEPLOYMENT.md"
check "DEPLOYMENT.md existe"

test -f "PROJECT_INVENTORY.md"
check "PROJECT_INVENTORY.md existe"

test -f "INDEX.md"
check "INDEX.md existe"

# Verificar configuración
echo ""
echo -e "${YELLOW}⚙️  Verificando configuración:${NC}"

test -f "vercel.json"
check "vercel.json existe"

test -f ".env.example"
check ".env.example existe"

# Verificar dependencias instaladas
echo ""
echo -e "${YELLOW}📦 Verificando dependencias:${NC}"

test -d "node_modules" && test -f "node_modules/next/package.json"
check "Next.js instalado" || echo -e "${YELLOW}   💡 Ejecuta: npm install${NC}"

test -d "node_modules" && test -f "node_modules/framer-motion/package.json"
check "Framer Motion instalado" || echo -e "${YELLOW}   💡 Ejecuta: npm install${NC}"

test -d "node_modules" && test -f "node_modules/tailwindcss/package.json"
check "Tailwind CSS instalado" || echo -e "${YELLOW}   💡 Ejecuta: npm install${NC}"

# Resumen
echo ""
echo -e "${YELLOW}📊 Resumen de Verificación:${NC}"
TOTAL=$((PASSED + FAILED))
echo -e "  ${GREEN}Pasadas: $PASSED${NC}/$TOTAL"
if [ $FAILED -gt 0 ]; then
    echo -e "  ${RED}Fallidas: $FAILED${NC}/$TOTAL"
else
    echo -e "  ${RED}Fallidas: $FAILED${NC}/$TOTAL"
fi

echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 ¡Todas las verificaciones pasaron!${NC}"
    echo ""
    echo -e "${YELLOW}Próximos pasos:${NC}"
    echo "  1. npm run dev              (Ejecutar en desarrollo)"
    echo "  2. npm run build            (Compilar para producción)"
    echo "  3. npm run type-check       (Verificar tipos)"
    echo ""
    exit 0
else
    echo -e "${RED}⚠️  Algunas verificaciones fallaron${NC}"
    echo ""
    echo -e "${YELLOW}Pasos para arreglar:${NC}"
    echo "  1. npm install              (Instalar dependencias)"
    echo "  2. npm install -g typescript (TypeScript global)"
    echo ""
    exit 1
fi
