# 🚀 Quick Start Guide

Guía rápida para comenzar en 5 minutos.

## 1️⃣ Instalar dependencias

```bash
npm install
```

## 2️⃣ Configurar credenciales

Edita el archivo `.env` y agrega tus credenciales de TikTok:

```env
TIKTOK_CLIENT_KEY=tu_client_key
TIKTOK_CLIENT_SECRET=tu_client_secret
TIKTOK_REDIRECT_URI=http://localhost:3000/api/tiktok/callback
```

## 3️⃣ Iniciar aplicación

```bash
npm run start:dev
```

## 4️⃣ Probar localmente (sin ngrok)

Abre en tu navegador:
```
http://localhost:3000/api/docs
```

## 5️⃣ Configurar para TikTok (con ngrok)

En otra terminal:

```bash
ngrok http 3000
```

Copia la URL HTTPS de ngrok y:
1. Actualiza `TIKTOK_REDIRECT_URI` en `.env`
2. Agrega la misma URL en TikTok Developer Portal
3. Reinicia la aplicación

## 6️⃣ Probar OAuth Flow

Visita:
```
http://localhost:3000/api/tiktok/auth
```

¡Eso es todo! 🎉

Para más detalles, consulta `SETUP_GUIDE.md`

