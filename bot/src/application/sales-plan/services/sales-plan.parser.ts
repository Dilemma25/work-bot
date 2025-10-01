import { Injectable } from '@nestjs/common';
import { SalesPlanRow } from '../../../infrastructure/excel/models/sales-plan-row';


@Injectable()
export class SalesPlanParser {
  async parse(rawData: string[][]):  Promise<SalesPlanRow[]> {
    // let startRow = 3;

    return rawData.slice(3).map(row => ({
      name: row[1],
      percent: Number(row[2]) || 0
    }));
  }
}