import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
  imports: [CommonModule, FormsModule],
})

export class ProductsComponent {
  list: any[] = []; p: any = { name: '', price: '', category: '' };
  constructor(private api: ApiService) { this.reload(); }
  
  reload() { this.api.adminProducts().subscribe(r => this.list = r); }
  create() {
    const price_cents = Math.round(parseFloat(String(this.p.price).replace(',', '.')) * 100) || 0;
    this.api.createProduct({ name: this.p.name, price_cents, category: this.p.category, active: true }).subscribe(() => { this.p = { name: '', price: '', category: '' }; this.reload(); });
  }

  edit(x: any) {
    const name = prompt('Nom', x.name) ?? x.name;
    const price = 0 ; //parseFloat(prompt('Prix (€)', String(x.price_cents / 100)) || (x.price_cents / 100));
    const category = prompt('Catégorie', x.category || '') ?? x.category;
    const active = confirm('Activer ? (OK=Oui)');
    this.api.updateProduct(x.id, { name, price_cents: Math.round(price * 100), category, active }).subscribe(() => this.reload());
  }
  del(id: number) { if (!confirm('Supprimer ?')) return; this.api.deleteProduct(id).subscribe(() => this.reload()); }

}
