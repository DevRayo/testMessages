import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { SenderService } from './sender.service';
import { PlatformFactory } from './platform.factory';

/**
 * Sender Module
 * Provides unified interface for sending messages to social platforms
 * Supports TikTok, WhatsApp, Instagram and more
 */
@Module({
  imports: [HttpModule],
  providers: [SenderService, PlatformFactory],
  exports: [SenderService, PlatformFactory],
})
export class SenderModule {}
