import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service';

function euros(c:number){ return (c/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}); }
function toCents(v:any){ const n = Math.round(parseFloat(String(v).replace(',','.'))*100); return isNaN(n)?0:n; }

@Component({
  selector: 'app-pos',
  templateUrl: './pos.component.html',
  imports: [CommonModule, FormsModule],
})

export class PosComponent{
  customer_name=''; payment_method='cash';
  items: any[] = [{ name:'', qty:1, price:'' }];
  date = new Date().toISOString().slice(0,10);
  orders: any[] = []; msg='';

  constructor(private api: ApiService){ this.load(); }
  add(){ this.items.push({ name:'', qty:1, price:''}); }
  remove(i:number){ this.items.splice(i,1); }
  total(){ const cents = this.items.reduce((s,it)=> s + (Number(it.qty||1)*toCents(it.price||0)), 0); return euros(cents); }
  save(){
    const payload={ customer_name:this.customer_name.trim(), payment_method:this.payment_method,
      items: this.items.filter(i=>i.name.trim()).map(i=>({ name:i.name.trim(), qty:Number(i.qty||1), unit_cents:toCents(i.price||0) })) };
    if(!payload.customer_name || payload.items.length===0){ this.msg='Nom et au moins un article.'; return; }
    this.api.createOrder(payload).subscribe({ next: _=>{ this.msg='✅ Enregistré'; this.customer_name=''; this.items=[{name:'',qty:1,price:''}]; this.load(); },
      error: e=> this.msg=e?.error?.error||'Erreur' });
  }
  load(){ this.api.dayOrders(this.date).subscribe(r=> this.orders=r); }
}
