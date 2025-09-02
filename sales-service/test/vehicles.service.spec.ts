import { Test } from '@nestjs/testing';
import { VehiclesService } from '../src/vehicles/vehicles.service';
import { PrismaService } from '../src/prisma/prisma.service';

describe('VehiclesService (sales)', () => {
  let service: VehiclesService;
  const prisma = {
    vehicleProjection: {
      upsert: jest.fn(),
      findMany: jest.fn(),
    },
    sale: {
      findMany: jest.fn(),
    },
  } as any;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        VehiclesService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = moduleRef.get(VehiclesService);
  });

  it('upsertProjection deve chamar prisma.upsert', async () => {
    prisma.vehicleProjection.upsert.mockResolvedValue({ id: 'v1' });
    await service.upsertProjection({ id:'v1', brand:'VW', model:'Gol', year:2018, color:'Prata', priceCents:100, isForSale:true });
    expect(prisma.vehicleProjection.upsert).toHaveBeenCalled();
  });

  it('listVehicles deve ordenar por priceCents asc', async () => {
    prisma.vehicleProjection.findMany.mockResolvedValue([{ id: 'a' }, { id: 'b' }]);
    const res = await service.listVehicles({ isForSale: true });
    expect(res).toHaveLength(2);
    expect(prisma.vehicleProjection.findMany).toHaveBeenCalledWith({ where: { isForSale: true }, orderBy: { priceCents: 'asc' } });
  });

  it('listSold deve retornar vendas pagas ordenadas', async () => {
    prisma.sale.findMany.mockResolvedValue([]);
    await service.listSold();
    expect(prisma.sale.findMany).toHaveBeenCalledWith({
      where: { paymentStatus: 'PAID' },
      orderBy: { amountCents: 'asc' },
      include: { vehicle: true },
    });
  });
});
