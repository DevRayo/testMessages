import { Controller, Get, Query, Logger, Res, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { Response } from 'express';
import { TikTokAuthService } from '../tiktok-auth.service';
import { BusinessAuthCallbackDto } from '../dto/auth/business-auth.dto';
import { Public } from '../../../../common/decorators/public.decorator';

@ApiTags('tiktok-auth')
@Controller('tiktok')
@Public()

export class TiktokAuthController {
  private readonly logger = new Logger(TiktokAuthController.name);

  constructor(private readonly authService: TikTokAuthService) { }

  @Get()
  @ApiOperation({
    summary: 'Initiate TikTok Business API OAuth flow',
    description: 'Redirects user to TikTok Business API authorization page',
  })
  @ApiResponse({
    status: 302,
    description: 'Redirects to TikTok Business API authorization URL',
  })
  async initiateAuth(@Res() res: Response) {
    this.logger.log('Initiating TikTok Business API OAuth flow');
    const authUrl = this.authService.getAuthorizationUrl();
    this.logger.debug(`Generated Business API auth URL: ${authUrl}`);
    return res.redirect(authUrl);
  }

  @Get('callback')
  @ApiOperation({
    summary: 'TikTok Business API OAuth callback',
    description: 'Handles the callback from TikTok Business API after user authorization',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully processed authorization',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Missing or invalid parameters',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error - Failed to exchange token',
  })
  @ApiQuery({ name: 'auth_code', description: 'Authorization code from TikTok Business API' })
  @ApiQuery({ name: 'state', required: false, description: 'State parameter for CSRF protection' })
  @ApiQuery({ name: 'error', required: false, description: 'Error code if authorization failed' })
  @ApiQuery({ name: 'error_description', required: false, description: 'Error description' })
  async handleCallback(@Query() callbackDto: BusinessAuthCallbackDto, @Res() res: Response) {
    if (callbackDto.error) {
      this.logger.error(
        `Authorization error: ${callbackDto.error} - ${callbackDto.error_description}`,
      );
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        error: callbackDto.error,
        message: callbackDto.error_description || 'Authorization failed',
      });
    }

    const authCode = callbackDto.code || callbackDto.auth_code;
    if (!authCode) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        error: 'missing_auth_code',
        message: 'Authorization code is required',
      });
    }

    try {
      const tokenData = await this.authService.exchangeCodeForToken(authCode);
      this.logger.debug(`Token data: ${JSON.stringify(tokenData, null, 2)}`);

      const response = {
        success: true,
        message: 'Authorization successful - Business Messaging API ready',
        data: tokenData,
      };

      console.log(JSON.stringify(response, null, 2));
      this.authService.storeAccessToken(tokenData.access_token, tokenData.expires_in);

      return res.status(HttpStatus.OK).json(response);
    } catch (error) {
      this.logger.error(`Failed to exchange code for token: ${error.message}`, error.stack);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        error: 'token_exchange_failed',
        message: 'Failed to complete authorization process',
        details: error.message,
      });
    }
  }
}
