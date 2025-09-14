import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import telegramConfig from './telegram/telegram.config';
// import databaseConfig from './database.config';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [telegramConfig],
      validationSchema: Joi.object({
        BOT_TOKEN: Joi.string().required(),
      })
    }),
  ],
})
export class ConfigurationModule {}