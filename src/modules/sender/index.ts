/**
 * Sender Module - Unified interface for sending messages to social platforms
 * Export all public APIs
 */

// Main service and module
export { SenderService } from './sender.service';
export { SenderModule } from './sender.module';

// DTOs
export {
  GenericOutboundMessageDto,
  OutboundContent,
  SendResponse,
} from './dto/generic-outbound-message.dto';

// Enums
export { PlatformType } from './enums/platform-type.enum';
export { ContentType } from './enums/content-type.enum';

// Interfaces
export { ISenderPlatform } from './platform.interface';

// Factory
export { PlatformFactory } from './platform.factory';

// TikTok Platform
export { TikTokSenderPlatform } from './tiktok/tiktok-sender.platform';
export { TikTokAuthService } from './tiktok/tiktok-auth.service';
