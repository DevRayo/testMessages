import { IsString, IsOptional, IsObject, IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

/**
 * Chat2Desk specific DTOs
 * These match the Chat2Desk API requirements
 */

export class Chat2DeskFromClientDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsNumber()
  phone?: number;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  nickname?: string;

  @IsOptional()
  @IsNumber()
  client_phone?: number;

  @IsOptional()
  @IsObject()
  custom_fields?: Record<string, string>;
}

export class Chat2DeskExtraDataDto {
  @IsOptional()
  @IsString()
  external_id?: string;

  @IsOptional()
  @IsString()
  conversation_id?: string;

  @IsOptional()
  @IsString()
  message_type?: string;

  @IsOptional()
  timestamp?: number | string;

  @IsOptional()
  tiktok_sender?: any;

  [key: string]: any;
}

export class Chat2DeskMessageDto {
  @IsString()
  channel_id: string;

  @IsString()
  body: string;

  @IsOptional()
  @IsString()
  attachment?: string;

  @IsOptional()
  @IsString()
  attachment_filename?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => Chat2DeskExtraDataDto)
  extra_data?: Chat2DeskExtraDataDto;

  @ValidateNested()
  @Type(() => Chat2DeskFromClientDto)
  from_client: Chat2DeskFromClientDto;
}
