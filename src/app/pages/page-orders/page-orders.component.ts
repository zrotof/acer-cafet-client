import { Component, computed, inject, signal } from '@angular/core';
import { DayTotalComponent } from "./components/day-total/day-total.component";
import { PaymentWayService } from '../../core/services/payment-way/payment-way.service';
import { AsyncPipe } from '@angular/common';
import { CreateOrderComponent } from "./components/create-order/create-order.component";
import { OrderService } from '../../core/services/order/order.service';
import { ListOrderComponent } from "./components/list-order/list-order.component";
import { OrderTotalGroupByPaiementWay } from '../../core/models/order';
import { OrderDatePickerComponent } from "./components/order-date-picker/order-date-picker.component";
import { ProductService } from '../../core/services/product/product.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap, shareReplay } from 'rxjs';
import { ToastService } from '../../core/services/toast/toast.service';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';


@Component({
  selector: 'app-page-orders',
  templateUrl: './page-orders.component.html',
  styleUrl: './page-orders.component.scss',
  imports: [
    AsyncPipe,
    DayTotalComponent,
    CreateOrderComponent,
    ListOrderComponent,
    OrderDatePickerComponent
  ],

})
export class PageOrdersComponent {
  private readonly productService = inject(ProductService);
  private readonly paymentService = inject(PaymentWayService);
  private readonly orderService = inject(OrderService);
  private readonly toastService = inject(ToastService);

  protected selectedDate = this.orderService.currentDate;

  protected orders = toSignal(
    toObservable(this.selectedDate).pipe(
      switchMap(date => this.orderService.getOrders(date)),
      shareReplay(1)
    ),
    { initialValue: [] }
  );

  protected readonly paymentWays = this.paymentService.getPaymentWays();

  protected orderTotalGroupByPaiementWays = computed(() => {
    return this.orderService.getOrderTotalGroupByPaiementWays(this.orders())
  })

  protected products = toSignal(this.productService.getProducts(), { initialValue: [] });

  private readonly dialogService = inject(DialogService);
  private dialogRef?: DynamicDialogRef;

  onOpenOrderEventHandler(orderId: number) {
    const order = this.orders().find((order: any) => (order.id === orderId));
    this.dialogRef = this.dialogService.open(CreateOrderComponent, {
      header: `Commande n°${orderId}`,
      width: '800px',
      style: { maxWidth: '95vw' },
      modal: true,
      closeOnEscape: true,
      dismissableMask: true,
      data: {
        order,
        mode: 'edit',
        paymentWays: this.paymentWays(),
        products: this.products()
      },
    });

    // si besoin d’agir à la fermeture
    this.dialogRef.onClose.subscribe(() => {
      // rien à faire en vue
    });
  }

  onDeleterOrderEventHandler($event: number): void {
    this.orderService.deleteOrderById($event).subscribe({
      next: (res: any) => {
        this.toastService.success("Commande supprimée avec succès !");
        this.orderService.currentDate.set(new Date);
      }
    })
  }
}
