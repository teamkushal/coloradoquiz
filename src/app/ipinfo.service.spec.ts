import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { IpinfoService } from './ipinfo.service';
import { LOCAL_STORAGE } from './local-storage';

const isIpinfo = (request: { url: string }) => request.url.startsWith('https://ipinfo.io/');

describe('IpinfoService', () => {
  function setup(storage?: null) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        ...(storage === null ? [{ provide: LOCAL_STORAGE, useValue: null }] : []),
      ],
    });
    TestBed.inject(LOCAL_STORAGE)?.clear();
    return {
      service: TestBed.inject(IpinfoService),
      backend: TestBed.inject(HttpTestingController),
    };
  }

  it('looks the visitor up once and caches the answer', () => {
    const { service, backend } = setup();
    expect(service.cached()).toBeNull();

    service.ensureCached();
    backend.expectOne(isIpinfo).flush({ ip: '203.0.113.1', country: 'US' });
    expect(service.cached()).toMatchObject({ ip: '203.0.113.1', country: 'US' });

    service.ensureCached();
    backend.expectNone(isIpinfo);
  });

  it('carries on when the lookup is blocked', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { service, backend } = setup();
    service.ensureCached();
    backend.expectOne(isIpinfo).error(new ProgressEvent('error'));
    expect(service.cached()).toBeNull();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('ignores a corrupt cache entry', () => {
    const { service } = setup();
    TestBed.inject(LOCAL_STORAGE)?.setItem('ipInformation', '{not json');
    expect(service.cached()).toBeNull();
  });

  it('does nothing when the browser blocks storage', () => {
    const { service, backend } = setup(null);
    service.ensureCached();
    backend.expectNone(isIpinfo);
    expect(service.cached()).toBeNull();
  });
});
