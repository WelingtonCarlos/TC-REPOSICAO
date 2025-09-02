import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Opcional: replicar a projeção para testes locais rápidos
  const vehicles = [
    { id: 'seed-1', brand: 'VW', model: 'Gol', year: 2018, color: 'Prata', priceCents: 3500000, isForSale: true },
    { id: 'seed-2', brand: 'Fiat', model: 'Argo', year: 2020, color: 'Branco', priceCents: 4200000, isForSale: true },
    { id: 'seed-3', brand: 'Chevrolet', model: 'Onix', year: 2019, color: 'Preto', priceCents: 3900000, isForSale: true },
  ];

  for (const v of vehicles) {
    await prisma.vehicleProjection.upsert({ where: { id: v.id }, update: v, create: v });
  }
  console.log('Seeded sales projections.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
