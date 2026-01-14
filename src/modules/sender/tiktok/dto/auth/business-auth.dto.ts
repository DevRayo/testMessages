import { IsString, IsOptional, IsNumber, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class BusinessAuthCallbackDto {
  @ApiProperty({ description: 'Authorization code', required: false })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: 'TikTok Business API authorization code (alternative format)',
    required: false,
  })
  @IsOptional()
  @IsString()
  auth_code?: string;

  @ApiProperty({ description: 'State for CSRF protection', required: false })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiProperty({ description: 'Error code if authorization fails', required: false })
  @IsOptional()
  @IsString()
  error?: string;

  @ApiProperty({ description: 'Error description', required: false })
  @IsOptional()
  @IsString()
  error_description?: string;
}

export class TokenDataDto {
  @ApiProperty({
    description: 'Access token for API requests',
  })
  @IsString()
  access_token: string;

  @ApiProperty({ description: 'Token expiration time in seconds', example: 86400 })
  @IsNumber()
  expires_in: number;

  @ApiProperty({
    description: 'Scope permissions granted',
    type: [Number],
  })
  @IsArray()
  scope: number[];

  @ApiProperty({ description: 'Token type', example: 'Bearer' })
  @IsString()
  token_type: string;

  @ApiProperty({
    description: 'List of advertiser IDs associated with the account',
    type: [String],
  })
  @IsArray()
  advertiser_ids: string[];

  @ApiProperty({ description: 'Refresh token for obtaining new access tokens', required: false })
  @IsOptional()
  @IsString()
  refresh_token?: string;

  @ApiProperty({ description: 'Refresh token expiration time in seconds', required: false })
  @IsOptional()
  @IsNumber()
  refresh_token_expires_in?: number;

  @ApiProperty({ description: 'User open ID', required: false })
  @IsOptional()
  @IsString()
  open_id?: string;

  @ApiProperty({ description: 'Single advertiser ID (if only one)', required: false })
  @IsOptional()
  @IsString()
  advertiser_id?: string;
}

export class AuthSuccessResponseDto {
  @ApiProperty({ description: 'Indicates if the authorization was successful', example: true })
  success: boolean;

  @ApiProperty({
    description: 'Success message',
    example: 'Authorization successful - Business Messaging API ready',
  })
  message: string;

  @ApiProperty({ description: 'Token data and API credentials', type: TokenDataDto })
  data: TokenDataDto;
}

export class AuthErrorResponseDto {
  @ApiProperty({ description: 'Indicates authorization failed', example: false })
  success: boolean;

  @ApiProperty({ description: 'Error code', example: 'token_exchange_failed' })
  error: string;

  @ApiProperty({
    description: 'Error message',
    example: 'Failed to complete authorization process',
  })
  message: string;

  @ApiProperty({ description: 'Additional error details', required: false })
  @IsOptional()
  details?: string;
}
