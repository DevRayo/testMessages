#!/bin/bash

# Script para probar el envío de mensajes a TikTok Business Messaging API
# Uso: ./test-send-message.sh USER_ID "Tu mensaje aquí"

# Colores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuración
API_URL="http://localhost:3000/api/tiktok/send-message"

# Verificar argumentos
if [ $# -lt 2 ]; then
    echo -e "${RED}Error: Faltan argumentos${NC}"
    echo ""
    echo "Uso: $0 USER_ID \"Mensaje\""
    echo ""
    echo "Ejemplo:"
    echo "  $0 user_123456 \"Hola desde la API\""
    exit 1
fi

USER_ID=$1
MESSAGE=$2

echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}📨 Enviando mensaje a TikTok Business API${NC}"
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${GREEN}Destinatario:${NC} $USER_ID"
echo -e "${GREEN}Mensaje:${NC} $MESSAGE"
echo ""
echo -e "${YELLOW}Enviando...${NC}"
echo ""

# Realizar la petición
RESPONSE=$(curl -s -X POST "$API_URL" \
  -H "Content-Type: application/json" \
  -d "{
    \"recipient_id\": \"$USER_ID\",
    \"message_type\": \"text\",
    \"text\": \"$MESSAGE\"
  }")

# Verificar si la respuesta contiene "success": true
if echo "$RESPONSE" | grep -q '"success":true'; then
    echo -e "${GREEN}✅ Mensaje enviado exitosamente!${NC}"
    echo ""
    echo -e "${GREEN}Respuesta:${NC}"
    echo "$RESPONSE" | jq '.' 2>/dev/null || echo "$RESPONSE"
else
    echo -e "${RED}❌ Error al enviar el mensaje${NC}"
    echo ""
    echo -e "${RED}Respuesta:${NC}"
    echo "$RESPONSE" | jq '.' 2>/dev/null || echo "$RESPONSE"
    exit 1
fi

echo ""
echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

