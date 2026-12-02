#!/bin/bash

# Script para realizar auditoría de Lighthouse

echo "🚀 Iniciando auditoría de Lighthouse..."
echo ""

# Verificar si lighthouse está instalado
if ! command -v lighthouse &> /dev/null; then
    echo "📦 Instalando Lighthouse globalmente..."
    npm install -g lighthouse
fi

# Verificar si la app está corriendo localmente
if ! curl -s http://localhost:3000 > /dev/null; then
    echo "⚠️  La aplicación no está corriendo en localhost:3000"
    echo "🚀 Por favor, ejecuta 'npm run dev' en otra terminal"
    echo ""
    echo "Una vez que esté ejecutándose, vuelve a ejecutar este script."
    exit 1
fi

echo "✅ Aplicación detectada en localhost:3000"
echo "📊 Generando reporte de Lighthouse..."
echo ""

# Ejecutar Lighthouse
lighthouse http://localhost:3000 \
    --view \
    --output=html \
    --output-path=./lighthouse-report.html \
    --chrome-flags="--headless --no-sandbox" \
    --throttle-cpu-slowdown=4 \
    --throttle-method=simulate

echo ""
echo "✅ Reporte completado!"
echo "📄 Reporte guardado en: lighthouse-report.html"
echo ""
echo "📊 Métricas de Lighthouse:"
echo "   Performance > 90"
echo "   Accessibility > 95"
echo "   Best Practices > 90"
echo "   SEO > 95"
