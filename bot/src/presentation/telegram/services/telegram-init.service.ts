import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectBot } from 'nestjs-telegraf';
import { Context, Telegraf } from 'telegraf';
import { CommandsList } from '../commands/commands-list';


@Injectable()
export class TelegramInitService implements OnModuleInit {
  constructor(
    @InjectBot() private readonly bot: Telegraf<Context>
  ) {}

  async onModuleInit() {
    await this.bot.telegram.setMyCommands(CommandsList)
  }
}