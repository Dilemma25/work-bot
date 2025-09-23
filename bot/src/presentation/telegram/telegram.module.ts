import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { TelegramMain } from './telegram-main';
import { session } from 'telegraf';
import { ConfigService } from '@nestjs/config';
import { ConfigurationModule } from '../../config/config.module';


@Module({
  imports: [
    TelegrafModule.forRootAsync({
      imports: [ConfigurationModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        token: configService.getOrThrow<string>('telegram.token'),
        middlewares: [
          session(),
        ]
      }),
    }),
  ],
  providers: [
    TelegramMain,
  ],

})
export class TelegramModule {}
