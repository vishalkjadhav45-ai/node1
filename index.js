
const express = require('express')

const app = express()
const port = 3000

const dashboard = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#0b1220">
  <meta name="description" content="Node1 cloud-native application deployed using CI/CD and GitOps.">
  <title>Node1 | GitOps Deployment</title>

  <style>
    * {
      box-sizing: border-box;
    }

    :root {
      --bg: #0b1220;
      --panel: #111c2e;
      --border: #26364d;
      --text: #e8eef8;
      --muted: #91a1b8;
      --blue: #60a5fa;
      --green: #4ade80;
    }

    body {
      margin: 0;
      min-height: 100vh;
      padding: 50px 20px;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--text);
      background:
        radial-gradient(ellipse at 50% 0%, #172b49 0%, transparent 55%),
        var(--bg);
    }

    .container {
      width: 100%;
      max-width: 850px;
      margin: 0 auto;
      animation: appear 0.7s ease both;
    }

    @keyframes appear {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      margin-bottom: 28px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .brand-icon {
      width: 38px;
      height: 38px;
      display: grid;
      place-items: center;
      border: 1px solid #36547b;
      border-radius: 10px;
      color: var(--blue);
      background: #172a44;
      font-size: 20px;
    }

    .status {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border: 1px solid #24533c;
      border-radius: 30px;
      background: #112b20;
      color: var(--green);
      font-size: 12px;
      font-weight: 600;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--green);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% {
        box-shadow: 0 0 0 0 #4ade8044;
      }
      50% {
        box-shadow: 0 0 0 6px #4ade8000;
      }
    }

    .hero {
      padding: 38px;
      border: 1px solid var(--border);
      border-radius: 18px;
      background: linear-gradient(145deg, #142238, #101a2b);
      box-shadow: 0 24px 70px #0003;
    }

    .eyebrow {
      color: var(--blue);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    h1 {
      margin: 17px 0 12px;
      font-size: clamp(30px, 6vw, 43px);
      letter-spacing: -1.5px;
      line-height: 1.15;
    }

    .description {
      max-width: 650px;
      margin: 0;
      color: var(--muted);
      font-size: 15px;
      line-height: 1.8;
    }

    .section {
      margin-top: 36px;
    }

    .section-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 20px;
    }

    h2 {
      margin: 0;
      font-size: 13px;
      letter-spacing: 1.5px;
      font-weight: 700;
    }

    .section-note {
      color: var(--muted);
      font-size: 11px;
    }

    .workflow {
      display: grid;
      gap: 10px;
    }

    .step {
      display: flex;
      align-items: center;
      gap: 17px;
      padding: 16px 18px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: #131f32;
      transition: border-color 0.2s ease, background 0.2s ease;
    }

    .step:hover {
      border-color: #42648d;
      background: #17263c;
    }

    .step-icon {
      flex-shrink: 0;
      width: 43px;
      height: 43px;
      display: grid;
      place-items: center;
      border: 1px solid #304967;
      border-radius: 10px;
      background: #1a2b42;
      font-size: 20px;
    }

    .step-content {
      min-width: 0;
      flex: 1;
    }

    .step-title {
      margin: 0 0 5px;
      font-size: 14px;
      font-weight: 650;
    }

    .step-description {
      margin: 0;
      color: var(--muted);
      font-size: 12px;
      line-height: 1.5;
    }

    .step-number {
      color: #647993;
      font-size: 12px;
      font-weight: 600;
    }

    .connector {
      width: 1px;
      height: 10px;
      margin-left: 39px;
      background: #36506e;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 30px;
    }

    .stat {
      padding: 19px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--panel);
    }

    .stat-value {
      margin-bottom: 7px;
      color: var(--text);
      font-size: 23px;
      font-weight: 700;
    }

    .green {
      color: var(--green);
    }

    .stat-label {
      color: var(--muted);
      font-size: 11px;
    }

    .footer {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 25px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
      color: #73849b;
      font-size: 11px;
    }

    @media (max-width: 550px) {
      body {
        padding: 25px 14px;
      }

      .hero {
        padding: 25px 19px;
      }

      .step {
        padding: 14px 12px;
        gap: 12px;
      }

      .step-icon {
        width: 38px;
        height: 38px;
      }

      .stats {
        gap: 8px;
      }

      .stat {
        padding: 14px 10px;
      }

      .stat-value {
        font-size: 19px;
      }

      .stat-label {
        font-size: 10px;
      }

      .section-note {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  </style>
</head>

<body>
  <main class="container">

    <header class="header">
      <div class="brand">
        <div class="brand-icon">⌘</div>
        <span>NODE1</span>
      </div>

      <div class="status">
        <span class="status-dot"></span>
        SYSTEM OPERATIONAL
      </div>
    </header>

    <section class="hero">
      <div class="eyebrow">Cloud Native · DevOps · GitOps</div>

      <h1>Automated Deployment Pipeline</h1>

      <p class="description">
        A Node.js application built and deployed through an automated CI/CD
        and GitOps workflow using GitHub Actions, Docker, Argo CD and
        Kubernetes. Every code update can reach the cluster without
        manually applying Kubernetes manifests.
      </p>

      <section class="section">
        <div class="section-heading">
          <h2>DEPLOYMENT WORKFLOW</h2>
          <span class="section-note">SOURCE CODE TO PRODUCTION</span>
        </div>

        <div class="workflow">

          <div class="step">
            <div class="step-icon">⌘</div>
            <div class="step-content">
              <p class="step-title">GitHub — Source Repository</p>
              <p class="step-description">Application code, version control and code changes.</p>
            </div>
            <span class="step-number">01</span>
          </div>

          <div class="connector"></div>

          <div class="step">
            <div class="step-icon">⚙</div>
            <div class="step-content">
              <p class="step-title">GitHub Actions — CI Pipeline</p>
              <p class="step-description">Dependency installation, linting, tests and Docker image build.</p>
            </div>
            <span class="step-number">02</span>
          </div>

          <div class="connector"></div>

          <div class="step">
            <div class="step-icon">🐳</div>
            <div class="step-content">
              <p class="step-title">Container Registries</p>
              <p class="step-description">Versioned Docker images pushed to Docker Hub and Amazon ECR Public.</p>
            </div>
            <span class="step-number">03</span>
          </div>

          <div class="connector"></div>

          <div class="step">
            <div class="step-icon">📦</div>
            <div class="step-content">
              <p class="step-title">GitOps Repository</p>
              <p class="step-description">GitHub Actions automatically updates the Kubernetes image tag.</p>
            </div>
            <span class="step-number">04</span>
          </div>

          <div class="connector"></div>

          <div class="step">
            <div class="step-icon">🔄</div>
            <div class="step-content">
              <p class="step-title">Argo CD — Continuous Delivery</p>
              <p class="step-description">Monitors Git and automatically synchronizes the desired cluster state.</p>
            </div>
            <span class="step-number">05</span>
          </div>

          <div class="connector"></div>

          <div class="step">
            <div class="step-icon">☸</div>
            <div class="step-content">
              <p class="step-title">Kubernetes — kOps Cluster</p>
              <p class="step-description">Runs the application using Kubernetes Deployments, Pods and Services.</p>
            </div>
            <span class="step-number">06</span>
          </div>

        </div>
      </section>

      <section class="stats">
        <div class="stat">
          <div class="stat-value green">2 / 2</div>
          <div class="stat-label">Running Replicas</div>
        </div>

        <div class="stat">
          <div class="stat-value green">200</div>
          <div class="stat-label">Health Endpoint</div>
        </div>

        <div class="stat">
          <div class="stat-value">Active</div>
          <div class="stat-label">Application Status</div>
        </div>
      </section>

      <footer class="footer">
        <span>Built with Node.js &amp; Express</span>
        <span>Docker · GitHub Actions · Argo CD · Kubernetes</span>
      </footer>
    </section>

  </main>
</body>
</html>`

app.get('/', (req, res) => {
  res.type('html').send(dashboard)
})

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Application is healthy'
  })
})

if (require.main === module) {
  app.listen(port, '0.0.0.0', () => {
    console.log('App running on port ' + port)
  })
}

module.exports = app
