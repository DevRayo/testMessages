import { Controller, Post, Body, Logger, Res, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';
import { MessageWebhookDto } from '../dto/webhook/message-webhook.dto';
import { WebhookResponseDto } from '../dto/webhook/webhook-response.dto';
import { SendMessageDto, SendMessageResponseDto } from '../dto/webhook/send-message.dto';
import { Public } from '../../../../common/decorators/public.decorator';
import { ApiKeyAuth } from '../../../../common/decorators/api-key-auth.decorator';
import { MessagingGatewayService } from '../../../messaging-gateway/messaging-gateway.service';
import { TikTokToGenericMapper } from '../../../messaging-gateway/mappers/tiktok-to-generic.mapper';
import { Chat2DeskProvider } from '../../../messaging-gateway/providers/chat2desk/chat2desk.provider';
import { ProviderType } from '../../../messaging-gateway/enums/provider-type.enum';
import { SenderService } from '../../sender.service';
import { GenericOutboundMessageDto } from '../../dto/generic-outbound-message.dto';
import { PlatformType } from '../../enums/platform-type.enum';
import { ContentType } from '../../enums/content-type.enum';

@ApiTags('tiktok-messages')
@Controller('tiktok/messages')
export class TiktokMessagingController {
  private readonly logger = new Logger(TiktokMessagingController.name);
  private readonly tiktokMapper = new TikTokToGenericMapper();

  constructor(
    private readonly messagingGateway: MessagingGatewayService,
    private readonly sender: SenderService,
  ) {}

  @Post('inbox')
  @Public()
  @ApiOperation({
    summary: 'TikTok Business Messaging Webhook',
    description:
      'Receives incoming messages from TikTok Business Messaging API webhook and forwards to messaging gateway',
  })
  @ApiResponse({
    status: 200,
    description: 'Message received and processed successfully',
    type: WebhookResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid message format',
  })
  async handleIncomingMessage(@Body() webhookData: MessageWebhookDto, @Res() res: Response) {
    try {
      const { message } = webhookData;
      if (!this.messagingGateway.hasProviders()) {
        const response: WebhookResponseDto = {
          success: true,
          message: 'Message received (No messaging providers configured)',
          message_id: message.message_id,
        };
        return res.status(HttpStatus.BAD_REQUEST).json(response);
      }
      const chat2deskProvider = this.messagingGateway.getProvider(
        ProviderType.CHAT2DESK,
      ) as Chat2DeskProvider;
      const channelId = chat2deskProvider?.getChannelId() || '1';
      const genericMessage = this.tiktokMapper.toGeneric(webhookData, channelId);
      const result = await this.messagingGateway.send(genericMessage);
      if (!result.success) {
        this.logger.error(`Failed to forward message: ${result.error}`);
        return res.status(HttpStatus.BAD_GATEWAY).json({
          success: false,
          message: 'Failed to forward message',
          error: result.error,
          details: result.details,
        });
      }
      this.logger.log(`Message successfully forwarded via ${result.provider}: ${result.messageId}`);
      const response: WebhookResponseDto = {
        success: true,
        message: `Message received and forwarded via ${result.provider}`,
        message_id: message.message_id,
      };
      return res.status(HttpStatus.OK).json(response);
    } catch (error) {
      this.logger.error(`Failed to process incoming message: ${error.message}`, error.stack);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'Failed to process message',
        error: error.message,
      });
    }
  }

  @Post('send')
  @ApiKeyAuth()
  @ApiOperation({
    summary: 'Send message to TikTok user',
    description:
      'Sends a message to a TikTok user via Business Messaging API. Requires valid API Key in X-API-Key header.',
  })
  @ApiResponse({
    status: 200,
    description: 'Message sent successfully',
    type: SendMessageResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid message data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Missing or invalid API Key / No valid access token',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error - Failed to send message',
  })
  async sendMessage(@Body() sendMessageDto: SendMessageDto, @Res() res: Response) {
    try {
      const outboundMessage: GenericOutboundMessageDto = {
        platform: PlatformType.TIKTOK,
        recipientId: sendMessageDto.recipient,
        conversationId: sendMessageDto.recipient,
        contentType: this.mapMessageType(sendMessageDto.message_type),
        content: {
          text: sendMessageDto.text.body,
        },
        metadata: {
          businessId: sendMessageDto.business_id,
          recipientType: sendMessageDto.recipient_type,
        },
      };

      const result = await this.sender.send(outboundMessage);

      if (!result.success) {
        const statusCode = result.error?.includes('No valid access token')
          ? HttpStatus.UNAUTHORIZED
          : HttpStatus.BAD_GATEWAY;

        return res.status(statusCode).json({
          success: false,
          message: 'Failed to send message',
          error: result.error,
          details: result.details,
        });
      }

      return res.status(HttpStatus.OK).json({
        success: true,
        message: 'Message sent successfully',
        message_id: result.messageId,
        timestamp: result.timestamp,
      });
    } catch (error) {
      this.logger.error(`Failed to send message: ${error.message}`, error.stack);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'Failed to send message',
        error: error.message,
      });
    }
  }

  private mapMessageType(messageType: string): ContentType {
    const mapping: Record<string, ContentType> = {
      TEXT: ContentType.TEXT,
      IMAGE: ContentType.IMAGE,
      VIDEO: ContentType.VIDEO,
      AUDIO: ContentType.AUDIO,
      DOCUMENT: ContentType.DOCUMENT,
      LOCATION: ContentType.LOCATION,
    }; 

    return mapping[messageType.toUpperCase()] || ContentType.TEXT;
  }
}
