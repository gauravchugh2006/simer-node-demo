import express from 'express';
import promClient from 'prom-client';

const app = express();
const port = process.env.EXPORTER_PORT || 9125;

const register = new promClient.Registry();

promClient.collectDefaultMetrics({ register, prefix: 'custom_node_' });

const buildInfo = new promClient.Gauge({
  name: 'custom_node_build_info',
  help: 'Build and runtime information for the custom Node exporter',
  labelNames: ['version', 'node_version'],
  registers: [register],
});

buildInfo.set({
  version: process.env.EXPORTER_VERSION || 'dev',
  node_version: process.version,
}, 1);

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(port, () => {
  console.log(`Custom Node exporter listening on ${port}`);
});
