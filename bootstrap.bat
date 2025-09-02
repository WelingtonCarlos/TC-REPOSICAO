@echo off
setlocal enabledelayedexpansion
echo [1/4] Subindo containers (build + up)...
docker compose up -d --build || goto :error

echo [2/4] Rodando migrations...
docker compose exec core-api npx prisma migrate dev || goto :error
docker compose exec sales-service npx prisma migrate dev || goto :error

echo [3/4] Seeds...
docker compose exec core-api npm run db:seed || goto :error
docker compose exec sales-service npm run db:seed || goto :error

echo [4/4] Pronto!
echo Core:  http://localhost:3000/api/health
echo Sales: http://localhost:3001/api/health
goto :eof

:error
echo Houve um erro durante o bootstrap.
exit /b 1
