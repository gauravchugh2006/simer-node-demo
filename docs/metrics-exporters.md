# Custom metrics exporters

This repo includes example exporters and client instrumentation patterns to extend Prometheus metrics beyond the backend API:

## React (client Web Vitals)

The React frontend reports Web Vitals to the API endpoint at `/api/metrics/client`, which Prometheus exposes via `ccd_client_web_vitals`.

- Implementation: `frontend/src/utils/metrics.js`
- Initialized in: `frontend/src/main.jsx`

## Angular (client Web Vitals)

The Angular frontend reports Web Vitals to the same API endpoint using a dedicated service.

- Implementation: `frontend-angular/src/app/services/metrics.service.ts`
- Initialized in: `frontend-angular/src/app/app.component.ts`

## JavaScript (custom Node exporter)

A lightweight Node exporter that exposes a `/metrics` endpoint using `prom-client`.

```bash
node backend/scripts/node_exporter.js
```

## Python (custom exporter)

A simple Python exporter using `prometheus_client`.

```bash
pip install prometheus_client
python scripts/exporters/python_exporter.py
```

## Prometheus scrape configuration

Add exporters to `prometheus/targets/extra-targets.yml`, for example:

```yaml
- labels:
    env: local
  targets:
    - 'host.docker.internal:9125'
    - 'host.docker.internal:9200'
```
