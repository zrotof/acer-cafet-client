import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth/auth.service';
import { HeaderComponent } from "./core/components/header/header.component";
import { ToastModule } from 'primeng/toast';
import { DynamicDialogModule } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [
    RouterOutlet,
    HeaderComponent,
    ToastModule,
    DynamicDialogModule
  ]
})

export class AppComponent {

  private readonly authService = inject(AuthService);

  protected isUserConnected = this.authService.isUserLogged;

}