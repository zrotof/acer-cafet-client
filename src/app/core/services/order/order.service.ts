import { inject, Injectable, Signal, signal } from "@angular/core";
import { Order, OrderTotalGroupByPaiementWay } from "../../models/order";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";
import { environment } from "../../../../environments/environment.development";
import { toSignal } from "@angular/core/rxjs-interop";
import { PaymentMethod } from "../../enums/payment-method.enum";

@Injectable({
    providedIn: 'root'
})

export class OrderService {

    private readonly http = inject(HttpClient)
    private readonly baseOrderUrl = environment.baseUrl + "orders/";

    currentDate = signal<Date>(new Date());

    getOrders(selectedDate: Date): Observable<Order[]> {
        const ymd = selectedDate.toISOString().slice(0, 10);
        const params = new HttpParams().set('date', ymd);
        return this.http.get<Order[]>(this.baseOrderUrl, { params });
    }

    getOrderTotalGroupByPaiementWays(orders: Order[]): OrderTotalGroupByPaiementWay[] {
        const acc = new Map<PaymentMethod, number>([
            ['Espèces', 0],
            ['Paypal', 0],
            ['WERO', 0],
            ['Crédit', 0],
        ]);

        for (const o of orders) {
            const total = o.items.reduce((sum, it) => sum + it.quantity * Number(it.price), 0);
            acc.set(o.paymentMethod, (acc.get(o.paymentMethod) ?? 0) + total);
        }

        // Ordre d'affichage
        const order: PaymentMethod[] = ['Espèces', 'Paypal', 'WERO', 'Crédit'];

        return order.map(p => ({
            label: p,
            value: Number((acc.get(p) ?? 0).toFixed(2)),
        }));
    }

    createOrder(order: any): Observable<any> {
        return this.http.post<any>(this.baseOrderUrl, order);
    }

    updateOrder(id: number, data: any) {
        return this.http.put(`${this.baseOrderUrl}/${id}`, data);
    }

    deleteOrderById(id: number): Observable<any> {
        return this.http.delete<any>(
            `${this.baseOrderUrl}/${id}`
        );
    }

    private toISODate(d: Date): string {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }
}