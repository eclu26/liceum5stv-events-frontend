import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../user';
import { TournamentsAPI } from '../../tournaments';

@Component({
  selector: 'app-tournament-create',
  imports: [RouterLink],
  templateUrl: './tournament-create.html',
  styleUrl: '../tournaments/tournaments.css',
})
export class TournamentCreate {
  private userApi = inject(User);
  private tournamentsApi = inject(TournamentsAPI);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.userApi.getCheckLoggedUser(localStorage.getItem('jwt')).subscribe({
      next: (data) => {
        console.log(data);
        if (!data.is_admin) {
          void this.router.navigate(['/']);
        }
      },
      error: (err) => {
        console.log(err);
        return;
      }
    });
  }

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const title = String(values.get('title') ?? '').trim();
    const date = String(values.get('date') ?? '');
    const time = String(values.get('time') ?? '');
    const timestamp = `${date}T${time}:00`;

    const tournament = { 
      title: title,
      when: timestamp
    }

    this.tournamentsApi.postCreate(localStorage.getItem('jwt'), tournament).subscribe({
      next: (data) => {
        console.log(data);
        void this.router.navigate(['/tournaments', data.id], {
          queryParams: { title, when: timestamp },
        });
      },
      error: (err) => {
        console.log(err);
        return;
      }
    });
  }
}
