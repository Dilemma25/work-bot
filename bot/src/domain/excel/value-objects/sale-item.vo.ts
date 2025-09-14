import { SalesPlanItem } from './sales-plan-item.vo';
import { DEFAULT_COMMISSION_PERCENT } from '../../shared/constants';

export class SaleItem {
  constructor(
    public itemName: string,
    public price: number,
    public quantity: number,
  ) {}

  calculateCommission(plannedPercent: number | undefined)  {
    const commissionPercent = plannedPercent ?? DEFAULT_COMMISSION_PERCENT;
    return (this.price * this.quantity * commissionPercent) / 100;
  }
}