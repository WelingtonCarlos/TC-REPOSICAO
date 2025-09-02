import { Test } from '@nestjs/testing';
import { PaymentsController } from '../src/payments/payments.controller';
import { PrismaService } from '../src/prisma/prisma.service';

describe('PaymentsController (sales)', () => {
  const prisma = {
    sale: { findUnique: jest.fn(), update: jest.fn() },
    vehicleProjection: { update: jest.fn() },
    $transaction: jest.fn((ops: any[]) => Promise.all(ops.map((op) => op))),
  } as any;

  it('ignora quando não encontra sale (idempotência)', async () => {
    prisma.sale.findUnique.mockResolvedValue(null);
    const moduleRef = await Test.createTestingModule({
      controllers: [PaymentsController],
      providers: [{ provide: PrismaService, useValue: prisma }],
    }).compile();
    const ctrl = moduleRef.get(PaymentsController);
    const res = await ctrl.webhook({ payment_code: 'x', status: 'PAID' } as any);
    expect(res).toEqual({ ok: true });
  });

  it('marca como PAID e retira da venda', async () => {
    prisma.sale.findUnique.mockResolvedValue({ paymentCode:'abc', vehicleId:'v1' });
    prisma.sale.update.mockResolvedValue({});
    prisma.vehicleProjection.update.mockResolvedValue({});
    const moduleRef = await Test.createTestingModule({
      controllers: [PaymentsController],
      providers: [{ provide: PrismaService, useValue: prisma }],
    }).compile();
    const ctrl = moduleRef.get(PaymentsController);
    const res = await ctrl.webhook({ payment_code: 'abc', status: 'PAID' } as any);
    expect(prisma.sale.update).toHaveBeenCalled();
    expect(prisma.vehicleProjection.update).toHaveBeenCalledWith({ where: { id: 'v1' }, data: { isForSale: false } });
    expect(res).toEqual({ ok: true });
  });
});
