import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Team as teamClass } from '../../team';
import { User } from '../../user';

interface TeamMember {
  id: string;
  surname: string;
  name: string;
  middle_name?: string;
}

@Component({
  selector: 'app-team-details',
  imports: [RouterLink],
  templateUrl: './team-details.html',
  styleUrl: '../tournaments/tournaments.css',
})
export class TeamDetails {
  private userApi = inject(User);
  private teamAPI = inject(teamClass);
  private readonly route = inject(ActivatedRoute);
  protected readonly teamId = this.route.snapshot.paramMap.get('id') ?? '';
  protected readonly teamTitle = signal(this.route.snapshot.queryParamMap.get('title') ?? 'Команда');
  protected readonly members = signal<TeamMember[]>([]);

  setTeamMembers(teamMembers: TeamMember[]): void {
    this.members.set(teamMembers);
  }

  ngOnInit(): void {
    this.teamAPI.getMembers(this.teamId).subscribe({
      next: (data) => {
        console.log(data);
        this.setTeamMembers(data);
      },
      error: (err) => {
        console.log(err);
        return;
      }
    })

    this.userApi.getCheckLoggedUser(localStorage.getItem('jwt')).subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (err) => {
        console.log(err);
        return;
      }
    });
  }
}
