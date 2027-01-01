```bash
yarn run v1.22.22
$ ng test --no-watch
❯ Building...
✔ Building...
Application bundle generation complete. [3.676 seconds] - 2027-01-01T03:10:53.856Z


 RUN  v5.1.2 /home/kushal/src/angular/coloradoquiz

 ✓ |coloradoquiz| src/app/app.routes.spec.ts (2 tests) 1036ms
   ✓ routes (2)
     ✓ sends /home to the home page 826ms
 ✓ |coloradoquiz| src/app/app.component.spec.ts (4 tests) 99ms
 ✓ |coloradoquiz| src/app/home/home.component.spec.ts (1 test) 73ms
 ✓ |coloradoquiz| src/app/news/news.component.spec.ts (2 tests) 465ms
   ✓ NewsComponent (2)
     ✓ shows the top stories by default 387ms
 ✓ |coloradoquiz| src/app/menu/menu.component.spec.ts (1 test) 42ms
 ✓ |coloradoquiz| src/app/ipinfo.service.spec.ts (4 tests) 33ms
 ✓ |coloradoquiz| src/app/loading.service.spec.ts (4 tests) 21ms
 ✓ |coloradoquiz| src/app/prompt-update.service.spec.ts (3 tests) 36ms
 ✓ |coloradoquiz| src/app/key-industries/key-industries.component.spec.ts (1 test) 35ms
 ✓ |coloradoquiz| src/app/honeynut-cheerios.service.spec.ts (2 tests) 11ms
 ✓ |coloradoquiz| src/app/quiz.service.spec.ts (1 test) 19ms
 ✓ |coloradoquiz| src/app/loading-interceptor.spec.ts (3 tests) 15ms
 ✓ |coloradoquiz| src/app/loading/loading.component.spec.ts (1 test) 8ms
 ✓ |coloradoquiz| src/app/playground/playground.component.spec.ts (1 test) 8ms
 ✓ |coloradoquiz| src/app/news.service.spec.ts (1 test) 23ms
 ✓ |coloradoquiz| src/app/handle-unrecoverable-state.service.spec.ts (1 test) 5ms
 ✓ |coloradoquiz| src/app/quiz/quiz.component.spec.ts (11 tests) 892ms
   ✓ QuizComponent (11)
     ✓ loads the routed quiz, sets the page title and reports the visit once 481ms

 Test Files  17 passed (17)
      Tests  43 passed (43)
   Start at  22:10:54
   Duration  4.07s (environment 73%, tests 11%, import 8%, setup 6%, transform 2%)

Done in 9.08s.
```
