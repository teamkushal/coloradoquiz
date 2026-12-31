import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { QuizService } from './quiz.service';

describe('QuizService', () => {
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  it('loads the subject and reloads when it changes', async () => {
    const subject = signal('us-history');
    const resource = TestBed.runInInjectionContext(() => TestBed.inject(QuizService).quiz(subject));

    TestBed.tick();
    backend.expectOne('/assets/quiz/us-history.json').flush({ title: 'First' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(resource.value()?.title).toBe('First');

    subject.set('us-civics');
    TestBed.tick();
    backend.expectOne('/assets/quiz/us-civics.json').flush({ title: 'Second' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(resource.value()?.title).toBe('Second');
  });
});
