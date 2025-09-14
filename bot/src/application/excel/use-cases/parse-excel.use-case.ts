import { ExcelParserService } from '../../../infrastructure/excel/services/excel-parser.service';
import { Injectable } from '@nestjs/common';
import { ExcelFileEntity } from '../../../domain/excel/entities/excel-file.entity';
import { SaleItem } from '../../../domain/excel/value-objects/sale-item.vo';
import {v4 as uuid} from "uuid"


@Injectable()
export class ParsedExcel {
  constructor(private readonly parser: ExcelParserService) {}

  async execute(filePath: string): Promise<ExcelFileEntity> {
    const saleItems: SaleItem[] = await this.parser.parse(filePath);
    return new ExcelFileEntity(uuid(), saleItems);
  }
}