# Avelpush PaaS Test App

Small Vite + React app for testing a PaaS deployment.

## Local development

```bash
npm install
npm run dev
```

## Production run with Node

```bash
npm run build
npm start
```

## Production run with Flask

```bash
npm run build
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python3 app.py
```

For PaaS platforms that understand a `Procfile`, the Flask backend can run with:

```bash
web: gunicorn app:app --bind 0.0.0.0:$PORT
```

Both production backends listen on `PORT`, serve the React build, and expose:

- `GET /health`
- `GET /api/status`

Set `VITE_APP_VERSION` during build if you want the UI to show a release identifier.
