import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { HoneynutCheeriosService } from '../honeynut-cheerios.service';
import { Quiz } from '../quiz';
import { QuizComponent } from './quiz.component';

const MOCK_QUIZ: Quiz = {
  title: 'Test Quiz',
  description: 'A quiz used in unit tests',
  questions: [
    {
      id: 1,
      question: 'First question',
      options: [
        { label: 'A', text: 'right', correct: true },
        { label: 'B', text: 'wrong', correct: false },
      ],
    },
    {
      id: 2,
      question: 'Second question',
      options: [
        { label: 'A', text: 'wrong', correct: false },
        { label: 'B', text: 'right', correct: true, more: 'Here is why.' },
      ],
    },
  ],
};

const [first, second] = MOCK_QUIZ.questions;

describe('QuizComponent', () => {
  const snackBar = { open: vi.fn() };
  const telemetry = { submit: vi.fn() };
  let backend: HttpTestingController;
  let fixture: ComponentFixture<QuizComponent>;

  beforeEach(() => {
    snackBar.open.mockReset();
    telemetry.submit.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: HoneynutCheeriosService, useValue: telemetry },
        { provide: MatSnackBar, useValue: snackBar },
      ],
    });
    backend = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(QuizComponent);
  });

  afterEach(() => vi.useRealTimers());

  async function open(subject: string | undefined, quiz: Quiz = MOCK_QUIZ): Promise<QuizComponent> {
    fixture.componentRef.setInput('title', subject);
    fixture.detectChanges();
    backend.expectOne(`/assets/quiz/${subject ?? 'us-history'}.json`).flush(quiz);
    await fixture.whenStable();
    return fixture.componentInstance;
  }

  function text(): string {
    return (fixture.nativeElement as HTMLElement).textContent ?? '';
  }

  it('loads the routed quiz, sets the page title and reports the visit once', async () => {
    await open('us-civics');
    expect(text()).toContain('TEST QUIZ');
    expect(TestBed.inject(Title).getTitle()).toBe('Test Quiz');
    expect(telemetry.submit).toHaveBeenCalledTimes(1);
    expect(telemetry.submit.mock.calls[0][0]).toBe('arrived at page us-civics');
  });

  it('falls back to US history when the route names no quiz', async () => {
    await open(undefined);
    expect(text()).toContain('TEST QUIZ');
    expect(telemetry.submit).not.toHaveBeenCalled();
  });

  it('shows no questions while the quiz is loading', () => {
    fixture.componentRef.setInput('title', 'us-civics');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('mat-stepper')).toBeNull();
    backend.expectOne('/assets/quiz/us-civics.json');
  });

  it('explains when a quiz cannot be loaded, and can retry', async () => {
    fixture.componentRef.setInput('title', 'nope');
    fixture.detectChanges();
    backend.expectOne('/assets/quiz/nope.json').flush('', { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();
    expect(text()).toContain('This quiz could not be loaded');

    fixture.componentInstance.quiz.reload();
    fixture.detectChanges();
    backend.expectOne('/assets/quiz/nope.json').flush(MOCK_QUIZ);
    await fixture.whenStable();
    expect(text()).toContain('TEST QUIZ');
  });

  it('scores the latest answer to each question', async () => {
    const component = await open('us-history');
    expect(component.scorePercentage()).toBe(0);

    component.answer(1, first.options[1]); // wrong
    expect(component.scorePercentage()).toBe(0);
    expect(component.answeredCorrectly(1)).toBe(false);

    component.answer(1, first.options[0]); // corrected
    expect(component.scorePercentage()).toBe(50);
    expect(component.answeredCorrectly(1)).toBe(true);

    component.answer(2, second.options[1]);
    expect(component.scorePercentage()).toBe(100);
  });

  it.each([
    [400, '1 second'],
    [59_000, '59 seconds'],
    [61_000, '2 minutes'],
    [127_000, '3 minutes'],
    [3_601_000, '2 hours'],
  ])('keeps the explanation and rounds the time after %i ms to %s', async (elapsed, expected) => {
    vi.useFakeTimers({ toFake: ['Date'] });
    const component = await open('us-history');
    component.answer(1, first.options[0]);
    vi.setSystemTime(Date.now() + elapsed);
    component.answer(2, second.options[1]);

    const [message] = snackBar.open.mock.lastCall ?? [];
    expect(message).toContain('Here is why.');
    expect(message).toContain(`completed the test in under ${expected}.`);
  });

  it('starts afresh when switching to another quiz', async () => {
    const component = await open('us-history');
    component.answer(1, first.options[0]);
    expect(component.scorePercentage()).toBe(50);

    await open('us-civics', { ...MOCK_QUIZ, title: 'Other Quiz' });
    expect(component.scorePercentage()).toBe(0);
    expect(text()).toContain('OTHER QUIZ');
    expect(telemetry.submit).toHaveBeenCalledTimes(2);
  });
});
