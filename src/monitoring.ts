import { Metrics } from '@newrelic/browser-agent/features/metrics';
import { PageViewEvent } from '@newrelic/browser-agent/features/page_view_event';
import { PageViewTiming } from '@newrelic/browser-agent/features/page_view_timing';
import { Agent } from '@newrelic/browser-agent/loaders/agent';

/**
 * New Relic page-view and timing monitoring: the same features as the "lite"
 * snippet that used to be pasted into index.html. Loaded after the app starts.
 */
new Agent({
  init: { privacy: { cookies_enabled: true } },
  info: {
    beacon: 'bam.eu01.nr-data.net',
    errorBeacon: 'bam.eu01.nr-data.net',
    licenseKey: 'NRJS-ebf7a1d106e9bac9e5d',
    applicationID: '180761301',
    sa: 1,
  },
  loader_config: {
    accountID: '3143003',
    trustKey: '3143003',
    agentID: '180761301',
    licenseKey: 'NRJS-ebf7a1d106e9bac9e5d',
    applicationID: '180761301',
  },
  features: [Metrics, PageViewEvent, PageViewTiming],
});
