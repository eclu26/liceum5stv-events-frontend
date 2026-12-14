import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Team as teamClass } from '../../team';
import { User } from '../../user';

interface TeamMember {
  id: string;
  surname: string;
  name: string;
  middle_name?: string;
  nickname?: string;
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
  protected readonly sourceTournamentId = this.route.snapshot.queryParamMap.get('tournamentId');
  protected readonly sourceTournamentTitle = this.route.snapshot.queryParamMap.get('tournamentTitle');
  protected readonly sourceTournamentWhen = this.route.snapshot.queryParamMap.get('tournamentWhen');
  protected readonly members = signal<TeamMember[]>([]);
  protected readonly isAdmin = signal(false);
  protected readonly isMemberMenuOpen = signal(false);
  protected readonly availableUsers = signal<TeamMember[]>([]);
  protected readonly userSearch = signal('');
  protected readonly userLoadError = signal(false);
  protected readonly addingUserIds = signal<Set<string>>(new Set());
  protected readonly filteredUsers = computed(() => {
    const query = this.userSearch().trim().toLocaleLowerCase();
    return this.availableUsers().filter((user) => this.getUserDisplayName(user).toLocaleLowerCase().includes(query));
  });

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
        this.isAdmin.set(data.is_admin === true);
      },
      error: (err) => {
        console.log(err);
        return;
      }
    });
  }

  protected openMemberMenu(): void {
    this.isMemberMenuOpen.set(true);
    this.userSearch.set('');
    this.userLoadError.set(false);
    this.userApi.getAll().subscribe({
      next: (data) => this.availableUsers.set(data),
      error: (err) => {
        console.error(err);
        this.userLoadError.set(true);
      },
    });
  }

  protected closeMemberMenu(): void {
    this.isMemberMenuOpen.set(false);
  }

  protected addUserToTeam(user: TeamMember): void {
    const userId = String(user.id);
    if (this.isUserInTeam(user) || this.addingUserIds().has(userId)) return;

    this.addingUserIds.update((ids) => new Set(ids).add(userId));
    this.teamAPI.postAddMember(localStorage.getItem('jwt'), this.teamId, { user_id: user.id }).subscribe({
      next: () => {
        if (!this.isUserInTeam(user)) this.members.update((members) => [...members, user]);
        this.addingUserIds.update((ids) => {
          const next = new Set(ids);
          next.delete(userId);
          return next;
        });
      },
      error: (err) => {
        console.error(err);
        this.addingUserIds.update((ids) => {
          const next = new Set(ids);
          next.delete(userId);
          return next;
        });
      },
    });
  }

  protected removeUserFromTeam(user: TeamMember): void {
    this.teamAPI.deleteMember(localStorage.getItem('jwt'), this.teamId, user.id).subscribe({
      next: () => this.members.update((members) => members.filter((member) => String(member.id) !== String(user.id))),
      error: (err) => console.error(err),
    });
  }

  protected isUserInTeam(user: TeamMember): boolean {
    return this.members().some((member) => String(member.id) === String(user.id));
  }

  protected isUserBeingAdded(user: TeamMember): boolean {
    return this.addingUserIds().has(String(user.id));
  }

  protected getUserDisplayName(user: TeamMember): string {
    return [user.surname, user.name, user.middle_name, user.nickname].filter(Boolean).join(' ');
  }
}
