import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { TelegramUpdate } from './telegram-update';
import { session } from 'telegraf';
import { ConfigService } from '@nestjs/config';
import { ConfigurationModule } from '../../config/config.module';
import { UploadSalesPlanScene } from './scenes/upload-sales-plan.scene';


@Module({
  imports: [
    TelegrafModule.forRootAsync({
      imports: [ConfigurationModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        token: configService.getOrThrow<string>('telegram.token'),
        middlewares: [session()]
      }),
    }),
  ],
  providers: [TelegramUpdate, UploadSalesPlanScene],
})
export class TelegramModule {}
