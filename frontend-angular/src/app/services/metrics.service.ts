import { Injectable } from '@angular/core';
import { onCLS, onFCP, onFID, onINP, onLCP, onTTFB, type Metric } from 'web-vitals';

@Injectable({ providedIn: 'root' })
export class MetricsService {
  private initialized = false;
  private readonly metricsUrl = `${this.resolveBaseUrl()}/api/metrics/client`;

  init(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;

    const report = (metric: Metric) => {
      const payload = {
        app: 'angular-frontend',
        name: metric.name,
        rating: metric.rating,
        value: metric.value,
      };

      if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
        navigator.sendBeacon(
          this.metricsUrl,
          new Blob([JSON.stringify(payload)], { type: 'application/json' })
        );
      } else if (typeof fetch !== 'undefined') {
        fetch(this.metricsUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => undefined);
      }
    };

    onCLS(report);
    onFCP(report);
    onFID(report);
    onINP(report);
    onLCP(report);
    onTTFB(report);
  }

  private resolveBaseUrl(): string {
    const globalBase = (globalThis as { API_BASE_URL?: string }).API_BASE_URL;
    if (globalBase) {
      return globalBase;
    }

    if (typeof window !== 'undefined') {
      const explicit = (window as { __env?: { API_BASE_URL?: string } }).__env?.API_BASE_URL;
      if (explicit) {
        return explicit;
      }

      const { protocol, hostname } = window.location;
      const apiPort = (window as { __env?: { API_PORT?: string } }).__env?.API_PORT || '4000';
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return `${protocol}//${hostname}:${apiPort}`;
      }

      return `${protocol}//${hostname}${apiPort ? `:${apiPort}` : ''}`;
    }

    return 'http://localhost:4000';
  }
}
