import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { formatPhone, phoneValidator } from '../../../shared/phone';
import { User } from '../../../user';

function birthDateValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '');

  if (!value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return { birthDate: true };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date > today ? { birthDate: true } : null;
}

function passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = String(group.get('password')?.value ?? '');
  const confirmPassword = String(group.get('confirmPassword')?.value ?? '');

  if (!confirmPassword || password === confirmPassword) {
    return null;
  }

  return { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  styleUrls: ['../auth.css'],
  templateUrl: './register.html',
})
export class Register {
  private userApi = inject(User);
  private readonly router = inject(Router);

  private readonly fb = inject(FormBuilder);

  protected readonly maxBirthday = this.getTodayAsInputValue();
  protected readonly registrationError = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group(
    {
      lastName: ['', Validators.required],
      firstName: ['', Validators.required],
      middleName: [''],
      nickname: [''],
      birthday: ['', [Validators.required, birthDateValidator]],
      phone: ['', [Validators.required, phoneValidator]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordsMatchValidator },
  );

  protected get lastName() {
    return this.form.controls.lastName;
  }

  protected get firstName() {
    return this.form.controls.firstName;
  }

  protected get middleName() {
    return this.form.controls.middleName;
  }

  protected get nickname() {
    return this.form.controls.nickname;
  }

  protected get birthday() {
    return this.form.controls.birthday;
  }

  protected get phone() {
    return this.form.controls.phone;
  }

  protected get password() {
    return this.form.controls.password;
  }

  protected get confirmPassword() {
    return this.form.controls.confirmPassword;
  }

  protected onPhoneBlur(): void {
    const phone = this.form.controls.phone;

    if (phone.valid) {
      phone.setValue(formatPhone(phone.value));
    }
  }

  protected clearRegistrationError(): void {
    this.registrationError.set(null);
  }

  protected onSubmit(): void {
    this.registrationError.set(null);
    this.onPhoneBlur();
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    this.userApi.postRegister({
      surname: this.lastName.value,
      name: this.firstName.value,
      middle_name: this.middleName.value,
      nickname: this.nickname.value,
      birthday: this.birthday.value,
      phone: this.phone.value,
      password: this.password.value
    }).subscribe({
      next: () => {
        this.userApi.postAuth({
          phone: this.phone.value,
          password: this.password.value,
        }).subscribe({
          next: (data: any) => {
            localStorage.setItem('jwt', data.jwt);
            void this.router.navigate(['/tournaments']);
          },
          error: (err) => console.error(err),
        });
      },
      error: (err: unknown) => {
        if (err instanceof HttpErrorResponse && err.status === 409) {
          this.registrationError.set('Этот номер телефона уже зарегистрирован. Войдите в аккаунт или укажите другой номер.');
          this.phone.markAsTouched();
          return;
        }

        console.error(err);
      },
    });
  }

  private getTodayAsInputValue(): string {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${today.getFullYear()}-${month}-${day}`;
  }
}
