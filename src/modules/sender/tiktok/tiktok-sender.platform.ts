import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ISenderPlatform } from '../platform.interface';
import { GenericOutboundMessageDto, SendResponse } from '../dto/generic-outbound-message.dto';
import { TikTokAuthService } from './tiktok-auth.service';
import { PlatformType } from '../enums/platform-type.enum';
import { ContentType } from '../enums/content-type.enum';

export interface TikTokSenderConfig {
  businessApiUrl: string;
  messagingApiVersion: string;
}

/**
 * TikTok platform implementation for sending messages
 */
@Injectable()
export class TikTokSenderPlatform implements ISenderPlatform {
  private readonly logger = new Logger(TikTokSenderPlatform.name);
  private readonly config: TikTokSenderConfig;

  constructor(
    private readonly httpService: HttpService,
    private readonly authService: TikTokAuthService,
    config: TikTokSenderConfig,
  ) {
    this.config = config;
  }

  getName(): string {
    return PlatformType.TIKTOK;
  }

  getRequiredConfig(): string[] {
    return ['businessApiUrl', 'messagingApiVersion', 'clientKey', 'clientSecret'];
  }

  isConfigured(): boolean {
    return !!(this.config.businessApiUrl && this.config.messagingApiVersion);
  }

  async send(message: GenericOutboundMessageDto): Promise<SendResponse> {
    try {
      const accessToken = await this.authService.getAccessToken();
      const endpoint = `${this.config.businessApiUrl}/open_api/${this.config.messagingApiVersion}/business/message/send/`;
      const tiktokPayload = this.buildTikTokPayload(message);
      this.logger.debug(`Sending message to TikTok: ${endpoint}`);
      const response = await firstValueFrom(
        this.httpService.post(endpoint, tiktokPayload, {
          headers: {
            'Content-Type': 'application/json',
            'Access-Token': accessToken,
          },
        }),
      );

      if (response.data.code !== undefined && response.data.code !== 0) {
        const errorMsg = response.data.message || 'Unknown error';
        throw new Error(`TikTok API error: ${errorMsg} (code: ${response.data.code})`);
      }

      const messageData = response.data.data || response.data;

      return {
        success: true,
        messageId: messageData.message_id || `msg_${Date.now()}`,
        platform: this.getName(),
        timestamp: Math.floor(Date.now() / 1000),
        details: messageData,
      };
    } catch (error) {
      this.logger.error(`Failed to send message to TikTok: ${error.message}`, error.stack);

      if (error.response) {
        this.logger.error(
          `TikTok API error response: ${JSON.stringify(error.response.data, null, 2)}`,
        );
        this.logger.error(`Status: ${error.response.status}`);
      }

      return {
        success: false,
        error: error.message,
        details: error.response?.data,
        platform: this.getName(),
      };
    }
  }

  /**
   * Build TikTok-specific payload from generic message
   */
  private buildTikTokPayload(message: GenericOutboundMessageDto): any {
    const payload: any = {
      business_id: message.metadata?.businessId,
      recipient_type: 'CONVERSATION',
      recipient: message.conversationId || message.recipientId,
      message_type: this.mapContentType(message.contentType),
    };

    if (message.content.text) {
      payload.text = { body: message.content.text };
    }

    if (message.content.mediaUrl) {
      payload.media = {
        url: message.content.mediaUrl,
        caption: message.content.caption,
      };
    }

    if (message.content.location) {
      payload.location = message.content.location;
    }

    return payload;
  }

  /**
   * Map generic content type to TikTok message type
   */
  private mapContentType(contentType: ContentType): string {
    const mapping: Record<ContentType, string> = {
      [ContentType.TEXT]: 'TEXT',
      [ContentType.IMAGE]: 'IMAGE',
      [ContentType.VIDEO]: 'VIDEO',
      [ContentType.AUDIO]: 'AUDIO',
      [ContentType.DOCUMENT]: 'DOCUMENT',
      [ContentType.LOCATION]: 'LOCATION',
    };

    return mapping[contentType] || 'TEXT';
  }
}
