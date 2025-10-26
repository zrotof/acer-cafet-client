import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { DividerModule } from 'primeng/divider';
import { OrderTotalGroupByPaiementWay } from '../../../../core/models/order';

@Component({
  selector: 'app-day-total',
  templateUrl: './day-total.component.html',
  styleUrl: './day-total.component.scss',
  imports: [
    DecimalPipe,
    DividerModule
  ]
})

export class DayTotalComponent {  
  totalGroupByPaiementWays = input<OrderTotalGroupByPaiementWay[]>();

  protected total = computed(() => {
    return this.totalGroupByPaiementWays()?.reduce((acc, paiement) => acc + paiement.value, 0) || 0
  });

}
