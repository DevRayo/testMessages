import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class SenderDto {
  @ApiProperty({ example: 'user_test' })
  @IsString()
  user_id: string;

  @ApiProperty({ example: 'testuser' })
  @IsString()
  username: string;
}

class ContentDto {
  @ApiProperty({ example: 'text' })
  @IsString()
  type: string;

  @ApiProperty({ example: 'Hola, este es un mensaje de prueba 2' })
  @IsString()
  text: string;
}

class MessageDto {
  @ApiProperty({ example: 'msg_test_123' })
  @IsString()
  message_id: string;

  @ApiProperty({ example: 'conv_test_123' })
  @IsString()
  conversation_id: string;

  @ApiProperty({ type: SenderDto })
  @ValidateNested()
  @Type(() => SenderDto)
  @IsObject()
  sender: SenderDto;

  @ApiProperty({ type: ContentDto })
  @ValidateNested()
  @Type(() => ContentDto)
  @IsObject()
  content: ContentDto;

  @ApiProperty({ example: 1640000000 })
  @IsNumber()
  created_at: number;
}

export class MessageWebhookDto {
  @ApiProperty({ example: 'message.received' })
  @IsString()
  event_type: string;

  @ApiProperty({ example: 1640000000 })
  @IsNumber()
  timestamp: number;

  @ApiProperty({ type: MessageDto })
  @ValidateNested()
  @Type(() => MessageDto)
  @IsObject()
  message: MessageDto;
}
