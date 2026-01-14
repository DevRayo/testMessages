import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class TiktokCallbackDto {
  @ApiProperty({
    description: 'Authorization code from TikTok',
    required: false,
  })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({
    description: 'State parameter for CSRF protection',
    required: false,
  })
  @IsOptional()
  @IsString()
  state?: string;

  @ApiProperty({
    description: 'Error code if authorization failed',
    required: false,
  })
  @IsOptional()
  @IsString()
  error?: string;

  @ApiProperty({
    description: 'Human-readable error description',
    required: false,
  })
  @IsOptional()
  @IsString()
  error_description?: string;

  @ApiProperty({
    description: 'Additional scope information',
    required: false,
  })
  @IsOptional()
  @IsString()
  scopes?: string;
}
