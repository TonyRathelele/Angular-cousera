import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterModule],
  template: `
    <section class="not-found">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <a routerLink="/home" class="back-home">Go to Home</a>
    </section>
  `,
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {}

