import {Injectable} from '@nestjs/common';
import * as ExcelJS from "exceljs"
import {SaleItem} from '../../../domain/excel/value-objects/sale-item.vo';
import CellValue from 'exceljs/index';

@Injectable()
export class ExcelParserService {

  async parse(buffer: ArrayBuffer): Promise<SaleItem[]> {
    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.load(buffer); // <-- читаем из буфера


    const sheet = workbook.worksheets[0];
    const items: SaleItem[] = [];

    sheet.eachRow((row, rowNumber)  => {
      if (rowNumber === 1) return;

      const values = row.values as CellValue[];
      if (!values) return;

      const [itemNameCell, priceCell, quantityCell] = values.slice(1);

      const itemName = String(itemNameCell ?? "")
      const price = Number(priceCell ?? 0);
      const quantity = Number(quantityCell ?? 0);
    })

    return items;
  }
}