import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GenericMessageDto, MessageResponse } from './dto/generic-message.dto';
import { ProviderFactory } from './providers/provider.factory';
import { ProviderType } from './enums/provider-type.enum';
import { IMessagingProvider } from './providers/provider.interface';
//!--------------------------------------------------------------------
import { MessageEventLogSevice } from '../database/services/message-event-log.service';
import { OnModuleInit } from '@nestjs/common';
//!--------------------------------------------------------------------

/**
 * Main orchestrator service for messaging gateway
 * Manages multiple messaging providers and routes messages accordingly
 */
@Injectable()                        //!-----------------------
export class MessagingGatewayService /*implements OnModuleInit*/{
  private readonly logger = new Logger(MessagingGatewayService.name);
  private readonly providers: Map<ProviderType, IMessagingProvider> = new Map();
  private readonly defaultProvider: ProviderType;

  constructor(
    private readonly providerFactory: ProviderFactory,
    private readonly configService: ConfigService,
    //!--------------------------------------------------------------------
    private readonly messageEventLogSevice: MessageEventLogSevice,
    //!--------------------------------------------------------------------
  ) {
    this.defaultProvider =
      this.configService.get<ProviderType>('messagingGateway.defaultProvider') ||
      ProviderType.CHAT2DESK;
    this.initializeProviders();
  }

  /**
   * Initialize all enabled providers
   */
  private initializeProviders(): void {
    const enabledProviders = this.providerFactory.getEnabledProviders();
    enabledProviders.forEach((providerType) => {
      try {
        const provider = this.providerFactory.createProvider(providerType);

        if (provider.isConfigured()) {
          this.providers.set(providerType, provider);
          this.logger.log(`Provider ${providerType} initialized and configured`);
        } else {
          this.logger.warn(
            `Provider ${providerType} is enabled but not properly configured. Missing: ${provider.getRequiredConfig().join(', ')}`,
          );
        }
      } catch (error) {
        this.logger.error(`Failed to initialize provider ${providerType}: ${error.message}`);
      }
    });

    if (this.providers.size === 0) {
      this.logger.warn('No providers are configured. Messages will not be sent.');
    }
  }

  /**
   * Send a message using the default provider
   * @param message - Generic message to send
   * @returns Response from the provider
   */
  async send(message: GenericMessageDto): Promise<MessageResponse> {
    return this.sendTo(message, this.defaultProvider);
  }

  /**
   * Send a message to a specific provider
   * @param message - Generic message to send
   * @param providerType - Target provider type
   * @returns Response from the provider
   */
  async sendTo(message: GenericMessageDto, providerType: ProviderType): Promise<MessageResponse> {
    const provider = this.providers.get(providerType);

    if (!provider) {
      const error = `Provider ${providerType} is not available or not configured`;
      this.logger.error(error);
      return {
        success: false,
        error,
        provider: providerType,
      };
    }

    try {
      this.logger.log(`Sending message via ${providerType}`);
      return await provider.send(message);
    } catch (error) {
      this.logger.error(`Failed to send via ${providerType}: ${error.message}`, error.stack);
      return {
        success: false,
        error: error.message,
        provider: providerType,
      };
    }
  }

  /**
   * Send a message to multiple providers
   * @param message - Generic message to send
   * @param providerTypes - Array of provider types to send to
   * @returns Array of responses from each provider
   */
  async sendMultiple(
    message: GenericMessageDto,
    providerTypes?: ProviderType[],
  ): Promise<MessageResponse[]> {
    const targets = providerTypes || Array.from(this.providers.keys());

    this.logger.log(`Sending message to ${targets.length} providers: ${targets.join(', ')}`);

    const promises = targets.map((type) => this.sendTo(message, type));

    return Promise.all(promises);
  }



  /**
   * Get a specific provider instance
   * @param providerType - Provider type
   * @returns Provider instance or undefined
   */
  getProvider(providerType: ProviderType): IMessagingProvider | undefined {
    return this.providers.get(providerType);
  }

  /**
   * Check if a provider is available
   * @param providerType - Provider type
   * @returns True if provider is configured and available
   */
  isProviderAvailable(providerType: ProviderType): boolean {
    return this.providers.has(providerType);
  }

  /**
   * Get all available provider types
   * @returns Array of available provider types
   */
  getAvailableProviders(): ProviderType[] {
    return Array.from(this.providers.keys());
  }

  /**
   * Get the default provider type
   * @returns Default provider type
   */
  getDefaultProvider(): ProviderType {
    return this.defaultProvider;
  }

  /**
   * Check if any provider is configured
   * @returns True if at least one provider is available
   */
  hasProviders(): boolean {
    return this.providers.size > 0;
  }

  //!------------------------------------------------------------------------------------
  async testDatabaseConnection() {
    console.log('Iniciando prueba de conexión a MySQL...');

    const result = await this.messageEventLogSevice.logEvent({
      channel_id: 1,
      origin_phone: '+5211111111111',
      destination_phone: '+5212222222222',
      message_type: 'inbound',
      status: 'sent',
      payload: { test: 'conexion_ok' },
    });

    console.log('Evento guardado correctamente:', result);
  }
  /*
  async onModuleInit() {
    await this.testDatabaseConnection();
  }
  */
  //!------------------------------------------------------------------------------------ 
}
