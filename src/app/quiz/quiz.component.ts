import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import {
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  input,
  linkedSignal,
  untracked,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { MatToolbar } from '@angular/material/toolbar';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { HoneynutCheeriosService } from '../honeynut-cheerios.service';
import { MenuComponent } from '../menu/menu.component';
import { Option } from '../option';
import { QuizService } from '../quiz.service';

@Component({
  selector: 'app-quiz',
  imports: [
    DatePipe,
    DecimalPipe,
    UpperCasePipe,
    RouterLink,
    MatButton,
    MatCard,
    MatStepperModule,
    MatToolbar,
    MenuComponent,
  ],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.scss',
})
export class QuizComponent {
  private readonly telemetry = inject(HoneynutCheeriosService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly titleService = inject(Title);
  private readonly document = inject(DOCUMENT);

  /** Bound from the `:title` route parameter via `withComponentInputBinding()`. */
  readonly title = input<string>();

  private readonly subject = computed(() => this.title() ?? 'us-history');

  readonly quiz = inject(QuizService).quiz(this.subject);

  /** Whether the latest answer to each question was right. Starts afresh with every quiz. */
  private readonly answers = linkedSignal<string, ReadonlyMap<number, boolean>>({
    source: this.subject,
    computation: () => new Map(),
  });

  protected readonly startTime = linkedSignal({
    source: this.subject,
    computation: () => new Date(),
  });

  readonly scorePercentage = computed(() => {
    const total = this.quiz.hasValue() ? this.quiz.value().questions.length : 0;
    const correct = [...this.answers().values()].filter(Boolean).length;
    return total === 0 ? 0 : (correct / total) * 100;
  });

  constructor() {
    effect(() => {
      if (this.quiz.hasValue()) {
        const { title } = this.quiz.value();
        untracked(() => this.quizLoaded(title));
      }
    });
  }

  answeredCorrectly(questionId: number): boolean {
    return this.answers().get(questionId) === true;
  }

  answer(questionId: number, option: Option): void {
    this.answers.update((current) => new Map(current).set(questionId, option.correct));

    const more = option.more ?? '';
    if (!option.correct) {
      this.openSnackBar(`You picked ${option.text}. That is not correct. ${more}`, 'Try again?');
    } else if (this.scorePercentage() === 100) {
      const time = describeDuration(Date.now() - this.startTime().getTime());
      this.openSnackBar(
        `Your answer is correct! ${more} Congratulations, you've completed the test in under ${time}.`,
        'Swell!',
      );
    } else {
      this.openSnackBar(`Your answer is correct! ${more}`, 'Dandy!');
    }
  }

  private quizLoaded(quizTitle: string): void {
    this.titleService.setTitle(quizTitle);
    if (this.title()) {
      this.telemetry.submit(
        `arrived at page ${this.subject()}`,
        this.router.url,
        this.document.referrer,
      );
    }
  }

  private openSnackBar(message: string, action: string): void {
    this.snackBar.open(message, action);
  }
}

/** Rounds up to a whole number of the largest unit that fits, such as "3 minutes". */
function describeDuration(milliseconds: number): string {
  const seconds = Math.max(1, Math.ceil(milliseconds / 1000));
  const minutes = Math.ceil(seconds / 60);
  const [count, unit] =
    seconds <= 60
      ? [seconds, 'second']
      : minutes <= 60
        ? [minutes, 'minute']
        : [Math.ceil(minutes / 60), 'hour'];
  return `${count} ${unit}${count === 1 ? '' : 's'}`;
}
