import { IsString, IsOptional, IsEnum, ValidateNested, IsObject } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { PlatformType } from '../enums/platform-type.enum';
import { ContentType } from '../enums/content-type.enum';

/**
 * Content for outbound messages
 */
export class OutboundContent {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  text?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  caption?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  location?: { latitude: number; longitude: number };
}

/**
 * Generic outbound message DTO
 * Platform-agnostic format for sending messages to social platforms
 */
export class GenericOutboundMessageDto {
  @ApiProperty({ enum: PlatformType, example: PlatformType.TIKTOK })
  @IsEnum(PlatformType)
  platform: PlatformType;

  @ApiProperty({ example: 'user_123' })
  @IsString()
  recipientId: string;

  @ApiProperty({ example: 'conv_456', required: false })
  @IsOptional()
  @IsString()
  conversationId?: string;

  @ApiProperty({ enum: ContentType, example: ContentType.TEXT })
  @IsEnum(ContentType)
  contentType: ContentType;

  @ApiProperty({ type: OutboundContent })
  @ValidateNested()
  @Type(() => OutboundContent)
  content: OutboundContent;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

/**
 * Response from sending a message
 */
export interface SendResponse {
  success: boolean;
  messageId?: string;
  error?: string;
  details?: any;
  platform?: string;
  timestamp?: number;
}
