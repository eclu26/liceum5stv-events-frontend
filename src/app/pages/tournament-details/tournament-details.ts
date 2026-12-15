import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TournamentsAPI } from '../../tournaments';
import { User } from '../../user';
import { Team } from '../../team';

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
  private readonly teamApi = inject(Team);
  protected readonly tournamentId = this.route.snapshot.paramMap.get('id');
  protected readonly tournamentTitle = this.route.snapshot.queryParamMap.get('title') ?? 'Турнир';
  protected readonly tournamentWhen = this.route.snapshot.queryParamMap.get('when');

  protected readonly teams = signal<TournamentTeam[]>([]);
  protected readonly isAdmin = signal(false);
  protected readonly isTeamMenuOpen = signal(false);
  protected readonly availableTeams = signal<TournamentTeam[]>([]);
  protected readonly teamSearch = signal('');
  protected readonly teamLoadError = signal(false);
  protected readonly addingTeamIds = signal<Set<string>>(new Set());
  protected readonly bracketUrl = signal<string | null>(null);
  protected readonly bracketLoaded = signal(false);
  protected readonly bracketLoadError = signal(false);
  protected readonly isUploadingBracket = signal(false);
  protected readonly bracketUploadError = signal(false);
  protected readonly filteredTeams = computed(() => {
    const query = this.teamSearch().trim().toLocaleLowerCase();
    return this.availableTeams().filter((team) => team.title.toLocaleLowerCase().includes(query));
  });

  setTeams(teams: TournamentTeam[]): void {
    this.teams.set(teams);
  }

  ngOnInit(): void {
    if (this.tournamentId) {
      this.tournamentsApi.getBracket(this.tournamentId).subscribe({
        next: ({ url }) => {
          this.bracketUrl.set(url);
          this.bracketLoaded.set(true);
        },
        error: (err) => {
          this.bracketLoadError.set(err.status !== 404);
          this.bracketLoaded.set(true);
        },
      });
    }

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
        this.isAdmin.set(data.is_admin === true);
      },
      error: (err) => {
        console.log(err);
        return;
      },
    });
  }

  protected onBracketFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !this.tournamentId) return;

    this.isUploadingBracket.set(true);
    this.bracketUploadError.set(false);
    this.tournamentsApi.uploadBracket(localStorage.getItem('jwt'), this.tournamentId, file).subscribe({
      next: ({ url }) => {
        this.bracketUrl.set(url);
        this.bracketLoaded.set(true);
        this.isUploadingBracket.set(false);
      },
      error: (err) => {
        console.error(err);
        this.bracketUploadError.set(true);
        this.isUploadingBracket.set(false);
      },
    });
  }

  protected openTeamMenu(): void {
    this.isTeamMenuOpen.set(true);
    this.teamSearch.set('');
    this.teamLoadError.set(false);
    this.teamApi.getAll().subscribe({
      next: (data) => this.availableTeams.set(data),
      error: (err) => {
        console.error(err);
        this.teamLoadError.set(true);
      },
    });
  }

  protected closeTeamMenu(): void {
    this.isTeamMenuOpen.set(false);
  }

  protected addTeamToTournament(team: TournamentTeam): void {
    const tournamentId = this.tournamentId;
    const teamId = String(team.id);

    if (!tournamentId || this.isTeamInTournament(team) || this.addingTeamIds().has(teamId)) {
      return;
    }

    this.addingTeamIds.update((ids) => new Set(ids).add(teamId));
    this.tournamentsApi.postAddMember(localStorage.getItem('jwt'), tournamentId, { team_id: teamId }).subscribe({
      next: () => {
        if (!this.isTeamInTournament(team)) {
          this.teams.update((teams) => [...teams, team]);
        }
        this.addingTeamIds.update((ids) => {
          const next = new Set(ids);
          next.delete(teamId);
          return next;
        });
      },
      error: (err) => {
        console.error(err);
        this.addingTeamIds.update((ids) => {
          const next = new Set(ids);
          next.delete(teamId);
          return next;
        });
      },
    });
  }

  protected removeTeamFromTournament(team: TournamentTeam): void {
    if (!this.tournamentId) return;
    this.tournamentsApi.deleteMember(localStorage.getItem('jwt'), this.tournamentId, team.id).subscribe({
      next: () => this.teams.update((teams) => teams.filter((current) => String(current.id) !== String(team.id))),
      error: (err) => console.error(err),
    });
  }

  protected isTeamInTournament(team: TournamentTeam): boolean {
    return this.teams().some((tournamentTeam) => String(tournamentTeam.id) === String(team.id));
  }

  protected isTeamBeingAdded(team: TournamentTeam): boolean {
    return this.addingTeamIds().has(String(team.id));
  }
}
