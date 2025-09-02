import { Test } from '@nestjs/testing';
import { VehiclesService } from '../src/vehicles/vehicles.service';
import { PrismaService } from '../src/prisma/prisma.service';
import { HttpModule, HttpService } from '@nestjs/axios';

describe('VehiclesService (core-api)', () => {
  let service: VehiclesService;
  const prisma = {
    vehicle: {
      create: jest.fn(),
      update: jest.fn(),
    },
  } as any;

  const http = { axiosRef: { post: jest.fn().mockResolvedValue({ data: { ok: true } }) } } as any;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [HttpModule],
      providers: [
        VehiclesService,
        { provide: PrismaService, useValue: prisma },
        { provide: HttpService, useValue: http },
      ],
    }).compile();

    service = moduleRef.get(VehiclesService);
  });

  it('create() deve criar no core e sincronizar no sales', async () => {
    prisma.vehicle.create.mockResolvedValue({
      id: 'v1', brand: 'VW', model: 'Gol', year: 2018, color: 'Prata', priceCents: 100, status: 'ACTIVE',
    });
    await service.create({ brand: 'VW', model: 'Gol', year: 2018, color: 'Prata', priceCents: 100, status: 'ACTIVE' } as any);
    expect(prisma.vehicle.create).toHaveBeenCalled();
    expect(http.axiosRef.post).toHaveBeenCalledWith(
      expect.stringMatching(/sales-sync\/vehicles/),
      expect.objectContaining({ id: 'v1', isForSale: true }),
      expect.any(Object),
    );
  });

  it('update() deve atualizar e sincronizar', async () => {
    prisma.vehicle.update.mockResolvedValue({
      id: 'v1', brand: 'VW', model: 'Gol', year: 2018, color: 'Preto', priceCents: 200, status: 'INACTIVE',
    });
    await service.update('v1', { color: 'Preto', status: 'INACTIVE' } as any);
    expect(prisma.vehicle.update).toHaveBeenCalledWith({ where: { id: 'v1' }, data: { color: 'Preto', status: 'INACTIVE' } });
    expect(http.axiosRef.post).toHaveBeenCalledWith(
      expect.stringMatching(/sales-sync\/vehicles/),
      expect.objectContaining({ id: 'v1', isForSale: false }),
      expect.any(Object),
    );
  });
});
