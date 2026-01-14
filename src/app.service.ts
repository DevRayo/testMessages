import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      message: 'TikTok Webhook Service is running!',
      status: 'healthy',
      timestamp: new Date().toISOString(),
    };
  }
}

