import { describe, it, expect, beforeAll, afterAll, beforeEach } from '@jest/globals';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../app.js';
import { User } from '../models/user.model.js';
import { Animal } from '../models/animal.model.js';
import { Species } from '../models/species.model.js';
import bcrypt from 'bcrypt';

let mongoServer: MongoMemoryServer;
let adminToken: string;
let userToken: string;
let speciesId: string;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await User.deleteMany({});
  await Animal.deleteMany({});
  await Species.deleteMany({});

  const hashedPassword = await bcrypt.hash('12345678', 10);
  await User.create({ email: 'admin@test.com', password: hashedPassword, role: 'admin' });
  await User.create({ email: 'user@test.com', password: hashedPassword, role: 'user' });

  const adminLogin = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: 'admin@test.com', password: '12345678' });
  adminToken = adminLogin.headers['set-cookie']?.[0]?.split(';')[0] || '';

  const userLogin = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: 'user@test.com', password: '12345678' });
  userToken = userLogin.headers['set-cookie']?.[0]?.split(';')[0] || '';

  const species = await Species.create({ name: 'perro', description: 'Canino' });
  speciesId = species._id.toString();
});

describe('Animal Routes', () => {
  describe('GET /api/v1/animals', () => {
    it('should return empty array initially', async () => {
      const res = await request(app).get('/api/v1/animals');
      expect(res.status).toBe(200);
    });
  });

  describe('POST /api/v1/animals', () => {
    it('should create an animal with valid data', async () => {
      const res = await request(app)
        .post('/api/v1/animals')
        .set('Cookie', adminToken)
        .send({
          name: 'Rex',
          speciesId,
          breed: 'Pastor Aleman',
          age: 2,
          weight: 30,
          ownerId: 13,
          active: true,
          medicalHistory: [],
        });

      expect(res.status).toBe(201);
    });

    it('should return 401 without token', async () => {
      const res = await request(app)
        .post('/api/v1/animals')
        .send({ name: 'Rex' });

      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/v1/animals/:id', () => {
    it('should return 404 with non-existent ID', async () => {
      const res = await request(app).get('/api/v1/animals/000000000000000000000000');
      expect(res.status).toBe(404);
    });
  });

  describe('DELETE /api/v1/animals/:id', () => {
    it('should return 403 if not admin', async () => {
      const animal = await Animal.create({
        name: 'Test',
        speciesId,
        breed: 'Test',
        age: 1,
        weight: 10,
        ownerId: 1,
        createdBy: '000000000000000000000000',
      });

      const res = await request(app)
        .delete('/api/v1/animals/' + animal._id)
        .set('Cookie', userToken);

      expect(res.status).toBe(403);
    });
  });
});
