import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VehiclesService {
  constructor(private prisma: PrismaService) {}

  async upsertProjection(payload: {
    id: string;
    brand: string;
    model: string;
    year: number;
    color: string;
    priceCents: number;
    isForSale: boolean;
  }) {
    await this.prisma.vehicleProjection.upsert({
      where: { id: payload.id },
      update: {
        brand: payload.brand,
        model: payload.model,
        year: payload.year,
        color: payload.color,
        priceCents: payload.priceCents,
        isForSale: payload.isForSale,
      },
      create: {
        id: payload.id,
        brand: payload.brand,
        model: payload.model,
        year: payload.year,
        color: payload.color,
        priceCents: payload.priceCents,
        isForSale: payload.isForSale,
      },
    });
  }

  async listVehicles({ isForSale = true }: { isForSale?: boolean }) {
    return this.prisma.vehicleProjection.findMany({
      where: { isForSale },
      orderBy: { priceCents: 'asc' },
    });
  }

  async listSold() {
    return this.prisma.sale.findMany({
      where: { paymentStatus: 'PAID' },
      orderBy: { amountCents: 'asc' },
      include: { vehicle: true },
    });
  }
}
