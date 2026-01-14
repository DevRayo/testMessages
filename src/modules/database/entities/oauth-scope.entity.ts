import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { AccountScope } from './account-scope.entity';

@Entity('oauth_scope')
export class OauthScope {
  @PrimaryGeneratedColumn()
  scope_id: number;

  @Column({ length: 100, unique: true })
  scope_name: string;

  //? ----------------- relaciones ---------------------

  @OneToMany(() => AccountScope, (as) => as.scope)
  accounts: AccountScope[];
}
