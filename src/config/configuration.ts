export const configuration = () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  nodeEnv: process.env.NODE_ENV,
  app: {
    name: process.env.APP_NAME,
    version: process.env.APP_VERSION,
  },
  messagingGateway: {
    defaultProvider: process.env.MESSAGING_DEFAULT_PROVIDER || 'chat2desk',
    enableMulticast: process.env.MESSAGING_ENABLE_MULTICAST === 'true',
    providers: {
      chat2desk: {
        enabled: process.env.CHAT2DESK_ENABLED !== 'false',
        apiUrl: process.env.CHAT2DESK_API_URL || 'https://api.chat2desk.com.mx',
        apiToken: process.env.CHAT2DESK_API_TOKEN,
        channelId: process.env.CHAT2DESK_CHANNEL_ID || '1',
      },
    },
  },
  sender: {
    defaultPlatform: process.env.SENDER_DEFAULT_PLATFORM || 'tiktok',
    platforms: {
      tiktok: {
        enabled: process.env.SENDER_TIKTOK_ENABLED !== 'false',
        clientKey: process.env.TIKTOK_CLIENT_KEY,
        clientSecret: process.env.TIKTOK_CLIENT_SECRET,
        redirectUri: process.env.TIKTOK_REDIRECT_URI,
        authUrl: process.env.TIKTOK_AUTH_URL || 'https://business-api.tiktok.com/portal/auth',
        businessApiUrl: process.env.TIKTOK_BUSINESS_API_URL || 'https://business-api.tiktok.com',
        messagingApiVersion: process.env.TIKTOK_MESSAGING_API_VERSION || 'v1.0',
        tokenUrl:
          process.env.TIKTOK_TOKEN_URL ||
          'https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token/',
        webhookSecret: process.env.TIKTOK_WEBHOOK_SECRET,
        webhookVerifyToken: process.env.TIKTOK_WEBHOOK_VERIFY_TOKEN,
      },
    },
  },
});
