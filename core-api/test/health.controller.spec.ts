import { Test } from '@nestjs/testing';
import { HealthController } from '../src/health.controller';
import { PrismaService } from '../src/prisma/prisma.service';

describe('HealthController (core-api)', () => {
  it('retorna ok quando DB responde', async () => {
    const prisma = { $queryRaw: jest.fn().mockResolvedValue([1]) } as any;
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: PrismaService, useValue: prisma }],
    }).compile();
    const ctrl = moduleRef.get(HealthController);
    const res = await ctrl.check();
    expect(res).toEqual({ ok: true, db: 'up' });
  });
});
