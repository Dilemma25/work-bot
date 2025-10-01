export interface IExcelParser<T = any> {
  parse(buffer: Buffer): Promise<T[]>;
}