import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { formatPhone, phoneValidator } from '../../../shared/phone';
import { User } from '../../../user';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  styleUrls: ['../auth.css'],
  templateUrl: './login.html',
})
export class Login {
  private userApi = inject(User);
  private readonly router = inject(Router);

  private readonly fb = inject(FormBuilder);

  protected readonly loginError = signal<'user-not-found' | 'wrong-password' | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    phone: ['', [Validators.required, phoneValidator]],
    password: ['', Validators.required],
  });

  protected get phone() {
    return this.form.controls.phone;
  }

  protected get password() {
    return this.form.controls.password;
  }

  protected onPhoneBlur(): void {
    const phone = this.form.controls.phone;

    if (phone.valid) {
      phone.setValue(formatPhone(phone.value));
    }
  }

  protected clearLoginError(): void {
    this.loginError.set(null);
  }

  protected onSubmit(): void {
    this.clearLoginError();
    this.onPhoneBlur();
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    this.userApi.postAuth({
      phone: this.phone.value,
      password: this.password.value
    }).subscribe({
      next: (data: any) => {
        localStorage.setItem('jwt', data.jwt);
        void this.router.navigate(['/tournaments']);
      },
      error: (err: unknown) => {
        if (err instanceof HttpErrorResponse && err.status === 404) {
          this.loginError.set('user-not-found');
          return;
        }

        if (err instanceof HttpErrorResponse && err.status === 401) {
          this.loginError.set('wrong-password');
          return;
        }

        console.error(err);
      }
    });
  }
}
