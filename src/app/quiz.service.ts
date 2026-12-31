import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Service } from '@angular/core';
import { Quiz } from './quiz';

@Service()
export class QuizService {
  /**
   * A quiz that reloads whenever `subject` changes.
   * Must be called in an injection context, such as a component field.
   */
  quiz(subject: () => string): HttpResourceRef<Quiz | undefined> {
    return httpResource<Quiz>(() => `/assets/quiz/${encodeURIComponent(subject())}.json`);
  }
}
