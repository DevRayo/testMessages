import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class TextDto {
  @ApiProperty({
    description: 'Text body of the message',
  })
  @IsString()
  body: string;
}

export class SendMessageDto {
  @ApiProperty({
    example: '7123456789012345678',
    description: 'The TikTok Business ID',
  })
  @IsString()
  business_id: string;

  @ApiProperty({
    example: 'CONVERSATION',
    description: 'Type of recipient (CONVERSATION)',
  })
  @IsString()
  recipient_type: string;

  @ApiProperty({
    example: 'conv_test_123',
    description: 'The conversation ID or recipient identifier',
  })
  @IsString()
  recipient: string;

  @ApiProperty({
    example: 'TEXT',
    description: 'Type of message (TEXT, IMAGE, VIDEO, etc.)',
  })
  @IsString()
  message_type: string;

  @ApiProperty({
    type: TextDto,
    description: 'The text content of the message',
  })
  @ValidateNested()
  @Type(() => TextDto)
  @IsObject()
  text: TextDto;
}

export class SendMessageResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'Message sent successfully' })
  message: string;

  @ApiProperty({ example: 'msg_sent_123' })
  message_id: string;

  @ApiProperty({ example: 1640000000 })
  timestamp: number;
}
