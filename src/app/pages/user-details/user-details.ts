import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  selector: 'app-user-details',
  imports: [RouterLink],
  templateUrl: './user-details.html',
  styleUrl: '../profile/profile.css',
})
export class UserDetails implements OnInit {
  private userApi = inject(User);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly userId = this.route.snapshot.paramMap.get('id');
  protected readonly teamId = this.route.snapshot.queryParamMap.get('teamId');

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
    isAdmin: false,
  });

  updateProfile(values: Partial<ProfileData>): void {
    this.profile.update((current) => ({ ...current, ...values }));
  }

  ngOnInit(): void {
    this.userApi.getUser(this.userId).subscribe({
      next: (data) => {
        console.log(data);
        this.updateProfile({
          lastName: data.surname,
          firstName: data.name,
          middleName: data.middle_name,
          nickname: data.nickname,
          birthDate: data.birthday,
          phone: data.phone,
          isAdmin: data.is_admin === true,
        });
      },
      error: (err) => {
        console.log(err);
        return;
      },
    });
  }
}
