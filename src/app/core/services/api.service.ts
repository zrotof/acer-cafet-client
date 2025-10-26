import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = 'http://localhost:4000';
  constructor(private http: HttpClient){}
  login(payload: any){ return this.http.post<any>(this.base + '/api/auth/login', payload); }
  users(){ return this.http.get<any[]>(this.base + '/api/admin/users'); }
  createUser(p:any){ return this.http.post<any>(this.base + '/api/admin/users', p); }
  updateUser(id:number,p:any){ return this.http.put<any>(this.base + '/api/admin/users/'+id, p); }
  products(){ return this.http.get<any[]>(this.base + '/api/products'); }
  adminProducts(){ return this.http.get<any[]>(this.base + '/api/admin/products'); }
  createProduct(p:any){ return this.http.post<any>(this.base + '/api/admin/products', p); }
  updateProduct(id:number,p:any){ return this.http.put<any>(this.base + '/api/admin/products/'+id, p); }
  deleteProduct(id:number){ return this.http.delete<any>(this.base + '/api/admin/products/'+id); }
  createOrder(p:any){ return this.http.post<any>(this.base + '/api/orders', p); }
  dayOrders(date:string){ return this.http.get<any[]>(this.base + '/api/orders?date=' + date); }
  summary(date:string){ return this.http.get<any>(this.base + '/api/summary?date=' + date); }
}
