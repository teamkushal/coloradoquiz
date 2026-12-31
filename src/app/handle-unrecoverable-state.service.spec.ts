import { TestBed } from '@angular/core/testing';
import { SwUpdate, UnrecoverableStateEvent } from '@angular/service-worker';
import { Subject } from 'rxjs';
import { HandleUnrecoverableStateService } from './handle-unrecoverable-state.service';

describe('HandleUnrecoverableStateService', () => {
  it('flags and logs an unrecoverable state', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const unrecoverable = new Subject<UnrecoverableStateEvent>();
    TestBed.configureTestingModule({
      providers: [{ provide: SwUpdate, useValue: { unrecoverable } }],
    });
    const service = TestBed.inject(HandleUnrecoverableStateService);
    expect(service.unrecoverable()).toBe(false);

    unrecoverable.next({ type: 'UNRECOVERABLE_STATE', reason: 'Some error reason' });

    expect(service.unrecoverable()).toBe(true);
    expect(consoleError).toHaveBeenCalledWith(expect.any(String), 'Some error reason');
    consoleError.mockRestore();
  });
});
