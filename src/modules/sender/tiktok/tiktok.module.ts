import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TiktokAuthController } from './controllers/tiktok-auth.controller';
import { TiktokMessagingController } from './controllers/tiktok-messaging.controller';
import { TikTokAuthService } from './tiktok-auth.service';
import { ApiKeyGuard } from '../../../common/guards/api-key.guard';
import { MessagingGatewayModule } from '../../messaging-gateway/messaging-gateway.module';
import { SenderModule } from '../sender.module';

/**
 * TikTok Module - All TikTok related functionality
 * Includes authentication, webhooks, and messaging
 */
@Module({
  imports: [HttpModule, MessagingGatewayModule, SenderModule],
  controllers: [TiktokAuthController, TiktokMessagingController],
  providers: [TikTokAuthService, ApiKeyGuard],
  exports: [TikTokAuthService],
})
export class TiktokModule {}
