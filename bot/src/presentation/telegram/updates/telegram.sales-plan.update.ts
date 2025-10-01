import { Command, Ctx, Next, On, Update } from 'nestjs-telegraf';
import { BOT_COMMANDS } from '../commands/commands.enum';
import type { FsmContext } from '../session/fsm-context';
import { FsmService } from '../fsm/finite-state-machine.service';
import { BOT_STATES } from '../fsm/bot-states.enum';
import { State } from '../decorators/state.decorator';
import { Message } from 'typegram';
import { SalesPlanService } from '../../../application/sales-plan/services/sales-plan.service';


@Update()
export class TelegramSalesPlanUpdate {
  constructor(private readonly salesPlanService: SalesPlanService) {}

  @Command(BOT_COMMANDS.UpdatePlan)
  async onUpdatePlan(@Ctx() ctx: FsmContext) {
    await ctx.reply('Ожидаю excel файл с новым планом продаж');
    FsmService.setState(ctx, BOT_STATES.WaitingForPlan);
  }

  @On('document')
  @State(BOT_STATES.WaitingForPlan)
  async onWaitingForPlan(@Ctx() ctx: FsmContext, @Next() next: Function) {
    const msg = ctx.message as Message.DocumentMessage;

    const fileId = msg.document.file_id;
    const fileUrl = await ctx.telegram.getFileLink(fileId);

    await this.salesPlanService.create(fileUrl);

    FsmService.setState(ctx, BOT_STATES.Idle);
    await ctx.reply('Файл с планом обработан');
  }
}