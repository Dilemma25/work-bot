import { Command, Ctx, Update } from 'nestjs-telegraf';
import { BOT_COMMANDS } from '../commands/commands.enum';
import type { FsmContext } from '../session/fsm-context';
import { FsmService } from '../fsm/finite-state-machine.service';
import { BOT_STATES } from '../fsm/bot-states.enum';


@Update()
export class TelegramStartUpdate {

  @Command(BOT_COMMANDS.Start)
  async onStart(@Ctx() ctx: FsmContext) {
    await ctx.reply('Привет! 👋 Я бот для расчёта комиссии.');

    FsmService.setState(ctx, BOT_STATES.Idle);
  }
}