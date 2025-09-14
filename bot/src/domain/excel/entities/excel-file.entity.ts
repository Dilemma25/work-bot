import { SaleItem } from '../value-objects/sale-item.vo';

export class ExcelFileEntity {

  readonly id: string
  readonly uploadAt: Date

  private readonly _rows: SaleItem[]

  constructor(id: string = "", rows: SaleItem[]) {
    this.id = id;
    this._rows = rows;
    this.uploadAt = new Date();
  }

  getRows() : SaleItem[] {
    return this._rows;
  }

  addRow(item: SaleItem): void {
    this._rows.push(item);
  }
}