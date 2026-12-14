import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Team as teamClass } from '../../team';
import { User } from '../../user';

interface Team {
  id: string;
  title: string;
}

@Component({
  selector: 'app-teams',
  imports: [RouterLink],
  templateUrl: './teams.html',
  styleUrl: '../tournaments/tournaments.css',
})
export class Teams {
  private userApi = inject(User);
  private teamAPI = inject(teamClass);

  readonly teams = signal<Team[]>([]);
  readonly isAdmin = signal(false);

  setTeams(teams: Team[]): void {
    this.teams.set(teams);
  }

  deleteTeam(team: Team): void {
    if (!confirm(`Удалить команду «${team.title}»?`)) return;
    this.teamAPI.deleteTeam(localStorage.getItem('jwt'), team.id).subscribe({
      next: () => this.teams.update((teams) => teams.filter((current) => current.id !== team.id)),
      error: (err) => console.error(err),
    });
  }

  ngOnInit(): void {
    this.teamAPI.getAll().subscribe({
      next: (data) => {
        console.log(data);
        this.setTeams(data);
      },
      error: (err) => {
        console.log(err);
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
