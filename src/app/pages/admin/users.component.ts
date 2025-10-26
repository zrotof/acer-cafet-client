import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  standalone: true,
  selector: 'app-users',
  imports: [CommonModule, FormsModule],
  template: `
  <h3>Utilisateurs</h3>
  <form (ngSubmit)="create()" class="flex">
    <input [(ngModel)]="u.username" name="username" placeholder="Identifiant" required>
    <input [(ngModel)]="u.password" name="password" placeholder="Mot de passe" required type="password">
    <select [(ngModel)]="u.role" name="role">
      <option value="cashier">Caissier</option>
      <option value="viewer">Lecteur</option>
      <option value="superadmin">Super Admin</option>
    </select>
    <button class="btn primary">Créer</button>
  </form>

  <table class="table">
    <thead><tr><th>Login</th><th>Rôle</th><th>Actions</th></tr></thead>
    <tbody>
      <tr *ngFor="let x of list">
        <td>{{x.username}}</td>
        <td>
          <select [(ngModel)]="x.role" (change)="updateRole(x)">
            <option value="cashier">Caissier</option>
            <option value="viewer">Lecteur</option>
            <option value="superadmin">Super Admin</option>
          </select>
        </td>
        <td>
          <button class="btn" (click)="resetPass(x)">Réinit. MDP</button>
          <button class="btn" (click)="del(x)">Suppr.</button>
        </td>
      </tr>
    </tbody>
  </table>
  `
})
export class UsersComponent{
  list:any[]=[];
  u:any={ username:'', password:'', role:'cashier' };
  constructor(private api: ApiService){ this.reload(); }
  reload(){ this.api.users().subscribe(r=> this.list=r); }
  create(){ this.api.createUser(this.u).subscribe(()=>{ this.u={username:'',password:'',role:'cashier'}; this.reload(); }); }
  updateRole(x:any){ this.api.updateUser(x.id, { role:x.role }).subscribe(()=>this.reload()); }
  resetPass(x:any){ const p = prompt('Nouveau mot de passe pour '+x.username); if(!p) return; this.api.updateUser(x.id,{ password:p }).subscribe(()=>alert('OK')); }
  del(x:any){ if(!confirm('Supprimer '+x.username+' ?')) return; /* left as exercise: delete endpoint */ }
}
