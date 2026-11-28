import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { Register } from './register';

function createComponent(): { component: any; form: FormGroup } {
  const component = TestBed.createComponent(Register).componentInstance as any;

  return { component, form: component.form as FormGroup };
}

function fillValidForm(form: FormGroup): void {
  form.patchValue({
    lastName: 'Иванов',
    firstName: 'Иван',
    middleName: '',
    nickname: '',
    birthday: '2000-01-01',
    phone: '8 999 123 45 67',
    password: 'secret',
    confirmPassword: 'secret',
  });
}

describe('Register', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('создаёт страницу регистрации', () => {
    const { component } = createComponent();
    expect(component).toBeTruthy();
  });

  it('принимает заполненную форму с необязательными пустыми полями', () => {
    const { form } = createComponent();

    fillValidForm(form);

    expect(form.valid).toBe(true);
  });

  it('не разрешает регистрацию, если пароли не совпадают', () => {
    const { form } = createComponent();

    fillValidForm(form);
    form.patchValue({ confirmPassword: 'another-secret' });

    expect(form.hasError('passwordMismatch')).toBe(true);
    expect(form.valid).toBe(false);
  });

  it('не разрешает регистрацию с датой рождения в будущем', () => {
    const { form } = createComponent();

    fillValidForm(form);
    form.patchValue({ birthday: '2999-01-01' });

    expect(form.valid).toBe(false);
  });

  it('приводит телефон к единому формату при потере фокуса', () => {
    const { component, form } = createComponent();

    form.patchValue({ phone: '8 999 123 45 67' });
    component.onPhoneBlur();

    expect(form.controls['phone'].value).toBe('+7 (999) 123-45-67');
  });
});
