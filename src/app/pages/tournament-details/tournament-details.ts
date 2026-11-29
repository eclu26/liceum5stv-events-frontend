import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TournamentsAPI } from '../../tournaments';
import { User } from '../../user';

interface TournamentTeam {
  id: string;
  title: string;
}

@Component({
  selector: 'app-tournament-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './tournament-details.html',
  styleUrl: '../tournaments/tournaments.css',
})
export class TournamentDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly tournamentsApi = inject(TournamentsAPI);
  private readonly userApi = inject(User);
  protected readonly tournamentId = this.route.snapshot.paramMap.get('id');
  protected readonly tournamentTitle = this.route.snapshot.queryParamMap.get('title') ?? 'Турнир';
  protected readonly tournamentWhen = this.route.snapshot.queryParamMap.get('when');

  protected readonly teams = signal<TournamentTeam[]>([]);

  setTeams(teams: TournamentTeam[]): void {
    this.teams.set(teams);
  }

  ngOnInit(): void {
    this.tournamentsApi.getMembers(this.tournamentId).subscribe({
      next: (data) => {
        console.log(data);
        this.setTeams(data);
      },
      error: (err) => {
        console.log(err);
        return;
      },
    });

    this.userApi.getCheckLoggedUser(localStorage.getItem('jwt')).subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (err) => {
        console.log(err);
        return;
      },
    });
  }
}
