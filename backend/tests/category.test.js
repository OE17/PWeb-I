const request = require('supertest');
const app = require('../src/app');
const { sequelize, User } = require('../src/models');

let adminToken;
let categoryId;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  // Create an admin user to get token for protected routes
  const userRes = await request(app).post('/v1/user').send({
    firstname: 'Admin',
    surname: 'Test',
    email: 'admin@cat.com',
    password: 'password',
    confirmPassword: 'password'
  });

  const tokenRes = await request(app).post('/v1/user/token').send({
    email: 'admin@cat.com',
    password: 'password'
  });
  adminToken = tokenRes.body.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Category Controller Tests', () => {

  it('1. POST /v1/category - should create a category (Auth Required)', async () => {
    const res = await request(app)
      .post('/v1/category')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Eletrônicos',
        slug: 'eletronicos',
        use_in_menu: true
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.slug).toEqual('eletronicos');
    categoryId = res.body.id;
  });

  it('2. GET /v1/category/search - should return paginated list', async () => {
    const res = await request(app)
      .get('/v1/category/search?limit=1&page=1');

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('data');
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body).toHaveProperty('total');
  });

  it('3. GET /v1/category/:id - should get category details', async () => {
    const res = await request(app)
      .get(`/v1/category/${categoryId}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Eletrônicos');
  });

  it('4. PUT /v1/category/:id - should update the category', async () => {
    const res = await request(app)
      .put(`/v1/category/${categoryId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Smartphones e Eletrônicos' });

    expect(res.statusCode).toEqual(204);
  });

  it('5. DELETE /v1/category/:id - should delete the category', async () => {
    const res = await request(app)
      .delete(`/v1/category/${categoryId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toEqual(204);
  });
});
