# ── Etapa 1: instalar dependencias y compilar ───────────────────
FROM node:22-bookworm-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# prisma generate + nest build, y luego quitar las dependencias de desarrollo
RUN npm run build && npm prune --omit=dev

# ── Etapa 2: imagen para correr ─────────────────────────────────
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/prisma.config.ts ./

USER node
EXPOSE 3000

# Aplica las migraciones pendientes y arranca la API (PORT lo pone Railway)
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main"]
