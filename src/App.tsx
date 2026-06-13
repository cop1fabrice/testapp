import { useEffect, useState } from 'react';
import { Activity, CheckCircle2, Cloud, Copy, GitBranch, RefreshCw, Server } from 'lucide-react';

type StatusResponse = {
  ok: boolean;
  app: string;
  environment: string;
  uptime: number;
  timestamp: string;
  version: string;
  backend?: string;
  nodeVersion?: string;
  pythonVersion?: string;
};

const fallbackStatus: StatusResponse = {
  ok: true,
  app: 'avelpush-paas-test',
  environment: import.meta.env.MODE,
  uptime: Math.floor(performance.now() / 1000),
  timestamp: new Date().toISOString(),
  version: import.meta.env.VITE_APP_VERSION || 'local',
};

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  if (minutes < 1) {
    return `${remainingSeconds}s`;
  }

  return `${minutes}m ${remainingSeconds}s`;
}

export default function App() {
  const [status, setStatus] = useState<StatusResponse>(fallbackStatus);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadStatus = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/status');
      if (!response.ok) {
        throw new Error(`Status request failed: ${response.status}`);
      }
      setStatus(await response.json());
    } catch {
      setStatus({
        ...fallbackStatus,
        uptime: Math.floor(performance.now() / 1000),
        timestamp: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
    const timer = window.setInterval(loadStatus, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const copyStatus = async () => {
    await navigator.clipboard.writeText(JSON.stringify(status, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main className="app-shell">
      <section className="workspace">
        <header className="hero">
          <div>
            <p className="eyebrow">PaaS smoke test</p>
            <h1>Avelpush deploy check</h1>
            <p className="summary">A tiny React app for validating builds, static asset delivery, runtime environment, and health checks.</p>
          </div>

          <div className="health-badge">
            <CheckCircle2 size={20} />
            Live
          </div>
        </header>

        <section className="status-grid" aria-label="Deployment status">
          <article className="metric">
            <Cloud size={22} />
            <span>Environment</span>
            <strong>{status.environment}</strong>
          </article>
          <article className="metric">
            <Activity size={22} />
            <span>Uptime</span>
            <strong>{formatDuration(status.uptime)}</strong>
          </article>
          <article className="metric">
            <GitBranch size={22} />
            <span>Version</span>
            <strong>{status.version}</strong>
          </article>
          <article className="metric">
            <Server size={22} />
            <span>Runtime</span>
            <strong>{status.nodeVersion || status.pythonVersion || 'browser'}</strong>
          </article>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Runtime payload</h2>
              <p>Returned by <code>/api/status</code>; falls back to browser data during local static previews.</p>
            </div>
            <div className="button-row">
              <button type="button" className="icon-button" onClick={loadStatus} aria-label="Refresh status">
                <RefreshCw className={loading ? 'spin' : ''} size={18} />
              </button>
              <button type="button" className="icon-button" onClick={copyStatus} aria-label="Copy status JSON">
                {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </div>
          <pre className="json-output">{JSON.stringify(status, null, 2)}</pre>
        </section>
      </section>
    </main>
  );
}
