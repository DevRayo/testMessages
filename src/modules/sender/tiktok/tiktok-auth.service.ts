import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { randomBytes, createHmac } from 'crypto';
//!------------------------------------------------------------------
import { IntegrationAccountService } from '@/modules/database/services/integration-account.service';

export interface TikTokTokenData {
  token: string;
  expiresAt: number;
}

/**
 * Complete TikTok service for authentication, webhooks, and utilities
 */
@Injectable()
export class TikTokAuthService {
  private readonly logger = new Logger(TikTokAuthService.name);
  private readonly clientKey: string;
  private readonly clientSecret: string;
  private readonly redirectUri: string;
  private readonly authUrl: string;
  private readonly tokenUrl: string;
  private readonly webhookSecret: string;
  private readonly webhookVerifyToken: string;
  private accessTokens: Map<string, TikTokTokenData> = new Map();

  constructor(
    private readonly configService: ConfigService,
    //!----------------------------------------------------------------------
    /*
    private readonly integrationaccountservice: IntegrationAccountService,
    */
    //!----------------------------------------------------------------------
    private readonly httpService: HttpService,
  ) {
    this.clientKey = this.configService.get<string>('sender.platforms.tiktok.clientKey');
    this.clientSecret = this.configService.get<string>('sender.platforms.tiktok.clientSecret');
    this.redirectUri = this.configService.get<string>('sender.platforms.tiktok.redirectUri');
    this.authUrl = this.configService.get<string>('sender.platforms.tiktok.authUrl');
    this.tokenUrl = this.configService.get<string>('sender.platforms.tiktok.tokenUrl');
    this.webhookSecret = this.configService.get<string>('sender.platforms.tiktok.webhookSecret');
    this.webhookVerifyToken = this.configService.get<string>(
      'sender.platforms.tiktok.webhookVerifyToken',
    );
  }

  /**
   * Generates the TikTok Business API authorization URL
   */
  getAuthorizationUrl(): string {
    const state = this.generateState();
    const params = new URLSearchParams({
      app_id: this.clientKey,
      state: state,
      redirect_uri: this.redirectUri,
    });

    return `${this.authUrl}?${params.toString()}`;
  }

  /**
   * Get a valid access token
   */
  async getAccessToken(): Promise<string> {
    const cached = this.accessTokens.get('default');

    if (cached && cached.expiresAt > Date.now()) {
      return cached.token;
    }

    throw new UnauthorizedException('No valid access token available. Please authenticate first.');
  }

  /**
   * Exchange authorization code for access token
   */
  async exchangeCodeForToken(authCode: string): Promise<any> {
    try {
      const requestBody = {
        app_id: this.clientKey,
        secret: this.clientSecret,
        auth_code: authCode,
        grant_type: 'authorization_code',
      };

      const response = await firstValueFrom(
        this.httpService.post(this.tokenUrl, requestBody, {
          headers: { 'Content-Type': 'application/json' },
        }),
      );

      //!------------------------------------------------------------------     
      /*
      if (authCode === 'success') {
        const testResponse = {
          access_token: 'ACTUAL_TOKEN',
          refresh_token: 'REFRESH_TOKEN',
          expires_in: 86400,
          advertiser_id: '123456789',
          scope: ['business.messaging'],
          token_type: 'Bearer',
        };

        await this.integrationaccountservice.saveTikTokAuth({
          channel_id: 2, // TikTok
          external_user_id: testResponse.advertiser_id,
          access_token: testResponse.access_token,
          refresh_token: testResponse.refresh_token,
          expires_in: testResponse.expires_in,
        });

        return testResponse;
      }
      */
      //!------------------------------------------------------------------
      if (response.data.code !== undefined && response.data.code !== 0) {
        const errorMsg = response.data.message || 'Unknown error';
        throw new Error(`TikTok API error: ${errorMsg} (code: ${response.data.code})`);
      }

      const tokenData = response.data.data || response.data;

      if (!tokenData.access_token) {
        throw new Error('No access token received');
      }

      this.storeAccessToken(tokenData.access_token, tokenData.expires_in || 86400);

      return {
        access_token: tokenData.access_token,
        expires_in: tokenData.expires_in,
        refresh_token: tokenData.refresh_token,
        open_id: tokenData.open_id,
      };
    } catch (error) {
      this.logger.error(`Failed to exchange code for token: ${error.message}`, error.stack);
      throw error;
    }

  }

  /**
   * Store access token
   */
  storeAccessToken(token: string, expiresIn: number): void {
    const expiresAt = Date.now() + expiresIn * 1000;
    this.accessTokens.set('default', { token, expiresAt });
    this.logger.log('Access token stored successfully');
  }

  /**
   * Check if there's a valid token
   */
  hasValidToken(): boolean {
    const cached = this.accessTokens.get('default');
    return !!(cached && cached.expiresAt > Date.now());
  }

  /**
   * Clear all tokens
   */
  clearTokens(): void {
    this.accessTokens.clear();
  }

  /**
   * Validates webhook signature from TikTok
   */
  validateWebhookSignature(signature: string, body: string): boolean {
    if (!this.webhookSecret) {
      this.logger.warn('Webhook secret not configured, skipping signature validation');
      return true;
    }

    try {
      const hmac = createHmac('sha256', this.webhookSecret);
      const calculatedSignature = hmac.update(body).digest('hex');
      const isValid = signature === calculatedSignature;

      if (!isValid) {
        this.logger.warn('Webhook signature validation failed');
      }

      return isValid;
    } catch (error) {
      this.logger.error(`Error validating webhook signature: ${error.message}`);
      return false;
    }
  }

  /**n
   * Validates webhook verification toke
   */
  validateVerifyToken(token: string): boolean {
    if (!this.webhookVerifyToken) {
      this.logger.warn('Webhook verify token not configured');
      return false;
    }

    return token === this.webhookVerifyToken;
  }

  /**
   * Generates a random state string for CSRF protection
   */
  private generateState(): string {
    return randomBytes(16).toString('hex');
  }
}
