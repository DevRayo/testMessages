import { IsString, IsNotEmpty, IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class TextContent {
  @ApiProperty({
    description: 'Message body text',
    example: 'Hello! This is a test message from our Business API.',
  })
  @IsString()
  @IsNotEmpty()
  body: string;
}

export class SendMessageDto {
  @ApiProperty({
    description: 'TikTok Business ID',
    example: '7123456789012345678',
  })
  @IsString()
  @IsNotEmpty()
  businessId: string;

  @ApiProperty({
    description: 'Recipient type',
    example: 'CONVERSATION',
    default: 'CONVERSATION',
  })
  @IsString()
  @IsNotEmpty()
  recipientType: string;

  @ApiProperty({
    description: 'Recipient identifier (conversation ID)',
    example: 'conv_7123456789012345678',
  })
  @IsString()
  @IsNotEmpty()
  recipient: string;

  @ApiProperty({
    description: 'Message type',
    example: 'TEXT',
    default: 'TEXT',
  })
  @IsString()
  @IsNotEmpty()
  messageType: string;

  @ApiProperty({
    description: 'Text content object',
    type: TextContent,
  })
  @IsObject()
  @ValidateNested()
  @Type(() => TextContent)
  text: TextContent;
}
