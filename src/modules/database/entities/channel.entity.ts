import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { IntegrationAccount } from './integration-account.entity';
import { MessageEventLog } from './message-event-log.entity';

@Entity('channels')
export class Channel {
  @PrimaryGeneratedColumn()
  channel_id: number;

  @Column({ length: 255 })
  channel_name: string;

  @Column({
    type: 'enum',
    enum: ['whatsapp', 'tiktok', 'sms'],
  })
  channel_type: 'whatsapp' | 'tiktok' | 'sms';

  @Column({ length: 100, unique: true })
  channelid_c2d: string;

  @Column({ length: 512 })
  token_c2d: string;

  @Column({ length: 512, nullable: true })
  token_zender?: string;

  @Column({ length: 100, nullable: true })
  device_id?: string;

  @Column({ length: 50, nullable: true })
  sim_id?: string;

  @Column({ length: 20 })
  phone_id: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  creation_date: Date;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  modification_date: Date;

  @Column({ type: 'tinyint', default: 0 })
  is_deleted: number;

  //? ----------------- relaciones --------------------- 

  @OneToMany(
    () => IntegrationAccount,
    (account) => account.channel,
  )
  integration_accounts: IntegrationAccount[];

  @OneToMany(
    () => MessageEventLog,
    (event) => event.channel,
  )
  events: MessageEventLog[];
}
