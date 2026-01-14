import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AppService } from './app.service';
import { TiktokModule } from './modules/sender/tiktok/tiktok.module';
import { configuration } from './config/configuration';
import { ApiKeyGuard } from './common/guards/api-key.guard';
//? ----------------- Base de datos --------------------
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from './modules/database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: ['.env', '.env.local'],
    }),
    TiktokModule,
    //? ----------------- Base de datos ---------------------
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '@53Qu09po#',
      database: 'middleware',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      autoLoadEntities: true,
      synchronize: false,
      logging: true,
    }), 
    DatabaseModule,
    //? ----------------- Base de datos ---------------------
  ],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ApiKeyGuard,
    },
  ],
})
export class AppModule { }
