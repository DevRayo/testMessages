#!/bin/bash

# Script de inicio rápido para TikTok Webhook
# Uso: ./START.sh

clear

echo "╔════════════════════════════════════════════════════════════╗"
echo "║                                                            ║"
echo "║        🎉  TikTok Webhook - NestJS                        ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo ""
fi

# Verificar si el archivo .env existe
if [ ! -f ".env" ]; then
    echo "⚠️  No se encontró el archivo .env"
    echo ""
    echo "¿Quieres crear uno ahora? (y/n)"
    read -r response
    
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])+$ ]]; then
        cat > .env << EOL
# Server Configuration
PORT=3000
NODE_ENV=development

# TikTok OAuth Configuration
TIKTOK_CLIENT_KEY=your_tiktok_client_key_here
TIKTOK_CLIENT_SECRET=your_tiktok_client_secret_here
TIKTOK_REDIRECT_URI=http://localhost:3000/api/tiktok/callback

# TikTok API URLs
TIKTOK_AUTH_URL=https://business-api.tiktok.com/open_api/v1.3/oauth2/authorize/
TIKTOK_TOKEN_URL=https://business-api.tiktok.com/open_api/v1.3/tt_user/oauth2/token/

# Application Configuration
APP_NAME=TikTok Webhook
APP_VERSION=1.0.0
EOL
        echo "✅ Archivo .env creado"
        echo "📝 Edítalo con tus credenciales de TikTok antes de usar OAuth"
    else
        echo "❌ No se puede continuar sin archivo .env"
        exit 1
    fi
    echo ""
fi

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🚀 Iniciando la aplicación..."
echo ""
echo "📍 Endpoints disponibles:"
echo "   • Health:      http://localhost:3000/api"
echo "   • Swagger:     http://localhost:3000/api/docs"
echo "   • TikTok Auth: http://localhost:3000/api/tiktok/auth"
echo "   • TikTok Test: http://localhost:3000/api/tiktok/test"
echo ""
echo "🌐 Para probar con TikTok:"
echo "   1. En otra terminal: ngrok http 3000"
echo "   2. Actualiza .env con la URL de ngrok"
echo "   3. Configura la misma URL en TikTok Developer Portal"
echo ""
echo "📚 Documentación:"
echo "   • Lee LEEME_PRIMERO.md para empezar"
echo "   • Lee INSTRUCCIONES_RAPIDAS.md para setup rápido"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Dar un segundo para que el usuario lea
sleep 2

# Iniciar la aplicación
npm run start:dev

