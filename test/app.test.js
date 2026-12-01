
const test = require('node:test')
const assert = require('node:assert/strict')
const request = require('supertest')
const app = require('../index')

test('GET / should return the homepage', async () => {
  const response = await request(app).get('/')

  assert.equal(response.status, 200)
  assert.match(response.text, /Deployment Successful/)
  assert.match(response.text, /CI\/CD PIPELINE/)
})

test('GET /health should return application health status', async () => {
  const response = await request(app).get('/health')

  assert.equal(response.status, 200)
  assert.deepEqual(response.body, {
    status: 'success',
    message: 'Application is healthy'
  })
})
