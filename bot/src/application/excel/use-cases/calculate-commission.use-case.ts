import { Injectable } from '@nestjs/common';
import { SalesPlanItem } from '../../../domain/excel/value-objects/sales-plan-item.vo';
import { ExcelFileEntity } from '../../../domain/excel/entities/excel-file.entity';


@Injectable()
export class CalculateCommissionUseCase {

  constructor(private readonly salesPlan: SalesPlanItem[]) {}

  execute(file: ExcelFileEntity) {
    let total: number = 0;

    for (const row of file.getRows()) {
      const planItem = this.salesPlan.find(p => row.itemName === p.itemName);
      total += row.calculateCommission(planItem?.plannedPercent);
    }
    return total;
  }
}