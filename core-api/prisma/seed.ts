import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const vehicles = [
    { brand: 'VW', model: 'Gol', year: 2018, color: 'Prata', priceCents: 3500000, status: 'ACTIVE' },
    { brand: 'Fiat', model: 'Argo', year: 2020, color: 'Branco', priceCents: 4200000, status: 'ACTIVE' },
    { brand: 'Chevrolet', model: 'Onix', year: 2019, color: 'Preto', priceCents: 3900000, status: 'ACTIVE' },
    { brand: 'Toyota', model: 'Corolla', year: 2017, color: 'Cinza', priceCents: 6500000, status: 'INACTIVE' },
  ] as const;

  for (const v of vehicles) {
    await prisma.vehicle.create({ data: v as any });
  }
  console.log('Seeded core vehicles.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
