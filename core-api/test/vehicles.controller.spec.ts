import { Test } from '@nestjs/testing';
import { VehiclesController } from '../src/vehicles/vehicles.controller';
import { VehiclesService } from '../src/vehicles/vehicles.service';

describe('VehiclesController (core-api)', () => {
  let controller: VehiclesController;
  const service = { create: jest.fn(), update: jest.fn() } as any;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [VehiclesController],
      providers: [{ provide: VehiclesService, useValue: service }],
    }).compile();
    controller = moduleRef.get(VehiclesController);
  });

  it('POST /vehicles deve delegar para service.create', async () => {
    await controller.create({} as any);
    expect(service.create).toHaveBeenCalled();
  });

  it('PUT /vehicles/:id deve delegar para service.update', async () => {
    await controller.update('id-123', {} as any);
    expect(service.update).toHaveBeenCalledWith('id-123', expect.any(Object));
  });
});
