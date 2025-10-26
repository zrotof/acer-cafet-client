import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { OrderService } from '../../../../core/services/order/order.service';

@Component({
  selector: 'app-order-date-picker',
  templateUrl: './order-date-picker.component.html',
  styleUrl: './order-date-picker.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    DatePickerModule,
    ReactiveFormsModule
  ]
})

export class OrderDatePickerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private orderService = inject(OrderService);

  datePickerForm = this.fb.group({
    date: [new Date(), Validators.required],
  });

  ngOnInit(): void {
    this.datePickerForm.get('date')?.valueChanges.subscribe({
      next: (res) => {
        this.orderService.currentDate.set(res!)
      }
    }
    )
  }

}
