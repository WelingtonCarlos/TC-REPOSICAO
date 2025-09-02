#!/usr/bin/env bash
set -euo pipefail

echo "[1/4] Subindo containers (build + up)..."
docker compose up -d --build

echo "[2/4] Rodando migrations..."
docker compose exec core-api npx prisma migrate dev
docker compose exec sales-service npx prisma migrate dev

echo "[3/4] Seeds..."
docker compose exec core-api npm run db:seed
docker compose exec sales-service npm run db:seed

echo "[4/4] Pronto!"
echo "Core:  http://localhost:3000/api/health"
echo "Sales: http://localhost:3001/api/health"
