# Avelpush PaaS Test App

Small Vite + React app for testing a PaaS deployment.

## Local development

```bash
npm install
npm run dev
```

## Production run

```bash
npm run build
npm start
```

The production server listens on `PORT`, serves the React build, and exposes:

- `GET /health`
- `GET /api/status`

Set `VITE_APP_VERSION` during build if you want the UI to show a release identifier.
