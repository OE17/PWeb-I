const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

let adminToken;
let categoryId;
let productId;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  // 1) Create Admin User
  await request(app).post('/v1/user').send({
    firstname: 'Admin',
    surname: 'Prod',
    email: 'admin@prod.com',
    password: 'password',
    confirmPassword: 'password'
  });
  const tokenRes = await request(app).post('/v1/user/token').send({
    email: 'admin@prod.com',
    password: 'password'
  });
  adminToken = tokenRes.body.token;

  // 2) Create a Category for the product
  const catRes = await request(app).post('/v1/category').set('Authorization', `Bearer ${adminToken}`).send({
    name: 'Tênis',
    slug: 'tenis',
    use_in_menu: true
  });
  categoryId = catRes.body.id;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Product Controller Tests', () => {

  it('1. POST /v1/product - should create a complete product', async () => {
    const res = await request(app)
      .post('/v1/product')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        enabled: true,
        name: 'K-Swiss V8',
        slug: 'k-swiss-v8',
        use_in_menu: true,
        stock: 10,
        description: 'Lorem ipsum',
        price: 200,
        price_with_discount: 149.9,
        category_ids: [categoryId],
        images: [
          {
            type: 'image/jpeg',
            content: 'data:image/jpeg;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wQAAwAB/AL+f4R4AAAAAElFTkSuQmCC'
          }
        ],
        options: [
          {
            title: 'Tamanho',
            shape: 'square',
            values: '39,40,41'
          }
        ]
      });

    if (res.statusCode !== 201) {
      console.error(res.body);
    }
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.slug).toEqual('k-swiss-v8');
    expect(res.body).toHaveProperty('images');
    expect(res.body.images.length).toEqual(1);
    expect(res.body).toHaveProperty('options');
    expect(res.body.options.length).toEqual(1);
    expect(res.body).toHaveProperty('category_ids');
    expect(res.body.category_ids).toContain(categoryId);

    productId = res.body.id;
  });

  it('2. GET /v1/product/search - should find product by criteria', async () => {
    const res = await request(app).get('/v1/product/search?match=Swiss');

    expect(res.statusCode).toEqual(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0].id).toEqual(productId);
  });

  it('3. GET /v1/product/:id - should return single product details', async () => {
    const res = await request(app).get(`/v1/product/${productId}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.slug).toEqual('k-swiss-v8');
  });

  it('4. PUT /v1/product/:id - should update product', async () => {
    const res = await request(app)
      .put(`/v1/product/${productId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        price: 250,
        price_with_discount: 199.9,
        category_ids: [categoryId]
      });

    expect(res.statusCode).toEqual(204);
  });

  it('5. DELETE /v1/product/:id - should delete the product', async () => {
    const res = await request(app)
      .delete(`/v1/product/${productId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toEqual(204);
  });
});
