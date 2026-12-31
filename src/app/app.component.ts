import { Component, computed, DOCUMENT, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HandleUnrecoverableStateService } from './handle-unrecoverable-state.service';
import { IpinfoService } from './ipinfo.service';
import { LoadingComponent } from './loading/loading.component';
import { PromptUpdateService } from './prompt-update.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly document = inject(DOCUMENT);
  private readonly updateReady = inject(PromptUpdateService).updateReady;
  private readonly unrecoverable = inject(HandleUnrecoverableStateService).unrecoverable;

  protected readonly updateMessage = computed(() => {
    if (this.unrecoverable()) {
      return 'Something went wrong and this page needs to be reloaded.';
    }
    return this.updateReady() ? 'A new version of Colorado Quiz is ready.' : null;
  });

  constructor() {
    inject(IpinfoService).ensureCached();
  }

  protected reload(): void {
    this.document.location.reload();
  }
}
