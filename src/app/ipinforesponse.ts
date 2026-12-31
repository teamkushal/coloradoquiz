export interface Ipinforesponse {
  ip: string;
  hostname: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  org: string;
  postal: string;
  timezone: string;
  /** ISO timestamp of when the lookup was made. */
  lastupdated: string;
}
