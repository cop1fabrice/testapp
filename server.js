import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 3000);
const startedAt = Date.now();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, 'dist');

function getStatus() {
  return {
    ok: true,
    app: 'avelpush-paas-test',
    environment: process.env.NODE_ENV || 'production',
    uptime: Math.floor((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
    version: process.env.VITE_APP_VERSION || process.env.npm_package_version || 'local',
    nodeVersion: process.version,
  };
}

app.get('/health', (_request, response) => {
  response.status(200).json({ ok: true });
});

app.get('/api/status', (_request, response) => {
  response.json(getStatus());
});

app.use(express.static(distPath));

app.use((_request, response) => {
  response.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Avelpush PaaS test app listening on port ${port}`);
});
