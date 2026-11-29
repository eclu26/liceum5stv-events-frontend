import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly router = inject(Router);

  ngOnInit(): void {
    if (localStorage.getItem('jwt')) {
      void this.router.navigateByUrl('/tournaments');
    }
  }
}
