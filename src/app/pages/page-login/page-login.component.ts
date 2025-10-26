import { Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgOptimizedImage } from '@angular/common';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'page-login',
  templateUrl: './page-login.component.html',
  styleUrl: './page-login.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    NgOptimizedImage,
    ReactiveFormsModule,
    CarouselModule
  ]
})

export class PageLoginComponent {
  hide = signal(true);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true]
  });

  protected readonly images = [
    "./images/login/respo.jpeg",
    "./images/login/respo.jpeg",
    "./images/login/respo.jpeg",
  ]

  get f() { return this.form.controls; }

  togglePassword() {
    this.hide.update(v => !v);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // 👉 Ici tu mets ton appel API/Service d’authentification
    const { email, password, remember } = this.form.value;
    console.log('Login payload', { email, password, remember });
    // TODO: redirection après succès
  }
}