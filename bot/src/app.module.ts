import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { ApplicationModule } from './application/application.module';
import { TelegramModule } from './presentation/telegram/telegram.module';
import { PresentationModule } from './presentation/presentation.module';


@Module({
  imports: [
    PresentationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
