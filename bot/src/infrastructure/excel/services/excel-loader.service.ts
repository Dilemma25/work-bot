import {Injectable} from '@nestjs/common';
import * as ExcelJS from "exceljs"
import { LOAD_RETRIES } from '../constants';


//TODO надо добавить повтор фетча, для случая когда не можем достучаться до телеги с первого раза
@Injectable()
export class ExcelLoaderService {
  async load(url: URL): Promise<string[][]> {


    let response: Response = await fetch(url);

    // for (let attempt = 1; attempt <= LOAD_RETRIES; attempt++) {
    //   if (response.ok) {
    //     break
    //   }
    //
    //   response = await fetch(url);
    // }

    if (!response.ok) {
      throw new Error('Не удалось получить ответ от сервера');
    }

    const arrayBuffer = await response.arrayBuffer();
    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.load(arrayBuffer);

    const worksheet = workbook.worksheets[0]; // берем первый лист

    const rows: string[][] = [];

    worksheet.eachRow((row) => {
      const values = row.values as ExcelJS.CellValue[];

      if (!values) {
        throw new Error("Ошибка при считывании файла!");
      }

      // row.values — массив вида [null, col1, col2, ...]
      const normalized = values.map(v => {
        if (v === null || v === undefined) return '';
        return typeof v === 'string' ? v.trim() : v.toString();
      });
      rows.push(normalized);
    });

    return rows;
  }
}