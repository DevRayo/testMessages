import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MessagingGatewayService } from './messaging-gateway.service';
import { ProviderFactory } from './providers/provider.factory';
import { DatabaseModule } from '../database/database.module';

/**
 * MessagingGateway Module
 * Provides a unified interface for sending messages to multiple providers
 * Supports Chat2Desk, Webhook, Slack, Email and more
 */
@Module({
  imports: [HttpModule, DatabaseModule],
  providers: [MessagingGatewayService, ProviderFactory],
  exports: [MessagingGatewayService, ProviderFactory],
})
export class MessagingGatewayModule { }
