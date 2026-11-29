import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GlobalHttpError } from './global-http-error';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly httpError = inject(GlobalHttpError);
}
