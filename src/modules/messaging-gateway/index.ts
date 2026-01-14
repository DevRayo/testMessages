/**
 * Messaging Gateway - Unified messaging provider interface
 * Export all public APIs
 */

// Main service and module
export { MessagingGatewayService } from './messaging-gateway.service';
export { MessagingGatewayModule } from './messaging-gateway.module';

// DTOs
export {
  GenericMessageDto,
  MessageContent,
  SenderInfo,
  MessageResponse,
} from './dto/generic-message.dto';

// Enums
export { ProviderType } from './enums/provider-type.enum';

// Interfaces
export { IMessagingProvider } from './providers/provider.interface';
export { IMessageMapper } from './mappers/mapper.interface';

// Mappers
export { TikTokToGenericMapper } from './mappers/tiktok-to-generic.mapper';

// Providers
export { ProviderFactory } from './providers/provider.factory';
export { Chat2DeskProvider } from './providers/chat2desk/chat2desk.provider';

// Provider DTOs
export {
  Chat2DeskMessageDto,
  Chat2DeskFromClientDto,
  Chat2DeskExtraDataDto,
} from './providers/chat2desk/chat2desk.dto';
