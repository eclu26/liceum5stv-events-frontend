import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../user';

interface ProfileData {
  lastName: string;
  firstName: string;
  middleName: string;
  nickname: string;
  birthDate: string;
  phone: string;
  isAdmin: boolean;
}

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private userApi = inject(User);
  private readonly router = inject(Router);

  onLogout(): void {
    localStorage.removeItem('jwt');
    void this.router.navigate(['/']);
  }
  
  readonly profile = signal<ProfileData>({
    lastName: '',
    firstName: '',
    middleName: '',
    nickname: '',
    birthDate: '',
    phone: '',
    isAdmin: false
  });

  updateProfile(values: Partial<ProfileData>): void {
    this.profile.update((current) => ({ ...current, ...values }));
  }

  ngOnInit(): void {
    this.userApi.getCheckLoggedUser(localStorage.getItem('jwt')).subscribe({
      next: (data) => {
        console.log(data);
        this.updateProfile({
          lastName: data.surname,
          firstName: data.name,
          middleName: data.middle_name,
          nickname: data.nickname,
          birthDate: data.birthday,
          phone: data.phone,
          isAdmin: data.is_admin === true
        });
      },
      error: (err) => {
        console.log(err);
        return;
      }
    });
  }
}
