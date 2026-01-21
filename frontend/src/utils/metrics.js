import { onCLS, onFCP, onFID, onINP, onLCP, onTTFB } from 'web-vitals';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

const reportMetric = (metric) => {
  const body = {
    app: 'react-frontend',
    name: metric.name,
    rating: metric.rating,
    value: metric.value,
  };

  navigator.sendBeacon(
    `${apiBaseUrl}/api/metrics/client`,
    new Blob([JSON.stringify(body)], { type: 'application/json' })
  );
};

const initWebVitals = () => {
  onCLS(reportMetric);
  onFCP(reportMetric);
  onFID(reportMetric);
  onINP(reportMetric);
  onLCP(reportMetric);
  onTTFB(reportMetric);
};

export default initWebVitals;
