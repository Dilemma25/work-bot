import { Injectable } from '@nestjs/common';
import { DailySaleRow } from '../../../infrastructure/excel/models/daily-sale-row';

//Todo похуй, типы сами должны нормально вставлять таблицу
@Injectable()
export class DailySalesParser {

  async parse(rawData: string[][]): Promise<DailySaleRow[]> {
    // let startRow = 0;
    //
    // rawData.forEach((row, index) => {
    //   if (row.some(cell => cell.toLowerCase() === 'товар')) {
    //     startRow = index + 1;
    //   }
    // });
    //
    // if (startRow === 0) {
    //   throw new Error('Не найдена строка с заголовками таблицы');
    // }
    //
    // console.log(startRow);

    return rawData.slice(2).map(row => ({
      name: row[3],
      quantity: Number(row[4]) || 0,
      price: Number(row[6]) || 0,
      amountWithoutDiscount: Number(row[7]) || 0,
      discount: Number(row[8]) || 0,
      amount: Number(row[9]) || 0,
    }));
  }
}