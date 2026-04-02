const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('User Controller Tests', () => {
  let userId;
  let userToken;

  it('1. POST /v1/user - should create a new user', async () => {
    const res = await request(app)
      .post('/v1/user')
      .send({
        firstname: 'Test',
        surname: 'User',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toEqual('test@example.com');
    userId = res.body.id;
  });

  it('2. POST /v1/user/token - should return an auth token', async () => {
    const res = await request(app)
      .post('/v1/user/token')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    userToken = res.body.token;
  });

  it('3. GET /v1/user/:id - should get the user details without password', async () => {
    const res = await request(app)
      .get(`/v1/user/${userId}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('firstname', 'Test');
    expect(res.body).not.toHaveProperty('password');
  });

  it('4. PUT /v1/user/:id - should update the user requiring auth token', async () => {
    // Failing without token
    let res = await request(app).put(`/v1/user/${userId}`).send({ firstname: 'Updated' });
    expect(res.statusCode).toEqual(400); // Because token wasn't provided or 401 depending on middleware behavior

    // Success with token
    res = await request(app)
      .put(`/v1/user/${userId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ firstname: 'Updated' });

    expect(res.statusCode).toEqual(204);
  });

  it('5. DELETE /v1/user/:id - should delete the user requiring auth token', async () => {
    const res = await request(app)
      .delete(`/v1/user/${userId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toEqual(204);
  });
});
