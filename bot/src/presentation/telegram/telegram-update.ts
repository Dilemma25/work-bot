// telegram/telegram.update.ts
import { Ctx, On, Update, Start, InjectBot, Command } from 'nestjs-telegraf';
import { Context, Telegraf } from 'telegraf';
import { Message } from 'typegram'
import { OnModuleInit } from '@nestjs/common';

import * as ExcelJS from 'exceljs'
import CellValue from 'exceljs/index';
import { fileURLToPath } from 'node:url';
import type { SceneContext } from 'telegraf/scenes';
import * as path from "path"
import axios from 'axios';
import * as fs from 'fs';
import * as os from 'os';


@Update()
export class TelegramUpdate {

  constructor(@InjectBot() private readonly bot: Telegraf<Context> ) {
    this.bot.telegram.setMyCommands(
      [
        {
          command: "/start",
          description: "Starts the bot",
        },
        {
          command: "/started",
          description: "Start the bot 2",
        }
      ]
    );
  }


  @Start()
  async onStart(ctx) {
    await ctx.reply(
      'Привет! 👋 Я бот для расчёта комиссии.\nСкинь мне Excel-файл, и я посчитаю твою комиссию.',
    );
  }

  @Command('started')
  async onStarted(ctx: SceneContext) {
    await ctx.scene.enter('upload-sales-plan')
  }

  // обработка документов (Excel)
  @On('document')
  async onDocument(@Ctx() ctx: Context) {
    const message = ctx.message as Message.DocumentMessage;

    const file = message?.document;

    if (!file) {
      return ctx.reply('Файл не найден 🤔');
    }

    // 1. Скачать файл
    // const fileLink = (await ctx.telegram.getFileLink(file.file_id)).href;

    const fileId = message.document.file_id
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

    await ctx.reply('Файл успешно взял');


    const items = await this.parse(workbook)

    console.log(items)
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

      const Rvalues = values.map(v => (typeof v === "string" ? v.trim() : v));
      if (Rvalues.includes("Товар")) {
        startRow = rowNumber + 1; // данные начинаются со следующей строки
      }
    });

    if (startRow === 0) {
      throw new Error("Не найдена строка с заголовками таблицы");
    }

    // Читаем строки с данными
    for (let r = startRow; r <= worksheet.rowCount; r++) {
      const row = worksheet.getRow(r);
      const values = row.values;

      // Пропускаем пустые строки
      if (!values[2] || !values[9]) continue;

      items.push({
        number: values[1],          // №
        code: values[2],            // Код
        name: values[3],            // Наименование товара
        amount: values[4],          // Количество
        price: values[6],           // Цена за 1 шт
        sumWithoutDiscount: values[7], // Сумма без скидки
        discount: values[8],       // Скидка
        total: values[9]           // Сумма
      });
    }

    return items;
  }

  private async parseTelegramFile(arrayBuffer: ArrayBuffer): Promise<ExcelJS.Workbook> {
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