# Sales Service

Lista veículos à venda (ordenado por preço), inicia compra e recebe webhook de pagamento.
Mantém **banco separado** com projeção dos veículos.

## Endpoints
- `GET /api/vehicles?forSale=true` (padrão `true`) — ordenado por `priceCents asc`
- `GET /api/vehicles/sold` — vendas pagas, em ordem asc de `amountCents`
- `POST /api/sales` — inicia compra `{ vehicleId, buyerCpf }` → `{ paymentCode, saleId }`
- `POST /api/payments/webhook` — `{ payment_code, status: "PAID"|"CANCELED" }`

## Rodar local
```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start:dev
```


### Health
- `GET /api/health` — status da API e do banco.

### Seeds
- `npm run db:seed` — popular projeções iniciais de veículo para testes locais.
