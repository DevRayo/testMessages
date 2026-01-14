import {
  Entity,
  ManyToOne,
  JoinColumn,
  PrimaryColumn,
} from 'typeorm';
import { IntegrationAccount } from './integration-account.entity';
import { OauthScope } from './oauth-scope.entity';

@Entity('account_scope')
export class AccountScope {
  @PrimaryColumn()
  account_id: number;

  @PrimaryColumn()
  scope_id: number;

  @ManyToOne(() => IntegrationAccount, (account) => account.scopes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'account_id' })
  account: IntegrationAccount;

  @ManyToOne(() => OauthScope, (scope) => scope.accounts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'scope_id' })
  scope: OauthScope;
}
