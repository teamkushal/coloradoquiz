import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbar } from '@angular/material/toolbar';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../menu/menu.component';
import { NewsItem } from '../news-item';
import { NewsService } from '../news.service';

@Component({
  selector: 'app-news',
  imports: [
    DatePipe,
    TitleCasePipe,
    RouterLink,
    MatButton,
    MatCardModule,
    MatToolbar,
    MenuComponent,
  ],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss',
})
export class NewsComponent {
  private readonly snackBar = inject(MatSnackBar);
  private readonly titleService = inject(Title);

  /** Bound from the `:title` route parameter via `withComponentInputBinding()`. */
  readonly title = input<string>();

  readonly news = inject(NewsService).news(computed(() => this.title() ?? 'top-stories'));

  constructor() {
    effect(() => {
      if (this.news.hasValue()) {
        this.titleService.setTitle(`News | ${this.news.value().title}`);
      }
    });
  }

  like(newsItem: NewsItem): void {
    this.openSnackBar(`Pretend that you have liked ${newsItem.title}.`, 'Swell!', 3);
  }

  share(newsItem: NewsItem): void {
    this.openSnackBar(`Pretend that you have shared ${newsItem.title}.`, 'Dandy!', 5);
  }

  private openSnackBar(message: string, action: string, durationSeconds: number): void {
    this.snackBar.open(message, action, { duration: durationSeconds * 1000 });
  }
}
