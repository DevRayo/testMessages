#!/bin/bash

# Script para iniciar la aplicación y ngrok simultáneamente
# Uso: ./scripts/start-with-ngrok.sh

echo "🚀 Starting TikTok Webhook with ngrok..."
echo ""

# Verificar si ngrok está instalado
if ! command -v ngrok &> /dev/null
then
    echo "❌ ngrok no está instalado"
    echo "Instálalo con: brew install ngrok (Mac) o descarga desde https://ngrok.com/download"
    exit 1
fi

# Verificar si el archivo .env existe
if [ ! -f .env ]; then
    echo "❌ Archivo .env no encontrado"
    echo "Copia env.example a .env y configura tus credenciales"
    exit 1
fi

# Iniciar ngrok en background
echo "📡 Iniciando ngrok en puerto 3000..."
ngrok http 3000 > /dev/null &
NGROK_PID=$!

# Esperar a que ngrok inicie
sleep 3

# Obtener la URL de ngrok
NGROK_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"https://[^"]*' | grep -o 'https://[^"]*' | head -1)

if [ -z "$NGROK_URL" ]; then
    echo "❌ No se pudo obtener la URL de ngrok"
    kill $NGROK_PID
    exit 1
fi

echo "✅ ngrok está corriendo en: $NGROK_URL"
echo "📋 Callback URL: $NGROK_URL/api/tiktok/callback"
echo ""
echo "⚠️  IMPORTANTE:"
echo "   1. Actualiza TIKTOK_REDIRECT_URI en .env con: $NGROK_URL/api/tiktok/callback"
echo "   2. Actualiza la Redirect URI en TikTok Developer Portal"
echo "   3. Reinicia esta aplicación"
echo ""
echo "🌐 Interfaz web de ngrok: http://localhost:4040"
echo ""

# Esperar a que el usuario presione una tecla
read -p "Presiona ENTER cuando hayas actualizado las configuraciones..."

# Iniciar la aplicación NestJS
echo ""
echo "🚀 Iniciando aplicación NestJS..."
npm run start:dev

# Cleanup: matar ngrok cuando termine la aplicación
trap "kill $NGROK_PID" EXIT

