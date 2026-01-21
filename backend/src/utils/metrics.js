import promClient from 'prom-client';

const register = new promClient.Registry();

promClient.collectDefaultMetrics({
  register,
  prefix: 'ccd_',
});

const httpRequestDurationSeconds = new promClient.Histogram({
  name: 'ccd_http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
  registers: [register],
});

const httpRequestsInFlight = new promClient.Gauge({
  name: 'ccd_http_requests_in_flight',
  help: 'Number of HTTP requests currently in flight',
  registers: [register],
});

const clientWebVitals = new promClient.Histogram({
  name: 'ccd_client_web_vitals',
  help: 'Frontend Web Vitals measurements reported by clients',
  labelNames: ['app', 'metric_name', 'rating'],
  buckets: [100, 300, 500, 1000, 2500, 4000, 6000, 10000],
  registers: [register],
});

const getRouteLabel = (req) => {
  if (req.route?.path) {
    return `${req.baseUrl || ''}${req.route.path}`;
  }
  return req.path || 'unknown';
};

const metricsMiddleware = (req, res, next) => {
  if (req.path === '/metrics') {
    return next();
  }

  const start = process.hrtime.bigint();
  httpRequestsInFlight.inc();

  res.on('finish', () => {
    const durationSeconds = Number(process.hrtime.bigint() - start) / 1e9;
    httpRequestDurationSeconds.observe(
      {
        method: req.method,
        route: getRouteLabel(req),
        status_code: res.statusCode,
      },
      durationSeconds
    );
    httpRequestsInFlight.dec();
  });

  next();
};

const metricsHandler = async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
};

const recordClientMetric = ({ app, name, rating, value }) => {
  if (!name || value === undefined || value === null) {
    return;
  }

  clientWebVitals.observe(
    {
      app: app || 'unknown',
      metric_name: name,
      rating: rating || 'unknown',
    },
    Number(value)
  );
};

export { metricsHandler, metricsMiddleware, recordClientMetric };
