import { Test } from '@nestjs/testing';
import { SalesService } from '../src/sales/sales.service';
import { PrismaService } from '../src/prisma/prisma.service';
import { v4 as uuidv4 } from 'uuid';

jest.mock('uuid', () => ({ v4: () => 'uuid-mock' }));

describe('SalesService (sales)', () => {
  let service: SalesService;
  const tx = {
    vehicleProjection: { findUnique: jest.fn() },
    sale: { findFirst: jest.fn(), create: jest.fn() },
  };
  const prisma = {
    $transaction: (fn: any) => fn(tx),
  } as any;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        SalesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = moduleRef.get(SalesService);
  });

  it('deve recusar CPF inválido', async () => {
    await expect(service.create({ vehicleId:'v1', buyerCpf:'00000000000' } as any)).rejects.toThrow('Invalid CPF');
  });

  it('deve criar venda quando veículo disponível e sem vendas abertas', async () => {
    tx.vehicleProjection.findUnique.mockResolvedValue({ id:'v1', isForSale:true, priceCents:500 });
    tx.sale.findFirst.mockResolvedValue(null);
    tx.sale.create.mockResolvedValue({ id:'s1' });
    const res = await service.create({ vehicleId:'v1', buyerCpf:'12345678909' } as any);
    expect(res).toEqual({ paymentCode: 'uuid-mock', saleId: 's1' });
  });
});
