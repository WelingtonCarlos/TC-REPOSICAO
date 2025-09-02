import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Vehicles (Core API)', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('should create and update a vehicle', async () => {
    const createRes = await request(app.getHttpServer())
      .post('/api/vehicles')
      .send({
        brand: 'Ford',
        model: 'Fiesta',
        year: 2016,
        color: 'Azul',
        priceCents: 2500000,
        status: 'ACTIVE',
      })
      .expect(201);
    const id = createRes.body.id;
    expect(id).toBeDefined();

    await request(app.getHttpServer())
      .put(`/api/vehicles/${id}`)
      .send({ color: 'Vermelho' })
      .expect(200);
  });
});
