import { Injectable } from '@nestjs/common';
import { DailySalesParser } from './daily-sales.parser';
import { ExcelLoaderService } from '../../../infrastructure/excel/services/excel-loader.service';

@Injectable()
export class DailySalesService {
  constructor(
        private readonly loader: ExcelLoaderService,
        private readonly parser: DailySalesParser,
  ) {}

  async createDailySales(url: URL): Promise<void> {
    const rawData = await this.loader.load(url);
    const dailySales = await this.parser.parse(rawData)
    console.log(dailySales);
  }
}