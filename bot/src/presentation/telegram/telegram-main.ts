import { Command, Ctx, InjectBot, Update, On } from 'nestjs-telegraf';
import { Context, Telegraf } from 'telegraf';
import { Message } from 'typegram';
import * as ExcelJS from 'exceljs';
import CellValue from 'exceljs/index';
import type { FsmContext } from './session/fsm-context';
import { CommandsList } from './commands/commands-list';
import { FsmService } from './fsm/finite-state-machine.service';
import { BOT_STATES } from './fsm/bot-states.enum';
import { COMMANDS } from './commands/commands.enum';
import { State } from './decorators/state.decorator';
import { Next } from 'nestjs-telegraf'


@Update()
export class TelegramMain {
  constructor(@InjectBot() private readonly bot: Telegraf<Context>) {
    this.bot.telegram.setMyCommands(CommandsList);
  }

  @Command(COMMANDS.Start)
  async onStart(@Ctx() ctx: FsmContext) {
    await ctx.reply('Привет! 👋 Я бот для расчёта комиссии.');

    FsmService.setState(ctx, BOT_STATES.idle);
  }

  @Command(COMMANDS.UpdatePlan)
  async onUpdatePlan(@Ctx() ctx: FsmContext) {
    await ctx.reply('Ожидаю excel файл с новым планом продаж');
    FsmService.setState(ctx, BOT_STATES.waitingForPlan);
  }

  @On('document')
  @State(BOT_STATES.waitingForPlan)
  async onWaitingForPlan(@Ctx() ctx: FsmContext, @Next() next: Function) {
    const msg = ctx.message as Message.DocumentMessage;

    //жеский ворк

    FsmService.setState(ctx, BOT_STATES.idle);
    await ctx.reply("Файл с планом обработан");
  }

  @Command(COMMANDS.SendSales)
  async onSendSales(@Ctx() ctx: FsmContext) {
    await ctx.reply('Ожидаю excel файл с продажами за смену');
    FsmService.setState(ctx, BOT_STATES.waitingForSales);
  }

  @On('document')
  @State(BOT_STATES.waitingForSales)
  async onWaitingForSales(@Ctx() ctx: FsmContext, @Next() next: Function) {
    const msg = ctx.message as Message.DocumentMessage

    //жеский ворк

    FsmService.setState(ctx, BOT_STATES.idle);
    await ctx.reply('Файл с продажами обработан')
  }
  // обработка документов (Excel)
  // @On('document')
  async onDocument(@Ctx() ctx: FsmContext) {
    const message = ctx.message as Message.DocumentMessage;

    const file = message?.document;

    if (!file) {
      return ctx.reply('Файл не найден 🤔');
    }

    // 1. Скачать файл
    // const fileLink = (await ctx.telegram.getFileLink(file.file_id)).href;

    const fileId = message.document.file_id;
    // Получаем файл через Telegram API как Buffer
    const fileLink = await ctx.telegram.getFileLink(fileId);
    const response = await fetch(fileLink.href);

    const arrayBuffer = await response.arrayBuffer();

    const workbook = await this.parseTelegramFile(arrayBuffer);

    // // 2. Передать в юзкейс парсинга
    // const excelFile = await this.parseExcel.execute(fileLink.href);
    //
    // // 3. Считать комиссию
    // const total = this.calculateCommissions.execute(excelFile);

    await ctx.reply('Файл успешно взял(main сцена)');

    const items = await this.parse(workbook);

    console.log(items);
  }

  private async parse(workbook) {
    // Загружаем первый лист
    const worksheet = workbook.worksheets[0];

    let startRow: number = 0;
    const items: Object[] = [];

    // Ищем строку, где начинается таблица (там есть слово "Товар")
    worksheet.eachRow((row, rowNumber) => {
      const values = row.values as CellValue[];
      if (!values) return;

      const Rvalues = values.map((v) => (typeof v === 'string' ? v.trim() : v));
      if (Rvalues.includes('Товар')) {
        startRow = rowNumber + 1; // данные начинаются со следующей строки
      }
    });

    if (startRow === 0) {
      throw new Error('Не найдена строка с заголовками таблицы');
    }

    // Читаем строки с данными
    for (let r = startRow; r <= worksheet.rowCount; r++) {
      const row = worksheet.getRow(r);
      const values = row.values;

      // Пропускаем пустые строки
      if (!values[2] || !values[9]) continue;

      items.push({
        number: values[1], // №
        code: values[2], // Код
        name: values[3], // Наименование товара
        amount: values[4], // Количество
        price: values[6], // Цена за 1 шт
        sumWithoutDiscount: values[7], // Сумма без скидки
        discount: values[8], // Скидка
        total: values[9], // Сумма
      });
    }

    return items;
  }

  private async parseTelegramFile(
    arrayBuffer: ArrayBuffer,
  ): Promise<ExcelJS.Workbook> {
    const workbook = new ExcelJS.Workbook();
    try {
      await workbook.xlsx.load(arrayBuffer);
    } catch (err) {
      console.warn('Ошибка при чтении графики, продолжаем без графики', err);
    }

    if (!workbook.worksheets.length) {
      throw new Error('В файле Excel нет листов');
    }

    return workbook;
  }
}