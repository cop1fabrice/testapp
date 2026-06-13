from __future__ import annotations

import os
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, jsonify, send_from_directory


ROOT_DIR = Path(__file__).resolve().parent
DIST_DIR = ROOT_DIR / "dist"
STARTED_AT = time.time()

app = Flask(__name__, static_folder=str(DIST_DIR), static_url_path="")


def get_status() -> dict[str, object]:
    return {
        "ok": True,
        "app": "avelpush-paas-test",
        "backend": "flask",
        "environment": os.getenv("FLASK_ENV") or os.getenv("ENVIRONMENT") or "production",
        "uptime": int(time.time() - STARTED_AT),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "version": os.getenv("VITE_APP_VERSION") or "local",
        "pythonVersion": sys.version.split()[0],
    }


@app.get("/health")
def health():
    return jsonify({"ok": True})


@app.get("/api/status")
def status():
    return jsonify(get_status())


@app.get("/")
def index():
    return send_from_directory(DIST_DIR, "index.html")


@app.get("/<path:path>")
def spa_fallback(path: str):
    asset_path = DIST_DIR / path
    if asset_path.is_file():
        return send_from_directory(DIST_DIR, path)

    return send_from_directory(DIST_DIR, "index.html")


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="0.0.0.0", port=port)
