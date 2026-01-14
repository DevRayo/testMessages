import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GenericOutboundMessageDto, SendResponse } from './dto/generic-outbound-message.dto';
import { PlatformFactory } from './platform.factory';
import { PlatformType } from './enums/platform-type.enum';
import { ISenderPlatform } from './platform.interface';

/**
 * Main orchestrator service for sending messages to social platforms
 */
@Injectable()
export class SenderService {
  private readonly logger = new Logger(SenderService.name);
  private readonly platforms: Map<PlatformType, ISenderPlatform> = new Map();
  private readonly defaultPlatform: PlatformType;

  constructor(
    private readonly platformFactory: PlatformFactory,
    private readonly configService: ConfigService,
  ) {
    this.defaultPlatform =
      this.configService.get<PlatformType>('sender.defaultPlatform') || PlatformType.TIKTOK;
    this.initializePlatforms();
  }

  /**
   * Initialize all enabled platforms
   */
  private initializePlatforms(): void {
    const enabledPlatforms = this.platformFactory.getEnabledPlatforms();

    this.logger.log(`Initializing ${enabledPlatforms.length} sender platforms`);

    enabledPlatforms.forEach((platformType) => {
      try {
        const platform = this.platformFactory.createPlatform(platformType);

        if (platform.isConfigured()) {
          this.platforms.set(platformType, platform);
          this.logger.log(`Sender platform ${platformType} initialized and configured`);
        } else {
          this.logger.warn(
            `Sender platform ${platformType} is enabled but not properly configured. Missing: ${platform.getRequiredConfig().join(', ')}`,
          );
        }
      } catch (error) {
        this.logger.error(`Failed to initialize sender platform ${platformType}: ${error.message}`);
      }
    });

    if (this.platforms.size === 0) {
      this.logger.warn('No sender platforms are configured. Messages cannot be sent.');
    }
  }

  /**
   * Send a message using the default platform
   */
  async send(message: GenericOutboundMessageDto): Promise<SendResponse> {
    return this.sendTo(message, this.defaultPlatform);
  }

  /**
   * Send a message to a specific platform
   */
  async sendTo(message: GenericOutboundMessageDto, platformType: PlatformType): Promise<SendResponse> {
    const platform = this.platforms.get(platformType);

    if (!platform) {
      const error = `Sender platform ${platformType} is not available or not configured`;
      this.logger.error(error);
      return {
        success: false,
        error,
        platform: platformType,
      };
    }

    try {
      this.logger.log(`Sending message via ${platformType} to ${message.recipientId}`);
      return await platform.send(message);
    } catch (error) {
      this.logger.error(`Failed to send via ${platformType}: ${error.message}`, error.stack);
      return {
        success: false,
        error: error.message,
        platform: platformType,
      };
    }
  }

  /**
   * Send a message to multiple platforms
   */
  async sendMultiple(
    message: GenericOutboundMessageDto,
    platformTypes?: PlatformType[],
  ): Promise<SendResponse[]> {
    const targets = platformTypes || Array.from(this.platforms.keys());

    this.logger.log(`Sending message to ${targets.length} platforms: ${targets.join(', ')}`);

    const promises = targets.map((type) => this.sendTo(message, type));

    return Promise.all(promises);
  }

  /**
   * Get a specific platform instance
   */
  getPlatform(platformType: PlatformType): ISenderPlatform | undefined {
    return this.platforms.get(platformType);
  }

  /**
   * Check if a platform is available
   */
  isPlatformAvailable(platformType: PlatformType): boolean {
    return this.platforms.has(platformType);
  }

  /**
   * Get all available platform types
   */
  getAvailablePlatforms(): PlatformType[] {
    return Array.from(this.platforms.keys());
  }

  /**
   * Get the default platform type
   */
  getDefaultPlatform(): PlatformType {
    return this.defaultPlatform;
  }

  /**
   * Check if any platform is configured
   */
  hasPlatforms(): boolean {
    return this.platforms.size > 0;
  }
}
