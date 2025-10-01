import { Module } from '@nestjs/common';
import { ExcelLoaderService } from './excel/services/excel-loader.service';

@Module({
  exports: [ExcelLoaderService],
  providers: [ExcelLoaderService],
})
export class InfrastructureModule {}
