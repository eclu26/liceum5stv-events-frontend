import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TournamentsAPI } from '../../tournaments';
import { User } from '../../user';

interface Tournament {
  id: string;
  title: string;
  when: string;
}

@Component({
  selector: 'app-tournaments',
  imports: [DatePipe, RouterLink],
  templateUrl: './tournaments.html',
  styleUrl: './tournaments.css',
})
export class Tournaments {
  private userApi = inject(User);
  private tournamentsApi = inject(TournamentsAPI);
  readonly tournaments = signal<Tournament[]>([]);
  readonly isAdmin = signal(false);

  setTournaments(tournaments: Tournament[]): void {
    this.tournaments.set(tournaments);
  }

  deleteTournament(tournament: Tournament): void {
    if (!confirm(`Удалить турнир «${tournament.title}»?`)) return;
    this.tournamentsApi.deleteTournament(localStorage.getItem('jwt'), tournament.id).subscribe({
      next: () => this.tournaments.update((items) => items.filter((item) => item.id !== tournament.id)),
      error: (err) => console.error(err),
    });
  }

  ngOnInit(): void {
    this.tournamentsApi.getAll().subscribe({
      next: (data) => {
        console.log(data);
        this.setTournaments(data);
      },
      error: (err) => {
        console.log(err)
        return;
      }
    })

    this.userApi.getCheckLoggedUser(localStorage.getItem('jwt')).subscribe({
      next: (data) => {
        console.log(data);
        this.isAdmin.set(data.is_admin === true);
      },
      error: (err) => {
        console.log(err);
        return;
      }
    });
  }
}
