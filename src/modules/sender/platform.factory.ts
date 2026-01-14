import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { ISenderPlatform } from './platform.interface';
import { PlatformType } from './enums/platform-type.enum';
import { TikTokSenderPlatform } from './tiktok/tiktok-sender.platform';
import { TikTokAuthService } from './tiktok/tiktok-auth.service';

/**
 * Factory for creating sender platform instances
 */
@Injectable()
export class PlatformFactory {
  private readonly logger = new Logger(PlatformFactory.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Create a platform instance based on type
   */
  createPlatform(type: PlatformType): ISenderPlatform {
    this.logger.debug(`Creating sender platform: ${type}`);

    switch (type) {
      case PlatformType.TIKTOK:
        const tiktokAuthService = new TikTokAuthService(this.configService, this.httpService);

        return new TikTokSenderPlatform(this.httpService, tiktokAuthService, {
          businessApiUrl: this.configService.get<string>('sender.platforms.tiktok.businessApiUrl'),
          messagingApiVersion: this.configService.get<string>(
            'sender.platforms.tiktok.messagingApiVersion',
          ),
        });
      default:
        throw new Error(`Unknown sender platform type: ${type}`);
    }
  }

  /**
   * Get all enabled platforms from configuration
   */
  getEnabledPlatforms(): PlatformType[] {
    const enabledPlatforms: PlatformType[] = [];
    const platforms = this.configService.get('sender.platforms');

    if (!platforms) {
      return enabledPlatforms;
    }

    Object.entries(platforms).forEach(([key, config]: [string, any]) => {
      if (config?.enabled) {
        const platformType = key as PlatformType;
        if (Object.values(PlatformType).includes(platformType)) {
          enabledPlatforms.push(platformType);
        }
      }
    });

    return enabledPlatforms;
  }
}
