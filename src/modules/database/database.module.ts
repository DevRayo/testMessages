import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Channel } from './entities/channel.entity';
import { IntegrationAccount } from './entities/integration-account.entity';
import { OauthScope } from './entities/oauth-scope.entity';
import { AccountScope } from './entities/account-scope.entity';
import { MessageEventLog } from './entities/message-event-log.entity';
import { MessageEventLogSevice } from './services/message-event-log.service';
import { IntegrationAccountService } from './services/integration-account.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Channel,
            MessageEventLog,
            IntegrationAccount,
            OauthScope,
            AccountScope,
        ]),
    ],
    providers: [MessageEventLogSevice, IntegrationAccountService,],
    exports: [
        TypeOrmModule,
        MessageEventLogSevice,
        IntegrationAccountService,
    ],

})
export class DatabaseModule { }
