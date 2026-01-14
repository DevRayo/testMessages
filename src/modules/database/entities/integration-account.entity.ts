import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Channel } from './channel.entity';
import { AccountScope } from './account-scope.entity';

@Entity('integration_account')
export class IntegrationAccount {
  @PrimaryGeneratedColumn()
  account_id: number;

  @Column()
  channel_id: number;

  @Column({ length: 100 })
  external_user_id: string;

  @Column('text')
  access_token: string;

  @Column('text')
  refresh_token: string;

  @Column({ type: 'datetime' })
  expiration_token: Date;

  @Column({ length: 255, nullable: true })
  webhook_secret?: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_at: Date;

  //? ----------------- relaciones ---------------------

  @ManyToOne(() => Channel, (channel) => channel.integration_accounts)
  @JoinColumn({ name: 'channel_id' })
  channel: Channel;

  @OneToMany(() => AccountScope, (as) => as.account)
  scopes: AccountScope[];
}
