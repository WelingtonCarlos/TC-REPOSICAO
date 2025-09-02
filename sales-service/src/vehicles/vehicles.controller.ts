import { Body, Controller, Get, Headers, Post, Query } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';

@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly service: VehiclesService) {}

  @Get()
  listForSale(@Query('forSale') forSale = 'true') {
    const isForSale = forSale !== 'false';
    return this.service.listVehicles({ isForSale });
  }

  @Get('sold')
  listSold() {
    return this.service.listSold();
  }
}

@Controller('internal/sales-sync')
export class VehiclesSyncController {
  constructor(private readonly service: VehiclesService) {}

  @Post('vehicles')
  async upsertVehicle(
    @Body() payload: any,
    @Headers('authorization') authHeader?: string,
  ) {
    const token = (authHeader || '').replace(/^Bearer\s+/i, '');
    if (!token || token !== (process.env.INTERNAL_BEARER_TOKEN || '')) {
      // naive auth for internal sync
      throw new Error('Unauthorized');
    }
    await this.service.upsertProjection(payload);
    return { ok: true };
  }
}
