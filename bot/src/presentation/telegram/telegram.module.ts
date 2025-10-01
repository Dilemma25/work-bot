import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { session } from 'telegraf';
import { ConfigService } from '@nestjs/config';
import { ConfigurationModule } from '../../config/config.module';
import { ApplicationModule } from '../../application/application.module';
import { TelegramStartUpdate } from './updates/telegram.start.update';
import { TelegramInitService } from './services/telegram-init.service';
import { TelegramDailySalesUpdate } from './updates/telegram.daily-sales.update';
import { TelegramSalesPlanUpdate } from './updates/telegram.sales-plan.update';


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
    ApplicationModule,
  ],
  providers: [
    TelegramStartUpdate,
    TelegramDailySalesUpdate,
    TelegramSalesPlanUpdate,
    TelegramInitService,
  ],
})
export class TelegramModule {}
