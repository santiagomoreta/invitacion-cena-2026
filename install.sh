#!/bin/bash

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🎄 Instalando Cena de Navidad 2026${NC}"
echo ""

# Limpiar configuración de npm que pueda causar conflictos
echo -e "${BLUE}🔧 Limpiando configuración de npm...${NC}"
npm config set registry https://registry.npmjs.org/

# Instalar dependencias
echo -e "${BLUE}📦 Instalando dependencias...${NC}"
npm install

echo ""
echo -e "${GREEN}✅ Instalación completada${NC}"
echo ""
echo -e "${BLUE}🚀 Para iniciar en desarrollo:${NC}"
echo "   npm run dev"
echo ""
echo -e "${BLUE}🏗️  Para compilar para producción:${NC}"
echo "   npm run build"
echo "   npm start"
echo ""
echo -e "${BLUE}📋 Otros comandos disponibles:${NC}"
echo "   npm run lint      - Ejecutar linter"
echo "   npm run type-check - Verificar tipos"
echo ""
echo -e "${GREEN}¡Que disfrutes creando la invitación!${NC}"
