import { Injectable } from '@nestjs/common';
import { isValidCPF } from '../lib/cpf';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class SalesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateSaleDto) {
    if (!isValidCPF(dto.buyerCpf)) throw new Error('Invalid CPF');

    // Prevent concurrent open sales for the same vehicle using a transaction
    return this.prisma.$transaction(async (tx) => {
      const vehicle = await tx.vehicleProjection.findUnique({ where: { id: dto.vehicleId } });
      if (!vehicle || !vehicle.isForSale) {
        throw new Error('Vehicle not available for sale');
      }

      const existing = await tx.sale.findFirst({
        where: { vehicleId: dto.vehicleId, NOT: { paymentStatus: 'CANCELED' } },
      });
      if (existing) { throw new Error('There is already an open sale for this vehicle'); }

      const paymentCode = uuidv4();
      const sale = await tx.sale.create({
        data: {
          vehicleId: dto.vehicleId,
          buyerCpf: dto.buyerCpf,
          amountCents: vehicle.priceCents,
          paymentCode,
          paymentStatus: 'PENDING',
        },
      });
      return { paymentCode, saleId: sale.id };
    });
  }
    // naive "check+create" approach; in production, consider stronger concurrency control
    const vehicle = await this.prisma.vehicleProjection.findUnique({ where: { id: dto.vehicleId } });
    if (!vehicle || !vehicle.isForSale) {
      throw new Error('Vehicle not available for sale');
    }

    const paymentCode = uuidv4();
    const sale = await this.prisma.sale.create({
      data: {
        vehicleId: dto.vehicleId,
        buyerCpf: dto.buyerCpf,
        amountCents: vehicle.priceCents,
        paymentCode,
        paymentStatus: 'PENDING',
      },
    });
    return { paymentCode, saleId: sale.id };
  }
}
