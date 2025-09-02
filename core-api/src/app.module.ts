import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { VehiclesModule } from './vehicles/vehicles.module';
import { PrismaModule } from './prisma/prisma.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [PrismaModule, VehiclesModule, HttpModule],
  controllers: [HealthController],
})
export class AppModule {}
