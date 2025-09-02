import { Body, Controller, Post } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('payments')
export class PaymentsController {
  constructor(private prisma: PrismaService) {}

  @Post('webhook')
  async webhook(@Body() payload: { payment_code: string; status: 'PAID' | 'CANCELED' }) {
    const sale = await this.prisma.sale.findUnique({ where: { paymentCode: payload.payment_code } });
    if (!sale) return { ok: true }; // idempotente

    if (payload.status === 'PAID') {
      await this.prisma.$transaction([
        this.prisma.sale.update({
          where: { paymentCode: payload.payment_code },
          data: { paymentStatus: 'PAID', saleDate: new Date() },
        }),
        this.prisma.vehicleProjection.update({
          where: { id: sale.vehicleId },
          data: { isForSale: false },
        }),
      ]);
    } else if (payload.status === 'CANCELED') {
      await this.prisma.sale.update({
        where: { paymentCode: payload.payment_code },
        data: { paymentStatus: 'CANCELED' },
      });
    }
    return { ok: true };
  }
}
