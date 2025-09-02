import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Sales endpoints (Sales Service)', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('should return vehicles for sale', async () => {
    const res = await request(app.getHttpServer()).get('/api/vehicles');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should reject invalid CPF on sale', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/sales')
      .send({ vehicleId: 'non-existent', buyerCpf: '11111111111' });
    expect(res.status).toBeGreaterThanOrEqual(400);
  });

  it('should accept webhook with unknown payment_code idempotently', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/payments/webhook')
      .send({ payment_code: 'fake-code', status: 'PAID' });
    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
  });
});
