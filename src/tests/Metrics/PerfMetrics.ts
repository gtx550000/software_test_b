// utils/perf.ts
import { Page, test } from '@playwright/test';

export type PerfMetrics = {
  url: string;
  timeOrigin: number;
  startTime: number;
  domContentLoaded: number;
  loadEvent: number;
  responseStart: number;
  requestStart: number;
  firstPaint?: number;
  firstContentfulPaint?: number;
  transferSize?: number;
  encodedBodySize?: number;
  decodedBodySize?: number;
};

export async function capturePerf(page: Page, label = 'page'): Promise<PerfMetrics> {
  const raw = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const paints = performance.getEntriesByType('paint') as PerformanceEntry[];
    const fp = paints.find(p => p.name === 'first-paint')?.startTime;
    const fcp = paints.find(p => p.name === 'first-contentful-paint')?.startTime;
    return {
      url: location.href,
      timeOrigin: performance.timeOrigin,
      nav: nav && {
        startTime: nav.startTime,
        domContentLoaded: nav.domContentLoadedEventEnd,
        loadEvent: nav.loadEventEnd,
        responseStart: nav.responseStart,
        requestStart: nav.requestStart,
        transferSize: (nav as any).transferSize,
        encodedBodySize: (nav as any).encodedBodySize,
        decodedBodySize: (nav as any).decodedBodySize,
      },
      paints: { fp, fcp },
    };
  });

  if (!raw || !raw.nav) throw new Error('No PerformanceNavigationTiming');

  const metrics: PerfMetrics = {
    url: raw.url,
    timeOrigin: raw.timeOrigin,
    startTime: raw.nav.startTime,
    domContentLoaded: raw.nav.domContentLoaded,
    loadEvent: raw.nav.loadEvent,
    responseStart: raw.nav.responseStart,
    requestStart: raw.nav.requestStart,
    transferSize: raw.nav.transferSize,
    encodedBodySize: raw.nav.encodedBodySize,
    decodedBodySize: raw.nav.decodedBodySize,
    firstPaint: raw.paints.fp,
    firstContentfulPaint: raw.paints.fcp,
  };

  console.log(`[perf] ${label} -> URL: ${metrics.url}`);
  console.log(`[perf] TTFB: ${Math.round(metrics.responseStart)} ms`);
  console.log(`[perf] DCL : ${Math.round(metrics.domContentLoaded)} ms`);
  console.log(`[perf] Load: ${Math.round(metrics.loadEvent)} ms`);
  if (metrics.firstPaint !== undefined) console.log(`[perf] FP  : ${Math.round(metrics.firstPaint)} ms`);
  if (metrics.firstContentfulPaint !== undefined) console.log(`[perf] FCP : ${Math.round(metrics.firstContentfulPaint)} ms`);

  await test.info().attach(`perf-${label}.json`, {
    contentType: 'application/json',
    body: Buffer.from(JSON.stringify(metrics, null, 2)),
  });

  return metrics;
}

export async function gotoWithPerf(page: Page, url: string, label = 'page') {
  await page.goto(url, { waitUntil: 'load' });
  return capturePerf(page, label);
}
