import { IsString, IsOptional, IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

/**
 * Generic sender information
 */
export class SenderInfo {
  @IsString()
  id: string;

  @IsOptional()
  @IsString()
  nickname?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsObject()
  customFields?: Record<string, any>;
}

/**
 * Generic message content
 */
export class MessageContent {
  @IsString()
  text: string;

  @IsOptional()
  @IsString()
  attachmentUrl?: string;

  @IsOptional()
  @IsString()
  attachmentFilename?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  type?: string;
}

/**
 * Generic message DTO - Platform agnostic message structure
 * This DTO serves as a unified format that can be transformed to any provider's specific format
 */
export class GenericMessageDto {
  @IsString()
  source: string; // 'tiktok', 'whatsapp', 'instagram', etc.

  @IsString()
  destination: string; // Destination identifier (channel, chat, etc.)

  @ValidateNested()
  @Type(() => MessageContent)
  content: MessageContent;

  @ValidateNested()
  @Type(() => SenderInfo)
  sender: SenderInfo;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>; // Flexible metadata for provider-specific data
}

/**
 * Response from any messaging provider
 */
export interface MessageResponse {
  success: boolean;
  messageId?: string;
  error?: string;
  details?: any;
  provider?: string;
}
