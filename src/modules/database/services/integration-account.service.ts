import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IntegrationAccount } from '../entities/integration-account.entity';

@Injectable()
export class IntegrationAccountService {
  constructor(
    @InjectRepository(IntegrationAccount)
    private readonly integrationAccountRepository: Repository<IntegrationAccount>,
  ) {}

  async saveTikTokAuth(data: {
    channel_id: number;
    external_user_id: string;
    access_token: string;
    refresh_token: string;
    expires_in: number;
    webhook_secret?: string;
  }): Promise<IntegrationAccount> {

    const expirationDate = new Date(
      Date.now() + data.expires_in * 1000,
    );

    const account = this.integrationAccountRepository.create({
      channel_id: data.channel_id,
      external_user_id: data.external_user_id,
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expiration_token: expirationDate,
      webhook_secret: data.webhook_secret,
    });

    return this.integrationAccountRepository.save(account);
  }
}
