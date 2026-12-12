
const express = require('express')

const app = express()

const dashboard = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Node1 | GitOps Deployment Dashboard</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: Arial, sans-serif;
      background: #0b1120;
      color: #e5e7eb;
      min-height: 100vh;
      padding: 35px 18px;
    }

    .container { max-width: 1050px; margin: auto; }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
      margin-bottom: 30px;
    }

    .brand { font-size: 22px; font-weight: 700; }
    .brand span { color: #38bdf8; }

    .status {
      color: #4ade80;
      background: #123323;
      border: 1px solid #166534;
      padding: 9px 14px;
      border-radius: 20px;
      font-size: 13px;
    }

    .hero {
      background: linear-gradient(135deg, #172554, #111827);
      border: 1px solid #263b65;
      border-radius: 16px;
      padding: 32px;
      margin-bottom: 22px;
    }

    .eyebrow {
      color: #38bdf8;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: 2px;
      margin-bottom: 13px;
    }

    h1 { font-size: clamp(28px, 5vw, 42px); margin-bottom: 12px; }
    .hero p { color: #b6c2d1; line-height: 1.7; }

    .success {
      display: inline-block;
      margin-top: 22px;
      color: #4ade80;
      font-weight: bold;
      font-size: 14px;
    }

    .section-title {
      font-size: 19px;
      margin: 30px 0 16px;
    }

    .pipeline {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 13px;
    }

    .step, .card {
      background: #111827;
      border: 1px solid #273449;
      border-radius: 12px;
      padding: 19px;
    }

    .step-number {
      color: #38bdf8;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 12px;
    }

    .step h3 { font-size: 15px; margin-bottom: 8px; }
    .step p, .card p { color: #94a3b8; font-size: 13px; line-height: 1.6; }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 13px;
    }

    .card h3 { font-size: 14px; margin-bottom: 12px; color: #cbd5e1; }

    .metric {
      color: #4ade80;
      font-size: 27px;
      font-weight: bold;
      margin-bottom: 7px;
    }

    .info {
      margin-top: 22px;
      background: #111827;
      border: 1px solid #273449;
      border-radius: 12px;
      padding: 20px;
    }

    .info p { color: #94a3b8; font-size: 13px; line-height: 1.9; }
    .info strong { color: #e5e7eb; }

    .footer {
      text-align: center;
      color: #64748b;
      font-size: 12px;
      margin-top: 35px;
    }

    @media (max-width: 600px) {
      body { padding: 22px 13px; }
      .hero { padding: 23px; }
    }
  </style>
</head>

<body>
  <main class="container">

    <header class="header">
      <div class="brand">NODE<span>1</span> / GITOPS</div>
      <div class="status">● APPLICATION RUNNING</div>
    </header>

    <section class="hero">
      <div class="eyebrow">DEVOPS CI/CD PROJECT</div>
      <h1>Deployment Successful</h1>
      <p>
        Node1 is running on a Kubernetes cluster managed by kOps.
        Application delivery is automated using GitHub Actions,
        Docker, Helm and Argo CD GitOps.
      </p>
      <div class="success">✓ Application health status: Healthy</div>
    </section>

    <h2 class="section-title">CI/CD PIPELINE</h2>

    <section class="pipeline">
      <article class="step">
        <div class="step-number">STEP 01</div>
        <h3>GitHub Repository</h3>
        <p>Developer pushes application code to the main branch.</p>
      </article>

      <article class="step">
        <div class="step-number">STEP 02</div>
        <h3>GitHub Actions</h3>
        <p>Installs dependencies, runs ESLint and executes unit tests.</p>
      </article>

      <article class="step">
        <div class="step-number">STEP 03</div>
        <h3>Docker Build & Push</h3>
        <p>Builds the production image and pushes it to Docker Hub and Amazon ECR.</p>
      </article>

      <article class="step">
        <div class="step-number">STEP 04</div>
        <h3>Helm GitOps Repository</h3>
        <p>GitHub Actions updates the image tag in node1/values.yaml.</p>
      </article>

      <article class="step">
        <div class="step-number">STEP 05</div>
        <h3>Argo CD</h3>
        <p>Monitors the Helm repository and automatically synchronizes changes.</p>
      </article>

      <article class="step">
        <div class="step-number">STEP 06</div>
        <h3>kOps Kubernetes</h3>
        <p>Kubernetes pulls the updated image and performs a rolling deployment.</p>
      </article>
    </section>

    <h2 class="section-title">DEPLOYMENT OVERVIEW</h2>

    <section class="grid">
      <article class="card">
        <h3>KUBERNETES REPLICAS</h3>
        <div class="metric">2 / 2</div>
        <p>Desired application replicas</p>
      </article>

      <article class="card">
        <h3>CONTAINER PORT</h3>
        <div class="metric">3000</div>
        <p>Node.js application port</p>
      </article>

      <article class="card">
        <h3>SERVICE NODEPORT</h3>
        <div class="metric">30080</div>
        <p>Kubernetes application access port</p>
      </article>

      <article class="card">
        <h3>DEPLOYMENT STATUS</h3>
        <div class="metric">ACTIVE</div>
        <p>Application served by Kubernetes</p>
      </article>
    </section>

    <section class="info">
      <h3 style="margin-bottom: 12px;">PROJECT TECHNOLOGIES</h3>
      <p>
        <strong>Application:</strong> Node.js + Express<br>
        <strong>CI/CD:</strong> GitHub Actions<br>
        <strong>Containerization:</strong> Docker<br>
        <strong>Image Registries:</strong> Docker Hub + Amazon ECR Public<br>
        <strong>Deployment Configuration:</strong> Helm<br>
        <strong>GitOps Controller:</strong> Argo CD<br>
        <strong>Infrastructure:</strong> AWS + kOps + Kubernetes
      </p>
    </section>

    <footer class="footer">
      NODE1 GITOPS PROJECT · AUTOMATED CI/CD · KUBERNETES
    </footer>

  </main>
</body>
</html>
`

app.get('/', (req, res) => {
  res.type('html').send(dashboard)
})

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Application is healthy'
  })
})

module.exports = app

if (require.main === module) {
  app.listen(3000, '0.0.0.0', () => {
    console.log('Application running on port 3000')
  })
}
