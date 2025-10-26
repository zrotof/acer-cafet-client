import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, Inject, inject, input, signal, ViewEncapsulation } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';

import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';

import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs/internal/operators/startWith';
import { Product } from '../../../../core/models/product';
import { OrderService } from '../../../../core/services/order/order.service';
import { ToastService } from '../../../../core/services/toast/toast.service';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-create-order',
  templateUrl: './create-order.component.html',
  styleUrl: './create-order.component.scss',
  providers: [MessageService, CurrencyPipe],
  encapsulation: ViewEncapsulation.None,
  imports: [
    ReactiveFormsModule,
    AutoCompleteModule,
    SelectModule,
    InputTextModule,
    InputNumberModule,
    ButtonModule,
    DividerModule,
    InputGroupModule,
    InputGroupAddonModule,
    ToastModule
  ]
})

export class CreateOrderComponent {
  private dialogConfig = inject(DynamicDialogConfig, { optional: true });
  private dialogRef = inject(DynamicDialogRef, { optional: true });
  private fb = inject(FormBuilder);
  private toast = inject(MessageService);
  private readonly orderService = inject(OrderService);
  private readonly toastService = inject(ToastService);
  private currency = inject(CurrencyPipe);

  products = input<Product[]>();
  dialogProducts = signal<Product[]>([])
  paymentWays = input<any>();
  dialogPaymentWays = signal<any>(null)

  mode = 'create';
  currentOrder = signal<any | null>(null);

  protected filteredProducts: any[] | undefined;

  orderForm: FormGroup = this.fb.group({
    customerName: ['', [Validators.required, Validators.minLength(2)]],
    paymentMethod: [null, Validators.required],
    items: this.fb.array<FormGroup>([this.createItemGroup()])
  });

  _initFromDialog = effect(() => {
    const cfg = this.dialogConfig;
    if (!cfg?.data) return;

    const data = cfg.data as {
      order?: any;
      mode?: string;
      products?: Product[];
      paymentWays?: any[];
    };

    if (data.order !== undefined) this.currentOrder.set(data.order ?? null);
    if (data.products) this.dialogProducts.set(data.products);
    if (data.paymentWays) this.dialogPaymentWays.set(data.paymentWays);
    if (data.mode) this.mode=data.mode;
    this.populateFormFromOrder();
  });


  private populateFormFromOrder() {
    const order = this.currentOrder();

    // reset si pas d’ordre (mode create)
    if (!order) {
      this.resetFormForCreate();
      return;
    }

    // patch header
    this.orderForm.patchValue({
      customerName: order.customerName ?? '',
      paymentMethod: order.paymentMethod ?? null,
    });

    // rebuild items
    this.items.clear();

    const prods = this.dialogProducts() ?? [];
    for (const it of (order.items ?? [])) {
      const productObj =
        it.productId != null
          ? prods.find(p => p.id === it.productId)
          : (it.name ? prods.find(p => p.name === it.name) : null);

      this.items.push(this.fb.group({
        product: [productObj ?? null, Validators.required],
        quantity: [Number(it.quantity) || 1, [Validators.required, Validators.min(1)]],
        price: [Number(it.price) || (productObj?.price ?? 0), [Validators.required, Validators.min(0)]],
      }));
    }

    if (this.items.length === 0) {
      this.items.push(this.createItemGroup());
    }

    // lock si view
    if (this.mode === 'view') {
      this.orderForm.disable({ emitEvent: false });
    } else {
      this.orderForm.enable({ emitEvent: false });
    }
  }

  private readonly itemsValue = toSignal(
    this.items.valueChanges.pipe(startWith(this.items.getRawValue())),
    { initialValue: this.items.getRawValue() }
  );

  protected readonly total = computed(() => {
    const items = this.itemsValue() ?? [];
    return items.reduce((sum: number, it: any) => sum + (Number(it?.quantity ?? 0) * Number(it?.price ?? 0)), 0);
  });

  get items(): FormArray<FormGroup> {
    return this.orderForm.get('items') as FormArray<FormGroup>;
  }

  filterProduct(event: AutoCompleteCompleteEvent) {
    let filtered: Product[] = [];
    let query = event.query;

    for (let i = 0; i < (this.products() || this.dialogProducts()).length; i++) {
      let product = (this.products() || this.dialogProducts())[i];
      if (product.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push(product);
      }
    }

    this.filteredProducts = filtered;
  }

  createItemGroup(): FormGroup {
    return this.fb.group({
      product: [null, Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0)]], // prix modifiable par l’utilisateur
    });
  }

  onProductSelect(group: FormGroup, product: Product) {
    const prod = (this.products() || this.dialogProducts()).find((p: Product) => p.id === product.id);

    if (!prod) return;
    // Mise à jour du prix par défaut (l’utilisateur peut le changer ensuite)
    group.get('price')?.setValue(product.price);
  }

  addItem() {
    this.items.push(this.createItemGroup());
  }

  removeItem(index: number) {
    if (this.items.length === 1) {
      this.items.at(0).reset({ product: null, quantity: 1, price: 0 });
      return;
    }
    this.items.removeAt(index);
  }

  onSaveOrder() {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      this.toast.add({ severity: 'warn', summary: 'Formulaire incomplet', detail: 'Merci de vérifier les champs en rouge.' });
      return;
    }

    const payload = {
      customerName: this.orderForm.value.customerName,
      paymentMethod: this.orderForm.value.paymentMethod,
      items: (this.orderForm.value.items).map((item: any) => ({
        productId: item.product.id,
        quantity: Number(item.quantity),
        price: Number(item.price)
      })),
    };

    this.orderService.createOrder(payload).subscribe({
      next: (res: any) => {
        this.toastService.success("Commande crée avec succès !")
        this.orderService.currentDate.set(new Date);
        this.toast.add({ severity: 'success', summary: 'Commande enregistrée', detail: `La commande a été enregistrée avec succès.` });

        this.resetFormForCreate();
      },
      error: (error: any) => {
        this.toast.add({ severity: 'error', summary: 'Erreur', detail: 'Une erreur est survenue lors de l\'enregistrement de la commande.' });
      }
    })
  }

  onEditOrder() {
  if (this.orderForm.invalid) {
    this.orderForm.markAllAsTouched();
    this.toast.add({
      severity: 'warn',
      summary: 'Formulaire incomplet',
      detail: 'Merci de vérifier les champs en rouge.'
    });
    return;
  }

  const current = this.currentOrder();
  if (!current?.id) {
    this.toast.add({ severity: 'error', summary: 'Erreur', detail: 'Commande introuvable.' });
    return;
  }

  const payload = {
    customerName: this.orderForm.value.customerName,
    paymentMethod: this.orderForm.value.paymentMethod,
    items: (this.orderForm.value.items as any[]).map(item => ({
      productId: item.product?.id,
      quantity: Number(item.quantity),
      price: Number(item.price)
    })),
  };

  this.orderService.updateOrder(current.id, payload).subscribe({
    next: () => {
      this.toastService.success('Commande mise à jour avec succès !');
      this.orderService.currentDate.set(new Date());
      this.dialogRef?.close({ updated: true });
    },
    error: () => {
      this.toastService.error('Échec de la mise à jour de la commande');
    }
  });
}


  private resetFormForCreate() {
    this.orderForm.reset({ customerName: '', paymentMethod: null });
    this.items.clear();
    this.items.push(this.createItemGroup());
    this.orderForm.enable({ emitEvent: false });
  }
}
