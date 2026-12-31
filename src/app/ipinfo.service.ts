import { HttpClient, HttpContext } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Ipinforesponse } from './ipinforesponse';
import { SHOW_LOADING } from './loading-interceptor';
import { LOCAL_STORAGE } from './local-storage';

const STORAGE_KEY = 'ipInformation';

@Service()
export class IpinfoService {
  private readonly http = inject(HttpClient);
  private readonly storage = inject(LOCAL_STORAGE);
  private readonly endpoint = 'https://ipinfo.io/json?token=61c154777637f4';

  /** The visitor's IP details from an earlier lookup, or `null` if there are none. */
  cached(): Ipinforesponse | null {
    try {
      return JSON.parse(this.storage?.getItem(STORAGE_KEY) ?? 'null') as Ipinforesponse | null;
    } catch {
      return null;
    }
  }

  /** Looks the visitor up once and remembers the answer for later visits. */
  ensureCached(): void {
    if (!this.storage || this.cached()) {
      return;
    }
    this.http
      .get<Omit<Ipinforesponse, 'lastupdated'>>(this.endpoint, {
        context: new HttpContext().set(SHOW_LOADING, false),
      })
      .subscribe({
        next: (response) => {
          const info: Ipinforesponse = { ...response, lastupdated: new Date().toISOString() };
          this.storage?.setItem(STORAGE_KEY, JSON.stringify(info));
        },
        // Ad blockers commonly block this host, so a failure here is expected.
        error: () => console.warn('IP lookup failed; continuing without it.'),
      });
  }
}
