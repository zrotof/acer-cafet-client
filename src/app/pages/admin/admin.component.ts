import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin',
  imports: [
    RouterOutlet, 
    RouterLink
  ],
  template: `
  <div class="card">
    <h2>Administration</h2>
    <div class="flex">
      <a class="btn" routerLink="users">Utilisateurs</a>
      <a class="btn" routerLink="products">Produits</a>
      <a class="btn" routerLink="logs">Logs</a>
    </div>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AdminComponent{}
