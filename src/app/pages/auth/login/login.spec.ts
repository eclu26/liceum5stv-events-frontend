import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { Login } from './login';

describe('Login', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('создаёт страницу входа', () => {
    const fixture = TestBed.createComponent(Login);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('не пропускает номер телефона в неверном формате', () => {
    const form = (TestBed.createComponent(Login).componentInstance as any).form as FormGroup;

    form.patchValue({ phone: '12345', password: 'secret' });
    expect(form.valid).toBe(false);

    form.patchValue({ phone: '8 999 123 45 67' });
    expect(form.valid).toBe(true);
  });

  it('приводит телефон к единому формату при потере фокуса', () => {
    const component = TestBed.createComponent(Login).componentInstance as any;

    component.form.patchValue({ phone: '8 999 123 45 67' });
    component.onPhoneBlur();

    expect(component.form.controls.phone.value).toBe('+7 (999) 123-45-67');
  });
});
