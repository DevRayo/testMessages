import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { IMessagingProvider } from './provider.interface';
import { ProviderType } from '../enums/provider-type.enum';
import { Chat2DeskProvider } from './chat2desk/chat2desk.provider';

/**
 * Factory for creating messaging provider instances
 */
@Injectable()
export class ProviderFactory {
  private readonly logger = new Logger(ProviderFactory.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Create a provider instance based on type
   * @param type - Provider type
   * @returns Provider instance
   */
  createProvider(type: ProviderType): IMessagingProvider {
    this.logger.debug(`Creating provider: ${type}`);

    switch (type) {
      case ProviderType.CHAT2DESK:
        return new Chat2DeskProvider(this.httpService, {
          apiUrl: this.configService.get<string>('messagingGateway.providers.chat2desk.apiUrl'),
          apiToken: this.configService.get<string>('messagingGateway.providers.chat2desk.apiToken'),
          channelId: this.configService.get<string>(
            'messagingGateway.providers.chat2desk.channelId',
          ),
        });

      default:
        throw new Error(`Unknown provider type: ${type}`);
    }
  }

  /**
   * Get all enabled providers from configuration
   * @returns Array of provider types that are enabled
   */
  getEnabledProviders(): ProviderType[] {
    const enabledProviders: ProviderType[] = [];
    const providers = this.configService.get('messagingGateway.providers');

    if (!providers) {
      return enabledProviders;
    }

    Object.entries(providers).forEach(([key, config]: [string, any]) => {
      if (config?.enabled) {
        const providerType = key as ProviderType;
        if (Object.values(ProviderType).includes(providerType)) {
          enabledProviders.push(providerType);
        }
      }
    });

    return enabledProviders;
  }
}
