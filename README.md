# Tech Challenge – Fase 4 (Template)

Dois serviços (NestJS + Prisma + Postgres) com bancos **isolados**:

- **core-api/**: CRUD e edição de veículos + sincronização para o **sales-service**.
- **sales-service/**: lista veículos à venda (ordenado por preço asc), inicia compra, recebe webhook de pagamento e lista vendidos.

## Rodar local (Docker Compose)
```bash
docker compose up -d --build
# Em cada serviço:
docker compose exec core-api npx prisma migrate dev
docker compose exec sales-service npx prisma migrate dev
```

## Pipelines (GitHub Actions)
- Testes com coverage gate (80%).
- Build & push de imagem (configure secrets: `REGISTRY`, `REGISTRY_USERNAME`, `REGISTRY_PASSWORD`, `IMAGE_NAME_CORE`, `IMAGE_NAME_SALES`).

## Kubernetes
Edite `k8s/*.yaml` substituindo `REGISTRY/IMAGE_*` e crie Secrets com `DATABASE_URL` e `INTERNAL_BEARER_TOKEN`.


## Postman
Importe `TechChallenge.postman_collection.json` e configure as variáveis `core_base` e `sales_base` (por padrão apontam para localhost).

## Cobertura de testes
Rode `npm run test:cov` em cada serviço. Os testes adicionados cobrem services/controllers críticos para facilitar atingir ≥80%.


## Quickstart (1 comando)
Com Docker instalado, na raiz do projeto rode:
```bash
npm run bootstrap
# ou (Unix/Mac/Linux)
./bootstrap.sh
# ou (Windows)
bootstrap.bat
```

### Scripts úteis
- `npm run up` — build + sobe tudo
- `npm run migrate` — migrations (nos dois serviços via docker compose)
- `npm run seed` — popula dados iniciais
- `npm run test:cov:all` — roda cobertura em Core e Sales
- `npm run down` — derruba containers e volumes
