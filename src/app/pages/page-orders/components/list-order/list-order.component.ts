import { Component, input, output, ViewEncapsulation } from '@angular/core';

import { TableModule } from 'primeng/table';
import { CalendarModule } from 'primeng/calendar';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { Order, OrderItem } from '../../../../core/models/order';
import { PaymentMethod } from '../../../../core/enums/payment-method.enum';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-list-order',
  templateUrl: './list-order.component.html',
  styleUrl: './list-order.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DatePipe,
    TableModule,
    CalendarModule,
    ButtonModule,
    TagModule,
    TooltipModule,
    CardModule,
    InputTextModule
  ],
})

export class ListOrderComponent {

  orders = input.required<Order[]>();
  orderToDelete = output<number>();
  orderToOpen = output<number>();

  itemsSummary(items: OrderItem[]): string {
    return items.map(i => `${i.quantity}× ${i.name}`).join(', ');
  }

  orderTotal(items: OrderItem[]): number {
    return items.reduce((acc, i) => acc + i.quantity * i.price, 0);
  }

  currency(v: number): string {
    return v.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
  }

  paymentSeverity(p: PaymentMethod): 'success' | 'info' | 'warning' | 'danger' {
    switch (p) {
      case 'Espèces': return 'success';
      case 'Paypal': return 'info';
      case 'WERO': return 'warning';
      case 'Crédit': return 'danger';
    }
  }

  // ───────── Actions (à brancher) ─────────
  view(order: Order) {
    // TODO: Ouvrir un drawer / dialog de détails
  }

  onDeleterOrderEventTrigger(orderId: number) {
    this.orderToDelete.emit(orderId);
  }

  onViewOrderEventTrigger(orderId: number) {
    this.orderToOpen.emit(orderId);
  }
}
