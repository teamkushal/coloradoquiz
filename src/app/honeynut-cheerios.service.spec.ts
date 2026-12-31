import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HoneynutCheeriosService } from './honeynut-cheerios.service';
import { IpinfoService } from './ipinfo.service';

const ENDPOINT = 'https://honeynutcheerios.2w7sp317.workers.dev/';

describe('HoneynutCheeriosService', () => {
  const ipinfo = { cached: vi.fn() };
  let service: HoneynutCheeriosService;
  let backend: HttpTestingController;

  beforeEach(() => {
    ipinfo.cached.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IpinfoService, useValue: ipinfo },
      ],
    });
    service = TestBed.inject(HoneynutCheeriosService);
    backend = TestBed.inject(HttpTestingController);
  });

  it('posts the event together with the IP details', () => {
    const info = { ip: '203.0.113.1', country: 'US' };
    ipinfo.cached.mockReturnValue(info);

    service.submit('hello', '/quiz/us-history', 'https://example.com/');

    const request = backend.expectOne({ method: 'POST', url: ENDPOINT });
    expect(request.request.body).toEqual({
      ipaddress: '203.0.113.1',
      country: 'US',
      currentUrl: '/quiz/us-history',
      referringUrl: 'https://example.com/',
      data: { ipinfo: info, mydata: 'hello' },
    });
    request.flush({});
  });

  it('sends nothing until the IP details are known', () => {
    ipinfo.cached.mockReturnValue(null);
    service.submit('hello', '/', '');
    backend.expectNone(ENDPOINT);
  });
});
