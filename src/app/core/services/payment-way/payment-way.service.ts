import { Injectable, Signal, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PAYMENT_METHODS } from '../../enums/payment-method.enum';
import { toSignal } from '@angular/core/rxjs-interop';


@Injectable({
    providedIn: 'root'
})

export class PaymentWayService {

    private paymentWays = [...PAYMENT_METHODS]

    getPaymentWays(): Signal<any>{
        return signal(this.paymentWays)
    }
}