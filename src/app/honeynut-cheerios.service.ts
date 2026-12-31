import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { HoneynutCheeriosRequest } from './honeynut-cheerios-request';
import { IpinfoService } from './ipinfo.service';
import { SHOW_LOADING } from './loading-interceptor';

@Service()
export class HoneynutCheeriosService {
  private readonly http = inject(HttpClient);
  private readonly ipinfo = inject(IpinfoService);
  private readonly endpoint = 'https://honeynutcheerios.2w7sp317.workers.dev/';

  /** Sends a telemetry event. Skipped when the visitor's IP details are not known yet. */
  submit(mydata: string, currentUrl: string, referringUrl: string): void {
    const ipinfo = this.ipinfo.cached();
    if (!ipinfo) {
      return;
    }
    const body: HoneynutCheeriosRequest = {
      ipaddress: ipinfo.ip,
      country: ipinfo.country,
      currentUrl,
      referringUrl,
      data: { ipinfo, mydata },
    };
    this.http
      .post(this.endpoint, body, { context: new HttpContext().set(SHOW_LOADING, false) })
      .subscribe({
        error: (error) => console.error('Telemetry submission failed', error),
      });
  }
}
