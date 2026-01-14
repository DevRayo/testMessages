import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IMessagingProvider } from '../provider.interface';
import { GenericMessageDto, MessageResponse } from '../../dto/generic-message.dto';
import { Chat2DeskMapper } from './chat2desk.mapper';
import { ProviderType } from '../../enums/provider-type.enum';

export interface Chat2DeskConfig {
  apiUrl: string;
  apiToken: string;
  channelId: string;
}

/**
 * Chat2Desk messaging provider implementation
 */
@Injectable()
export class Chat2DeskProvider implements IMessagingProvider {
  private readonly logger = new Logger(Chat2DeskProvider.name);
  private readonly config: Chat2DeskConfig;

  constructor(
    private readonly httpService: HttpService,
    config: Chat2DeskConfig,
  ) {
    this.config = config;
  }

  getName(): string {
    return ProviderType.CHAT2DESK;
  }

  getRequiredConfig(): string[] {
    return ['apiUrl', 'apiToken', 'channelId'];
  }

  isConfigured(): boolean {
    return !!(this.config.apiUrl && this.config.apiToken && this.config.channelId);
  }

  async send(message: GenericMessageDto): Promise<MessageResponse> {
    try {
      const chat2deskMessage = Chat2DeskMapper.toChat2Desk(message);
      const endpoint = `${this.config.apiUrl}/v1/messages/inbox`;

      this.logger.debug(`Sending message to Chat2Desk: ${endpoint}`);

      const response = await firstValueFrom(
        this.httpService.post(endpoint, chat2deskMessage, {
          headers: {
            Authorization: `Token ${this.config.apiToken}`,
            'Content-Type': 'application/json',
          },
        }),
      );

      return {
        success: true,
        messageId: response.data?.id || response.data?.message_id,
        details: response.data,
        provider: this.getName(),
      };
    } catch (error) {
      this.logger.error(`Failed to send message to Chat2Desk: ${error.message}`, error.stack);

      if (error.response) {
        this.logger.error(
          `Chat2Desk API error response: ${JSON.stringify(error.response.data, null, 2)}`,
        );
        this.logger.error(`Status: ${error.response.status}`);
      }

      return {
        success: false,
        error: error.message,
        details: error.response?.data,
        provider: this.getName(),
      };
    }
  }

  /**
   * Get the configured channel ID
   */
  getChannelId(): string {
    return this.config.channelId;
  }
}
