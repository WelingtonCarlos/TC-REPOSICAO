# Core API

Cadastro e edição de veículos (fonte da verdade). Ao criar/editar, sincroniza com o Sales Service via HTTP interno.

## Rodar local
```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start:dev
```

## Endpoints
- `POST /api/vehicles` – cria veículo
- `PUT /api/vehicles/:id` – edita veículo

## Sincronização para o Sales
Envia `POST {SALES_BASE_URL}/api/internal/sales-sync/vehicles` com Bearer `{INTERNAL_BEARER_TOKEN}`.


### Health
- `GET /api/health` — status da API e do banco.

### Seeds
- `npm run db:seed` — popular alguns veículos iniciais.
