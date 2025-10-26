import { Routes } from '@angular/router';
import { PosComponent } from './pos/pos.component';
import { PageLoginComponent } from './pages/page-login/page-login.component';
import { PageDashboardComponent } from './pages/page-dashboard/page-dashboard.component';
import { PageOrdersComponent } from './pages/page-orders/page-orders.component';

export const routes: Routes = [
  {
    path: '',
    component: PageOrdersComponent
  },
  { path: 'se-connecter', component: PageLoginComponent },
  { path: 'pos', component: PosComponent },
];
