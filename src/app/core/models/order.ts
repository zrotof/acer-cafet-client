import { PaymentMethod } from "../enums/payment-method.enum";

export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
}

export interface Order {
    time: string;
    customer: string;
    items: OrderItem[];
    paymentMethod: PaymentMethod;
    date: string;
}

export interface OrderTotalGroupByPaiementWay {
    label: PaymentMethod;
    value: number
}