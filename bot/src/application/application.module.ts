import { Module } from '@nestjs/common';
import { DailySalesParser } from './daily-sales/services/daily-sales.parser';
import { DailySalesService } from './daily-sales/services/daily-sales.service';
import { InfrastructureModule } from '../infrastructure/infrastructure.module';
import { SalesPlanService } from './sales-plan/services/sales-plan.service';
import { SalesPlanParser } from './sales-plan/services/sales-plan.parser';

@Module({
  imports: [
    InfrastructureModule,
  ],
  exports: [
    DailySalesService,
    SalesPlanService,
  ],
  providers: [
    DailySalesService,
    DailySalesParser,
    SalesPlanService,
    SalesPlanParser,
  ]
})
export class ApplicationModule {}
