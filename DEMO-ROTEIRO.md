# Roteiro do Vídeo de Demonstração (passo a passo)

1. **Subir ambiente local**
   ```bash
   docker compose up -d --build
   docker compose exec core-api npx prisma migrate dev
   docker compose exec sales-service npx prisma migrate dev
   docker compose exec core-api npm run db:seed
   docker compose exec sales-service npm run db:seed
   ```

2. **Health checks**
   - Core: `GET http://localhost:3000/api/health`
   - Sales: `GET http://localhost:3001/api/health`

3. **Criar veículo no Core e sincronizar com Sales**
   ```bash
   curl -s -X POST http://localhost:3000/api/vehicles \
  -H "Content-Type: application/json" \
  -d '{"brand":"Ford","model":"Ka","year":2019,"color":"Azul","priceCents":3100000,"status":"ACTIVE"}'
   ```
   > O Core envia `upsert` para o Sales automaticamente.

4. **Listar veículos à venda (ordenado por preço asc)**

   ```bash
   curl -s "http://localhost:3001/api/vehicles?forSale=true"
   ```

5. **Iniciar compra (validação de CPF)**

   ```bash
   curl -s -X POST http://localhost:3001/api/sales \
  -H "Content-Type: application/json" \
  -d '{"vehicleId":"seed-1","buyerCpf":"12345678909"}'
   ```
   > Em caso de CPF inválido, o serviço retorna erro. Ele também bloqueia múltiplas vendas simultâneas para o mesmo veículo.

6. **Simular webhook de pagamento**

   ```bash
   curl -s -X POST http://localhost:3001/api/payments/webhook \
  -H "Content-Type: application/json" \
  -d '{"payment_code":"<PAYMENT_CODE>","status":"PAID"}'
   ```

7. **Listar veículos vendidos (ordenado por preço asc)**

   ```bash
   curl -s "http://localhost:3001/api/vehicles/sold"
   ```

8. **Mostrar CI**: executar `npm run test:cov` em cada serviço (local) e explicar o gate de 80%.


9. **Encerrar**: Mostrar os dois bancos separados e os manifests do Kubernetes.
