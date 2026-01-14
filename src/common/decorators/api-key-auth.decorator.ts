import { applyDecorators, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiSecurity } from '@nestjs/swagger';
import { ApiKeyGuard } from '../guards/api-key.guard';

/**
 * Composite decorator that applies API Key authentication
 * Combines:
 * - ApiKeyGuard for validation
 * - Swagger documentation
 *
 * Usage:
 * @ApiKeyAuth()
 * @Post('send')
 * sendMessage() { ... }
 */
export function ApiKeyAuth() {
  return applyDecorators(
    UseGuards(ApiKeyGuard),
    ApiSecurity('X-API-Key'),
  );
}
