import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MessageEventLog } from '../entities/message-event-log.entity';

@Injectable()
export class MessageEventLogSevice {
  constructor(
    @InjectRepository(MessageEventLog)
    private readonly eventRepository: Repository<MessageEventLog>,
  ) { }

  async logEvent(data: {
    channel_id: number;
    origin_phone: string;
    destination_phone: string;
    message_type: 'inbound' | 'outbound';
    status: 'sent' | 'fail';
    payload?: any;
  }): Promise<MessageEventLog> {
    const event = this.eventRepository.create({
      ...data,
    });

    return this.eventRepository.save(event);
  }
}