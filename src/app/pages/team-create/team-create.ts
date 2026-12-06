import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../user';
import { Team } from '../../team';

@Component({
  selector: 'app-team-create',
  imports: [RouterLink],
  templateUrl: './team-create.html',
  styleUrl: '../tournaments/tournaments.css',
})
export class TeamCreate {
  private readonly userApi = inject(User);
  private readonly teamApi = inject(Team);
  private readonly router = inject(Router);
  protected readonly isSubmitting = signal(false);
  protected readonly createError = signal<string | null>(null);

  ngOnInit(): void {
    this.userApi.getCheckLoggedUser(localStorage.getItem('jwt')).subscribe({
      next: (data) => {
        if (!data.is_admin) void this.router.navigate(['/']);
      },
      error: (err) => console.error(err),
    });
  }

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    if (!form.reportValidity()) return;

    const title = String(new FormData(form).get('title') ?? '').trim();
    if (!title || this.isSubmitting()) return;

    this.isSubmitting.set(true);
    this.createError.set(null);
    this.teamApi.postCreate(localStorage.getItem('jwt'), { title }).subscribe({
      next: (data) => {
        const teamId = data?.id ?? data?.team_id;
        if (teamId !== undefined && teamId !== null) {
          void this.router.navigate(['/teams', teamId], { queryParams: { title } });
        } else {
          void this.router.navigate(['/teams']);
        }
      },
      error: (err) => {
        console.error(err);
        this.createError.set('Не удалось создать команду. Попробуйте ещё раз.');
        this.isSubmitting.set(false);
      },
    });
  }
}
