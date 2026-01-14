import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Channel } from './channel.entity';

@Entity('message_event_log')
export class MessageEventLog {
  @PrimaryGeneratedColumn()
  event_id: number;

  @Column()
  channel_id: number;

  @Column({ length: 20 })
  origin_phone: string;

  @Column({ length: 20 })
  destination_phone: string;

  @Column({
    type: 'enum',
    enum: ['inbound', 'outbound'],
  })
  message_type: 'inbound' | 'outbound';

  @Column({
    type: 'enum',
    enum: ['sent', 'fail'],
  })
  status: 'sent' | 'fail';

  @Column({ type: 'json', nullable: true })
  payload: any;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  event_at: Date;

  //? ----------------- relaciones ---------------------

  @ManyToOne(() => Channel, (channel) => channel.events)
  @JoinColumn({ name: 'channel_id' })
  channel: Channel;
}
