import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Injectable()
export class VehiclesService {
  private salesBase = process.env.SALES_BASE_URL || 'http://localhost:3001';
  private internalToken = process.env.INTERNAL_BEARER_TOKEN || '';

  constructor(private prisma: PrismaService, private http: HttpService) {}

  private async syncToSales(payload: any) {
    const url = `${this.salesBase}/api/internal/sales-sync/vehicles`;
    await this.http.axiosRef.post(url, payload, {
      headers: { Authorization: `Bearer ${this.internalToken}` },
      timeout: 5000,
    });
  }

  async create(dto: CreateVehicleDto) {
    const vehicle = await this.prisma.vehicle.create({ data: { ...dto, priceCents: dto.priceCents } });
    await this.syncToSales({
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      priceCents: vehicle.priceCents,
      isForSale: vehicle.status === 'ACTIVE',
    });
    return vehicle;
  }

  async update(id: string, dto: UpdateVehicleDto) {
    const vehicle = await this.prisma.vehicle.update({ where: { id }, data: { ...dto } });
    await this.syncToSales({
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      priceCents: vehicle.priceCents,
      isForSale: vehicle.status === 'ACTIVE',
    });
    return vehicle;
  }
}
