import { ApiProperty } from '@nestjs/swagger';

export class WebhookResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'Message received successfully' })
  message: string;

  @ApiProperty({ example: 'msg_test_123' })
  message_id: string;
}
