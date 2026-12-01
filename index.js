
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>DevOps Deployment</title>
      <style>
        * { box-sizing: border-box; }

        body {
          margin: 0;
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 24px;
          font-family: Arial, sans-serif;
          color: #e8edf7;
          background: #0b1120;
        }

        .card {
          width: 100%;
          max-width: 650px;
          padding: 32px;
          border: 1px solid #26334a;
          border-radius: 18px;
          background: #121c2e;
          box-shadow: 0 20px 60px #0005;
        }

        .top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #9eacc3;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .live {
          color: #4ade80;
          background: #123626;
          padding: 7px 12px;
          border-radius: 20px;
          letter-spacing: 0;
        }

        h1 {
          margin: 30px 0 10px;
          font-size: clamp(27px, 6vw, 38px);
        }

        .subtitle {
          color: #9eacc3;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        h2 {
          font-size: 13px;
          color: #9eacc3;
          letter-spacing: 1.5px;
          margin-bottom: 20px;
        }

        .pipeline {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          text-align: center;
        }

        .step {
          padding: 16px 5px;
          border: 1px solid #293952;
          border-radius: 12px;
          background: #18263b;
        }

        .emoji {
          font-size: 27px;
          margin-bottom: 10px;
        }

        .step p {
          margin: 0;
          font-size: 12px;
          font-weight: bold;
        }

        .details {
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid #293952;
          display: flex;
          justify-content: space-between;
          color: #9eacc3;
          font-size: 13px;
        }

        .details strong { color: #e8edf7; }

        footer {
          text-align: center;
          color: #71819a;
          font-size: 11px;
          margin-top: 30px;
        }

        @media (max-width: 430px) {
          .card { padding: 22px 16px; }
          .pipeline { gap: 6px; }
          .step { padding: 13px 2px; }
          .step p { font-size: 10px; }
          .emoji { font-size: 23px; }
        }
      </style>
    </head>
    <body>
      <main class="card">
        <div class="top">
          <span>DEVOPS DEPLOYMENT</span>
          <span class="live">🔴 LIVE</span>
        </div>

        <h1>Deployment Successful 🚀</h1>
        <p class="subtitle">
          Code delivered. Image deployed. Application running.
        </p>

        <h2>CI/CD PIPELINE</h2>

        <section class="pipeline">
          <div class="step">
            <div class="emoji">🛠️</div>
            <p>GitHub</p>
          </div>
          <div class="step">
            <div class="emoji">⚙️</div>
            <p>Actions</p>
          </div>
          <div class="step">
            <div class="emoji">🐳</div>
            <p>Docker Hub</p>
          </div>
          <div class="step">
            <div class="emoji">☁️</div>
            <p>AWS EC2</p>
          </div>
        </section>

        <div class="details">
          <span>Application</span>
          <strong>Node.js + Express</strong>
        </div>

        <div class="details" style="margin-top:12px; padding-top:0; border:0">
          <span>Container Port</span>
          <strong>3000</strong>
        </div>

        <footer>Built with Node.js · Deployed with GitHub Actions</footer>
      </main>
    </body>
    </html>
  `)
})

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Application is healthy'
  })
})

if (require.main === module) {
  app.listen(port, '0.0.0.0', () => {
    console.log(`App running on port ${port}`)
  })
}

module.exports = app
