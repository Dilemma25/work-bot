import { InjectBot, Scene, SceneEnter, Update, Ctx, On, Command, Start } from 'nestjs-telegraf';
import { Injectable } from '@nestjs/common';
import { Context, Telegraf } from 'telegraf';
import type { SceneContext } from 'telegraf/scenes';
import { Message } from 'typegram';


@Scene("upload-sales-plan")
export class UploadSalesPlanScene {

  constructor(@InjectBot() private readonly bot: Telegraf<Context> ) {
    this.bot.telegram.setMyCommands(
      [
        {
          command: "/cancel",
          description: "cancel this scene",
        },
      ]
    )
  }

  @Start()
  async start(ctx: Context): Promise<void> {
    await ctx.reply("а я просто на приколе вторая сцена")
  }

  @SceneEnter()
  async enterScene(ctx: SceneContext): Promise<void> {
    await ctx.reply("Жду файл для обработки плана продаж")

  }

  @On('document')
  async getFile(ctx: SceneContext): Promise<void> {

    const message = ctx.message as Message.DocumentMessage;

    const fileId = message.document.file_id
    // Получаем файл через Telegram API как Buffer
    const fileLink = await ctx.telegram.getFileLink(fileId);
    const response = await fetch(fileLink.href);

    const arrayBuffer = await response.arrayBuffer();

    await ctx.reply('Файл успешно взял(вторая сцена сцена)');
  }

  @Command("cancel")
  async cancelScene(ctx: SceneContext): Promise<void> {
    await ctx.reply("перехожу в мейн сцену");
    await ctx.scene.enter('main');
  }
}