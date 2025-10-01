import { Injectable } from '@nestjs/common';
import { SalesPlanParser } from './sales-plan.parser';
import { ExcelLoaderService } from '../../../infrastructure/excel/services/excel-loader.service';


@Injectable()
export class SalesPlanService {
  constructor(
    private readonly parser: SalesPlanParser,
    private readonly loader: ExcelLoaderService
  ) {}

  async create(url: URL): Promise<void>  {
    const rawData = await this.loader.load(url);
    const salesPlan = await this.parser.parse(rawData);

    console.log(salesPlan);
  }
}