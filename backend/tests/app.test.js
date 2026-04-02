const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

beforeAll(async () => {
  // Sync db in memory or configure test db if necessary
  // await sequelize.sync({ force: true });
});

afterAll(async () => {
  // Close database connection
  await sequelize.close();
});

describe('App & Global Middleware', () => {
  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/v1/unknown-route');
    // Express returns 404 HTML by default if not handled, 
    // but the status code should be 404
    expect(res.statusCode).toEqual(404);
  });
  
  // Here you can add more integration tests for your routes
  // e.g., POST /v1/user, GET /v1/category/search, etc.
});
