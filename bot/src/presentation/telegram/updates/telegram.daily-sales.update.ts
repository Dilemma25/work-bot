import { DailySalesService } from '../../../application/daily-sales/services/daily-sales.service';
import { Command, Ctx, Next, On, Update } from 'nestjs-telegraf';
import { BOT_COMMANDS } from '../commands/commands.enum';
import type { FsmContext } from '../session/fsm-context';
import { BOT_STATES } from '../fsm/bot-states.enum';
import { FsmService } from '../fsm/finite-state-machine.service';
import { State } from '../decorators/state.decorator';
import { Message } from "typegram"


@Update()
export class TelegramDailySalesUpdate {
  constructor(private readonly dailySalesService: DailySalesService) {}

  @Command(BOT_COMMANDS.SendSales)
  async onSendSales(@Ctx() ctx: FsmContext) {
    await ctx.reply('Ожидаю excel файл с продажами за смену');
    FsmService.setState(ctx, BOT_STATES.WaitingForSales);
  }

  @On('document')
  @State(BOT_STATES.WaitingForSales)
  async onWaitingForSales(@Ctx() ctx: FsmContext, @Next() next: Function) {
    const msg = ctx.message as Message.DocumentMessage;

    const fileId = msg.document.file_id;
    const fileUrl = await ctx.telegram.getFileLink(fileId);

    await this.dailySalesService.createDailySales(fileUrl);

    FsmService.setState(ctx, BOT_STATES.Idle);
    await ctx.reply('Файл с продажами обработан');
  }

}