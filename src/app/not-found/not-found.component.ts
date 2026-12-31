import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <article class="page-message">
      <h1>Page not found</h1>
      <p>There is nothing at this address.</p>
      <p><a routerLink="/">Go to the home page</a></p>
    </article>
  `,
})
export class NotFoundComponent {}
